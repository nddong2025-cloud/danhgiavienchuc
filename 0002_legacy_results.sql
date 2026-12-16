CREATE TABLE IF NOT EXISTS legacy_results (
 owner TEXT NOT NULL REFERENCES staff(id),
 period TEXT NOT NULL,
 source_id TEXT NOT NULL UNIQUE,
 data TEXT NOT NULL,
 imported_at TEXT NOT NULL,
 PRIMARY KEY(owner,period)
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS legacy_results_period_idx ON legacy_results(period);
