CREATE TABLE IF NOT EXISTS password_accounts (
  staff_id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  salt TEXT NOT NULL,
  hash TEXT NOT NULL,
  generation TEXT NOT NULL,
  must_change INTEGER NOT NULL DEFAULT 1,
  temp_until INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS password_sessions (
  token_hash TEXT PRIMARY KEY,
  staff_id TEXT NOT NULL,
  generation TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS password_sessions_staff_idx ON password_sessions(staff_id);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS password_attempts (
  key TEXT PRIMARY KEY,
  bucket INTEGER NOT NULL,
  count INTEGER NOT NULL
);
