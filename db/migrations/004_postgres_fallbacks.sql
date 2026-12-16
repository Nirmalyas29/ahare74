-- PostgreSQL-backed rate limiting and temporary storage used when Redis is not
-- configured. Safe to run again; server/lib/schema.js also creates these tables
-- on first use.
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
