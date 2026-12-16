import assert from 'node:assert/strict'
import { afterEach, beforeEach, describe, it, mock } from 'node:test'
import adminReset from '../api/admin-reset.js'
import adminSession from '../api/admin-session.js'
import health from '../api/health.js'
import orders from '../api/orders.js'
import { closePool } from '../server/lib/db.js'
import { makeKey } from '../server/lib/keys.js'
import { rateLimit } from '../server/lib/rateLimit.js'
import { cartStore, sessionStore, TTL } from '../server/lib/tempStore.js'
import { call, orderBody } from './helpers/api.js'
import { startFakeDb } from './helpers/fakeDb.js'
import { createRes } from './helpers/fakeUpstash.js'

const REDIS_VARS = ['UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN', 'KV_REST_API_URL', 'KV_REST_API_TOKEN', 'REDIS_URL', 'REDIS_TOKEN']
const OTHER_VARS = [
  'DATABASE_URL',
  'POSTGRES_URL',
  'POSTGRES_PRISMA_URL',
  'ADMIN_ID',
  'ADMIN_PASSWORD',
  'ADMIN_RECOVERY_CODE',
  'ADMIN_SESSION_SECRET',
]

let db
let previous
let previousVercelEnv

beforeEach(() => {
  mock.method(console, 'error', () => {})
  previous = Object.fromEntries([...REDIS_VARS, ...OTHER_VARS].map((name) => [name, process.env[name]]))
  previousVercelEnv = process.env.VERCEL_ENV
  delete process.env.VERCEL_ENV
  for (const name of [...REDIS_VARS, 'POSTGRES_URL', 'POSTGRES_PRISMA_URL']) delete process.env[name]
  process.env.DATABASE_URL = 'postgres://test-only:test-only@127.0.0.1:1/never-contacted'
  process.env.ADMIN_ID = 'test-admin'
  process.env.ADMIN_PASSWORD = 'test-only-password'
  process.env.ADMIN_RECOVERY_CODE = 'test-only-recovery-code-0123456789'
  process.env.ADMIN_SESSION_SECRET = 'test-only-session-secret-0123456789abcdef'
  db = startFakeDb()
})

afterEach(async () => {
  mock.restoreAll()
  if (previousVercelEnv === undefined) delete process.env.VERCEL_ENV
  else process.env.VERCEL_ENV = previousVercelEnv
  for (const [name, value] of Object.entries(previous)) {
    if (value === undefined) delete process.env[name]
    else process.env[name] = value
  }
  await closePool()
  db = undefined
})

describe('PostgreSQL-only deployment (no Redis configured)', () => {
  const login = (password) => call(adminSession, { method: 'POST', body: { id: 'test-admin', password }, headers: { 'x-forwarded-for': '1.2.3.4' } })

  it('reports healthy with Postgres connected and Redis absent', async () => {
    const res = createRes()
    await health({ method: 'GET', headers: {} }, res)
    assert.equal(res.statusCode, 200)
    assert.equal(res.body.ok, true)
    assert.equal(res.body.db, 'connected')
    assert.equal(res.body.redis, 'not-configured')
  })

  it('rate limits with Postgres when Redis env is missing', async () => {
    const opts = { scope: 'test', identifier: '9.9.9.9', limit: 2, windowSeconds: 60 }
    const results = []
    for (let i = 0; i < 3; i++) results.push(await rateLimit(opts))
    assert.deepEqual(results.map((r) => r.allowed), [true, true, false])
    assert.equal(results[0].degraded, false)
    assert.ok(db.rateLimits.size >= 1)
  })

  it('allows admin sign-in and locks out after repeated failures', async () => {
    assert.equal((await login('test-only-password')).statusCode, 200)
    // A fresh client IP so the successful sign-in above does not count toward this limit.
    for (let i = 0; i < 5; i++) {
      const res = await call(adminSession, { method: 'POST', body: { id: 'test-admin', password: 'wrong' }, headers: { 'x-forwarded-for': '5.6.7.8' } })
      assert.equal(res.statusCode, 401)
    }
    const locked = await call(adminSession, { method: 'POST', body: { id: 'test-admin', password: 'test-only-password' }, headers: { 'x-forwarded-for': '5.6.7.8' } })
    assert.equal(locked.statusCode, 429)
  })

  it('allows recovery-code password reset with Postgres rate limiting', async () => {
    const res = await call(adminReset, {
      method: 'POST',
      body: { recoveryCode: 'test-only-recovery-code-0123456789', newPassword: 'new-password' },
      headers: { 'x-forwarded-for': '2.3.4.5' },
    })
    assert.equal(res.statusCode, 200)
    assert.equal(db.admins.length, 1)
  })

  it('accepts orders using Postgres when Redis is absent', async () => {
    const res = await call(orders, { method: 'POST', body: orderBody(), headers: { 'x-forwarded-for': '3.4.5.6' } })
    assert.equal(res.statusCode, 201, JSON.stringify(res.body))
    assert.equal(db.orders.length, 1)
  })

  it('stores temporary carts and sessions in Postgres', async () => {
    const id = 'guest_ABC12345'
    const cart = { items: [{ sku: 'ilish-paturi', qty: 2 }] }
    await cartStore.set(id, cart)
    assert.deepEqual(await cartStore.get(id), cart)
    const cartKey = makeKey('cart', id)
    const sessionKey = makeKey('session', id)
    assert.ok(db.tempStore.has(cartKey), 'expected a Postgres temp_store row')
    const ttlMs = db.tempStore.get(cartKey).expiresAt - Date.now()
    assert.ok(ttlMs > (TTL.cart - 5) * 1000 && ttlMs <= TTL.cart * 1000)

    await sessionStore.set(id, { user: 1 }, 10)
    assert.equal(await sessionStore.touch(id), true)
    const sessionTtl = db.tempStore.get(sessionKey).expiresAt - Date.now()
    assert.ok(sessionTtl > (TTL.session - 5) * 1000)
    assert.equal(await sessionStore.touch('missing_ID_123'), false)
    await cartStore.delete(id)
    assert.equal(await cartStore.get(id), null)
  })
})
