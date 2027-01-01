-- MY53 Mobile 18-Question Survey + Admin Audit Schema (Cloudflare D1 / SQLite)
-- Retention policy: 90 days from started_at (enforced via expires_at + admin purge endpoint)

CREATE TABLE IF NOT EXISTS survey_sessions (
  session_id TEXT PRIMARY KEY,
  invite_ref TEXT,
  respondent_name TEXT,
  respondent_verified INTEGER NOT NULL DEFAULT 0, -- 0 = self-reported / unverified per MY00 section 6
  mode TEXT NOT NULL DEFAULT 'core18',
  status TEXT NOT NULL DEFAULT 'in_progress',     -- 'in_progress' | 'completed'
  started_at TEXT NOT NULL,
  last_active_at TEXT NOT NULL,
  completed_at TEXT,
  expires_at TEXT NOT NULL,
  ip_hash TEXT NOT NULL,
  ip_raw TEXT,
  cf_country TEXT,
  cf_region TEXT,
  cf_city TEXT,
  cf_asn TEXT,
  cf_isp TEXT,
  cf_timezone TEXT,
  cf_colo TEXT,
  user_agent TEXT,
  device_meta_json TEXT,
  last_question_step INTEGER NOT NULL DEFAULT 0,
  answered_count INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS survey_answers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT NOT NULL REFERENCES survey_sessions(session_id) ON DELETE CASCADE,
  question_step INTEGER NOT NULL,
  orig_question_id INTEGER NOT NULL,
  section_key TEXT NOT NULL,
  choice_value TEXT,
  note_text TEXT,
  skipped INTEGER NOT NULL DEFAULT 0,
  duration_ms INTEGER,
  answered_at TEXT NOT NULL,
  request_id TEXT NOT NULL,
  UNIQUE(session_id, question_step)
);

CREATE TABLE IF NOT EXISTS survey_step_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT NOT NULL REFERENCES survey_sessions(session_id) ON DELETE CASCADE,
  question_step INTEGER NOT NULL,
  orig_question_id INTEGER NOT NULL,
  choice_value TEXT,
  note_text TEXT,
  skipped INTEGER NOT NULL DEFAULT 0,
  duration_ms INTEGER,
  saved_at TEXT NOT NULL,
  ip_hash TEXT NOT NULL,
  request_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS login_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ip_hash TEXT NOT NULL,
  attempted_at TEXT NOT NULL,
  succeeded INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  request_id TEXT NOT NULL,
  occurred_at TEXT NOT NULL,
  actor_type TEXT NOT NULL,       -- 'admin' | 'respondent_unverified' | 'system'
  actor_label TEXT,
  action TEXT NOT NULL,
  outcome TEXT NOT NULL,          -- 'success' | 'denied' | 'error'
  source_channel TEXT NOT NULL,
  ip_hash TEXT,
  details_json TEXT
);

CREATE INDEX IF NOT EXISTS idx_sessions_started_at ON survey_sessions(started_at DESC);
CREATE INDEX IF NOT EXISTS idx_sessions_last_active ON survey_sessions(last_active_at DESC);
CREATE INDEX IF NOT EXISTS idx_sessions_ip_started ON survey_sessions(ip_hash, started_at);
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON survey_sessions(expires_at);

CREATE INDEX IF NOT EXISTS idx_answers_session_step ON survey_answers(session_id, question_step);
CREATE INDEX IF NOT EXISTS idx_step_events_session_time ON survey_step_events(session_id, saved_at);

CREATE INDEX IF NOT EXISTS idx_login_attempts_ip_time ON login_attempts(ip_hash, attempted_at);
CREATE INDEX IF NOT EXISTS idx_audit_logs_occurred_at ON audit_logs(occurred_at DESC);
