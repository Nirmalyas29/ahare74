import { makeKey } from './keys.js'
import { query } from './db.js'
import { getRedis, redisConfigStatus } from './redis.js'
import { ensureSchema } from './schema.js'

const TIMEOUT_MS = 2000
let cleanupCounter = 0

/** A stalled backing store must not use up the function's whole time budget. */
function withTimeout(promise) {
  let timer
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('Rate limiter timed out')), TIMEOUT_MS)
  })
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer))
}

/** Best-effort client IP behind Vercel's proxy. */
export function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for']
  const first = Array.isArray(forwarded) ? forwarded[0] : forwarded
  return (first?.split(',')[0] || req.headers?.['x-real-ip'] || 'unknown').trim()
}

async function redisIncrement(key, windowSeconds) {
  const pipeline = getRedis().pipeline()
  pipeline.incr(key)
  pipeline.expire(key, windowSeconds, 'NX')
  const [count] = await withTimeout(pipeline.exec())
  return Number(count)
}

/**
 * PostgreSQL fallback for deployments that only have Postgres configured.
 * Each fixed-window bucket gets its own row, so the insert/increment is atomic.
 */
async function postgresIncrement(key, windowSeconds) {
  await ensureSchema()
  const { rows } = await query(
    `INSERT INTO rate_limits (key, count, expires_at)
     VALUES ($1, 1, now() + make_interval(secs => $2::int))
     ON CONFLICT (key) DO UPDATE SET count = rate_limits.count + 1
     RETURNING count`,
    [key, windowSeconds],
  )
  if (++cleanupCounter % 50 === 0) {
    query('DELETE FROM rate_limits WHERE expires_at < now()').catch(() => {})
  }
  return Number(rows[0].count)
}

/**
 * Fixed-window rate limiter backed by Redis when it is configured, otherwise by
 * PostgreSQL. Both record one counter per scope/identifier/window bucket.
 *
 *   const result = await rateLimit({ scope: 'login', identifier: getClientIp(req), limit: 10, windowSeconds: 60 })
 *   if (!result.allowed) return res.status(429).json({ ok: false, message: 'Too many requests' })
 *
 * Fails open by default: if the backing store is unreachable or slow the request
 * is allowed and `degraded: true` is returned. Pass `failOpen: false` for
 * sensitive routes.
 */
export async function rateLimit({ scope, identifier, limit, windowSeconds, failOpen = true }) {
  const windowMs = windowSeconds * 1000
  const now = Date.now()
  const bucket = Math.floor(now / windowMs)
  const resetSeconds = Math.max(1, Math.ceil(((bucket + 1) * windowMs - now) / 1000))
  const key = makeKey('rl', scope, identifier, bucket)

  try {
    const count =
      redisConfigStatus() === 'ok'
        ? await redisIncrement(key, windowSeconds)
        : await postgresIncrement(key, windowSeconds)

    return { allowed: count <= limit, limit, remaining: Math.max(0, limit - count), resetSeconds, degraded: false }
  } catch (error) {
    if (!failOpen) throw error
    return { allowed: true, limit, remaining: limit, resetSeconds, degraded: true }
  }
}

/** Standard rate-limit response headers. */
export function setRateLimitHeaders(res, result) {
  res.setHeader('X-RateLimit-Limit', String(result.limit))
  res.setHeader('X-RateLimit-Remaining', String(result.remaining))
  res.setHeader('Retry-After', String(result.resetSeconds))
}
