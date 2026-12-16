import { makeKey } from './keys.js'
import { query } from './db.js'
import { getRedis, redisConfigStatus } from './redis.js'
import { ensureSchema } from './schema.js'

/**
 * Temporary state — guest carts and session-related data.
 * Everything here expires. Permanent data (orders, menus, customers) belongs
 * in PostgreSQL, never in Redis.
 *
 * Uses Redis when configured; otherwise stores the same expiring records in
 * PostgreSQL so a Postgres-only deployment works without extra services.
 */

/** Default lifetimes, in seconds. Adjust here. */
export const TTL = {
  cart: 60 * 60 * 24 * 7, // 7 days
  session: 60 * 60 * 24, // 24 hours
}

// IDs become part of a store key, so only allow opaque, key-safe tokens.
const ID_PATTERN = /^[A-Za-z0-9_-]{8,64}$/
const useRedis = () => redisConfigStatus() === 'ok'

function keyFor(namespace, id) {
  if (!(namespace in TTL)) throw new TypeError(`Unknown namespace: ${namespace}`)
  if (typeof id !== 'string' || !ID_PATTERN.test(id)) throw new TypeError('Invalid id')
  return makeKey(namespace, id)
}

function createStore(namespace) {
  return {
    /** Returns the stored value, or null when missing/expired. */
    async get(id) {
      const key = keyFor(namespace, id)
      if (useRedis()) return (await getRedis().get(key)) ?? null
      await ensureSchema()
      const { rows } = await query('SELECT value FROM temp_store WHERE key = $1 AND expires_at > now()', [key])
      return rows[0]?.value ?? null
    },
    /** Stores a JSON-serialisable value and (re)starts its expiry. */
    async set(id, value, ttlSeconds = TTL[namespace]) {
      const key = keyFor(namespace, id)
      if (useRedis()) return getRedis().set(key, value, { ex: ttlSeconds })
      await ensureSchema()
      await query(
        `INSERT INTO temp_store (key, value, expires_at)
         VALUES ($1, $2::jsonb, now() + make_interval(secs => $3::int))
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, expires_at = EXCLUDED.expires_at`,
        [key, JSON.stringify(value), ttlSeconds],
      )
    },
    /** Extends the expiry without changing the value. Returns false if the key no longer exists. */
    async touch(id, ttlSeconds = TTL[namespace]) {
      const key = keyFor(namespace, id)
      if (useRedis()) return (await getRedis().expire(key, ttlSeconds)) === 1
      await ensureSchema()
      const { rowCount } = await query(
        'UPDATE temp_store SET expires_at = now() + make_interval(secs => $2::int) WHERE key = $1 AND expires_at > now()',
        [key, ttlSeconds],
      )
      return rowCount > 0
    },
    async delete(id) {
      const key = keyFor(namespace, id)
      if (useRedis()) return getRedis().del(key)
      await ensureSchema()
      await query('DELETE FROM temp_store WHERE key = $1', [key])
    },
  }
}

export const cartStore = createStore('cart')
export const sessionStore = createStore('session')
