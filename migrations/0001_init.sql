-- Schéma Cloudflare D1 pour le suivi QCM Google Cloud Digital Leader

CREATE TABLE IF NOT EXISTS students (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  is_demo INTEGER NOT NULL DEFAULT 0,
  last_activity TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS student_answers (
  student_id TEXT NOT NULL,
  question_id INTEGER NOT NULL,
  last_answer INTEGER,
  is_correct INTEGER NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 1,
  wrong_count INTEGER NOT NULL DEFAULT 0,
  last_at TEXT NOT NULL,
  PRIMARY KEY (student_id, question_id),
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS student_best_scores (
  student_id TEXT NOT NULL,
  domain_id TEXT NOT NULL,
  best_score INTEGER NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (student_id, domain_id),
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS attempts (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  date TEXT NOT NULL,
  type TEXT NOT NULL,
  domain_id TEXT,
  title TEXT NOT NULL,
  score_pct INTEGER NOT NULL,
  correct_count INTEGER NOT NULL,
  total INTEGER NOT NULL,
  elapsed_sec INTEGER NOT NULL,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_attempts_student_date ON attempts (student_id, date DESC);

CREATE TABLE IF NOT EXISTS question_overrides (
  id INTEGER PRIMARY KEY,
  action TEXT NOT NULL,
  domain TEXT,
  notion TEXT,
  q TEXT,
  options_json TEXT,
  answer INTEGER,
  explanation TEXT,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS login_rate_limits (
  ip_hash TEXT PRIMARY KEY,
  fail_count INTEGER NOT NULL,
  window_start INTEGER NOT NULL
);
