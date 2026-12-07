-- Migration 0002 : authentification étudiant par username + code PIN 4 chiffres (+ prénom/nom)

ALTER TABLE students ADD COLUMN username TEXT;
ALTER TABLE students ADD COLUMN first_name TEXT;
ALTER TABLE students ADD COLUMN last_name TEXT;
ALTER TABLE students ADD COLUMN pin_hash TEXT;
ALTER TABLE students ADD COLUMN pin_salt TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_students_username ON students (username);
