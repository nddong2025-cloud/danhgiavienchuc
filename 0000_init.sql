CREATE TABLE staff (
 id TEXT PRIMARY KEY,
 email TEXT UNIQUE,
 name TEXT NOT NULL,
 role TEXT NOT NULL CHECK(role IN ('GV','GVCN','NV','TT','TP','PHT','HT','ADMIN')),
 team TEXT NOT NULL,
 campus INTEGER NOT NULL CHECK(campus BETWEEN 0 AND 3),
 active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
 identity_id TEXT UNIQUE,
 issue TEXT NOT NULL DEFAULT ''
);
--> statement-breakpoint
CREATE TABLE forms (
 owner TEXT NOT NULL REFERENCES staff(id),
 period TEXT NOT NULL,
 status TEXT NOT NULL CHECK(status IN ('draft','team','vp','principal','done','return')),
 version INTEGER NOT NULL DEFAULT 1,
 data TEXT NOT NULL,
 updated_at TEXT NOT NULL,
 PRIMARY KEY(owner,period)
);
--> statement-breakpoint
CREATE INDEX forms_period_idx ON forms(period,status);
--> statement-breakpoint
CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
