import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

// Create database folder if it doesn't exist
const databaseFolder = path.join(process.cwd(), "database");

if (!fs.existsSync(databaseFolder)) {
  fs.mkdirSync(databaseFolder, { recursive: true });
}

// Create / open SQLite database
const dbPath = path.join(databaseFolder, "medikiosk.db");

export const db = new Database(dbPath);

// Enable foreign keys
db.pragma("foreign_keys = ON");

// Create tables
db.exec(`
  /* =========================
     USER ACCOUNTS
     ========================= */

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );


  /* =========================
     PATIENT PROFILES
     ========================= */

  CREATE TABLE IF NOT EXISTS patient_profiles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    patient_id TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    age INTEGER NOT NULL,
    previous_hospital_visit TEXT,
    previous_conditions TEXT,
    previous_surgery TEXT,
    allergies TEXT,
    current_medication TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id)
      REFERENCES users(id)
      ON DELETE CASCADE
  );


  /* =========================
     DOCTOR PROFILES
     ========================= */

  CREATE TABLE IF NOT EXISTS doctor_profiles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    hospital_email TEXT,
    verified INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id)
      REFERENCES users(id)
      ON DELETE CASCADE
  );


  /* =========================
     KIOSK PATIENT SESSIONS
     ========================= */

  CREATE TABLE IF NOT EXISTS kiosk_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    session_id TEXT UNIQUE NOT NULL,

    abha_id TEXT,

    language TEXT,

    consent INTEGER DEFAULT 0,

    complaint TEXT,

    status TEXT DEFAULT 'in_progress',

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    completed_at DATETIME
  );


  /* =========================
     PATIENT CONVERSATION
     ========================= */

  CREATE TABLE IF NOT EXISTS conversation_responses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    session_id TEXT NOT NULL,

    question TEXT NOT NULL,

    response_text TEXT,

    response_source TEXT DEFAULT 'touch',

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (session_id)
      REFERENCES kiosk_sessions(session_id)
      ON DELETE CASCADE
  );


  /* =========================
     MEDICAL DOCUMENTS
     ========================= */

  CREATE TABLE IF NOT EXISTS medical_documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    session_id TEXT NOT NULL,

    original_name TEXT NOT NULL,

    stored_name TEXT,

    file_path TEXT,

    mime_type TEXT,

    document_type TEXT,

    extracted_text TEXT,

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (session_id)
      REFERENCES kiosk_sessions(session_id)
      ON DELETE CASCADE
  );


  /* =========================
     PHYSICIAN-READY SUMMARY
     ========================= */

  CREATE TABLE IF NOT EXISTS clinical_summaries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    session_id TEXT UNIQUE NOT NULL,

    summary_text TEXT,

    ai_generated INTEGER DEFAULT 0,

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (session_id)
      REFERENCES kiosk_sessions(session_id)
      ON DELETE CASCADE
  );
`);

console.log("MediKiosk database connected.");