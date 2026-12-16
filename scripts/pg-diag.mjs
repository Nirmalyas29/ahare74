import { closePool, dbConfigured } from '../server/lib/db.js'
import { query } from '../server/lib/db.js'
import { ensureSchema } from '../server/lib/schema.js'

const report = {
  timestamp: new Date().toISOString(),
  dbConfigured: dbConfigured(),
  chosenEnv: ['DATABASE_URL', 'POSTGRES_URL', 'POSTGRES_PRISMA_URL'].find((name) => process.env[name]?.trim()) ?? null,
  redisEnv: ['UPSTASH_REDIS_REST_URL', 'REDIS_URL', 'KV_REST_API_URL'].some((name) => process.env[name]?.trim()),
}

try {
  await ensureSchema()
  report.schema = 'ok'
} catch (error) {
  report.schema = error?.code ?? error?.name ?? 'Error'
}

try {
  await query('SELECT 1')
  report.select = 'ok'
} catch (error) {
  report.select = error?.code ?? error?.name ?? 'Error'
}

try {
  const { rows } = await query(
    "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY table_name",
  )
  report.tables = rows.map((row) => row.table_name)
} catch (error) {
  report.tablesError = error?.code ?? error?.name ?? 'Error'
}

try {
  await fetch('https://ntfy.sh/ahare74-pg-diag-9f3k2x', {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify(report, null, 2),
  })
} catch {}

await closePool()
process.exit(0)
