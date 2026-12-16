import { query } from './db.js'

/*
 * Idempotent schema bootstrap. Running CREATE TABLE IF NOT EXISTS takes a
 * millisecond, so a warm function creates missing tables on first use instead of
 * needing a manual migration step in the dashboard.
 * `db/migrations/*.sql` holds the same definitions for local and CI runs.
 */
const DDL = `
CREATE TABLE IF NOT EXISTS orders (
  id             text PRIMARY KEY,
  request_id     uuid NOT NULL UNIQUE,
  status         text NOT NULL DEFAULT 'pending' CHECK (status IN
                 ('pending','awaiting_whatsapp','confirmed','preparing','ready','completed','cancelled')),
  customer_name  text NOT NULL,
  phone          text NOT NULL,
  address        text NOT NULL,
  preferred_date date NOT NULL,
  preferred_time time NOT NULL,
  instructions   text NOT NULL DEFAULT '',
  items          jsonb NOT NULL,
  total          numeric(12,2),
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS orders_created_idx ON orders (created_at DESC);
CREATE INDEX IF NOT EXISTS orders_status_idx ON orders (status, created_at DESC);
CREATE TABLE IF NOT EXISTS order_history (
  id         bigserial PRIMARY KEY,
  order_id   text NOT NULL REFERENCES orders(id),
  status     text NOT NULL,
  actor      text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS order_history_order_idx ON order_history (order_id, id);
CREATE TABLE IF NOT EXISTS site_content (
  key        text PRIMARY KEY,
  value      jsonb NOT NULL,
  updated_by text NOT NULL DEFAULT 'admin',
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS admin_users (
  id            text PRIMARY KEY,
  password_hash text NOT NULL,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS images (
  id         text PRIMARY KEY,
  bytes      bytea NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS rate_limits (
  key        text PRIMARY KEY,
  count      integer NOT NULL,
  expires_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS rate_limits_expires_idx ON rate_limits (expires_at);
CREATE TABLE IF NOT EXISTS temp_store (
  key        text PRIMARY KEY,
  value      jsonb NOT NULL,
  expires_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS temp_store_expires_idx ON temp_store (expires_at);
`

let ready = null

/** Creates the tables once per warm instance; a failure is retried on the next call. */
export function ensureSchema() {
  if (!ready) {
    ready = query(DDL).catch((error) => {
      ready = null
      throw error
    })
  }
  return ready
}

/** PostgreSQL's code for "that table does not exist yet". */
export const isMissingTable = (error) => error?.code === '42P01'
