import { getRedis, redisConfigStatus } from '../server/lib/redis.js'
import { dbConfigured, query } from '../server/lib/db.js'

// A one-row check, so a broken database is visible before an order fails.
async function dbStatus() {
  if (!dbConfigured()) return 'not-configured'
  try {
    await query('SELECT 1')
    return 'connected'
  } catch (error) {
    // Log the error class only; the message could echo connection details.
    console.error('[health] Database check failed:', error?.code ?? error?.name ?? 'Error')
    return 'connection-failed'
  }
}

const SERVICE = 'cafe-adda-18-api'
const PING_TIMEOUT_MS = 4000

function withTimeout(promise, ms) {
  let timer
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('Redis ping timed out')), ms)
  })
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer))
}

/**
 * GET /api/health
 * 200 when the primary database answers. Redis is checked when configured,
 * but is optional: PostgreSQL is the source of truth.
 * Never returns credentials or raw error details.
 */
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD')
    return res.status(405).json({ ok: false, message: 'Method not allowed' })
  }

  const base = { service: SERVICE, timestamp: new Date().toISOString() }
  const configStatus = redisConfigStatus()

  // No Redis configured: PostgreSQL alone is enough to serve the site.
  if (configStatus === 'not-configured') {
    const db = await dbStatus()
    if (db === 'connected') {
      return res.status(200).json({ ok: true, ...base, redis: configStatus, db })
    }
    return res.status(503).json({
      ok: false,
      ...base,
      redis: configStatus,
      db,
      message:
        db === 'connection-failed'
          ? 'Could not reach PostgreSQL. Check DATABASE_URL / POSTGRES_URL and that the database is active.'
          : 'Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN, or a REDIS_URL, in the Vercel project environment variables. Alternatively configure PostgreSQL (DATABASE_URL).',
    })
  }

  if (configStatus !== 'ok') {
    return res.status(503).json({
      ok: false,
      ...base,
      redis: configStatus,
      message: 'UPSTASH_REDIS_REST_URL must be the https:// REST URL from the Upstash console.',
    })
  }

  const started = Date.now()
  try {
    const pong = await withTimeout(getRedis().ping(), PING_TIMEOUT_MS)
    if (pong !== 'PONG') throw new Error('Unexpected PING response')

    return res.status(200).json({
      ok: true,
      ...base,
      redis: 'connected',
      latencyMs: Date.now() - started,
      db: await dbStatus(),
    })
  } catch (error) {
    // Log the error class only; the message could echo request details.
    console.error('[health] Redis check failed:', error?.name ?? 'Error')
    return res.status(503).json({
      ok: false,
      ...base,
      redis: 'connection-failed',
      message: 'Could not reach Redis. Check the credentials and that the database is active.',
    })
  }
}
