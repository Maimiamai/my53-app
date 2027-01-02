-- MY53 Page Visits & IP Analytics Schema (Cloudflare D1 / SQLite)
-- Tracks all public page opens (/, /survey, /market, /questions, /venn) with 90-day retention

CREATE TABLE IF NOT EXISTS page_visits (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  visited_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  path TEXT NOT NULL,
  query_ref TEXT,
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
  in_app_browser TEXT,
  platform TEXT,
  language TEXT,
  screen TEXT,
  viewport TEXT,
  referrer TEXT,
  request_id TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_visits_visited_at ON page_visits(visited_at DESC);
CREATE INDEX IF NOT EXISTS idx_visits_path_time ON page_visits(path, visited_at DESC);
CREATE INDEX IF NOT EXISTS idx_visits_ip_time ON page_visits(ip_hash, visited_at);
CREATE INDEX IF NOT EXISTS idx_visits_expires_at ON page_visits(expires_at);
