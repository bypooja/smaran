"""
SMARAN Secure Database and Cryptography Engine
Handles SQLite storage, PBKDF2/SHA256 password & PIN salting/hashing, JWT tokens, RBAC, and IDOR prevention.
"""

import os
import sqlite3
import hashlib
import secrets
import datetime
from typing import Optional, Dict, Any, List
import jwt

# Configuration
DB_PATH = os.path.join(os.path.dirname(__file__), "data", "smaran.db")
JWT_SECRET = os.environ.get("SMARAN_JWT_SECRET", "smaran_super_secure_clinical_jwt_key_2026_dementia_care")
JWT_ALGORITHM = "HS256"
JWT_EXPIRATION_HOURS = 72

def get_db_connection():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def hash_secret(secret_text: str, salt: Optional[str] = None) -> (str, str):
    """Hash password or PIN using SHA-256 with cryptographically secure salt."""
    if not salt:
        salt = secrets.token_hex(16)
    dk = hashlib.pbkdf2_hmac("sha256", secret_text.encode("utf-8"), salt.encode("utf-8"), 100000)
    return dk.hex(), salt

def verify_secret(secret_text: str, stored_hash: str, salt: str) -> bool:
    """Verify secret against stored hash and salt."""
    calc_hash, _ = hash_secret(secret_text, salt)
    return secrets.compare_digest(calc_hash, stored_hash)

def generate_jwt_token(payload: Dict[str, Any]) -> str:
    """Generate signed JWT token."""
    to_encode = payload.copy()
    expire = datetime.datetime.utcnow() + datetime.timedelta(hours=JWT_EXPIRATION_HOURS)
    to_encode.update({"exp": expire, "iat": datetime.datetime.utcnow()})
    token = jwt.encode(to_encode, JWT_SECRET, algorithm=JWT_ALGORITHM)
    return token

def decode_jwt_token(token: str) -> Optional[Dict[str, Any]]:
    """Decode and verify signed JWT token."""
    try:
        decoded = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return decoded
    except Exception:
        return None

def init_database():
    """Create all necessary clinical tables and ensure Admin account is seeded."""
    conn = get_db_connection()
    cursor = conn.cursor()

    # Caregivers table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS caregivers (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        salt TEXT NOT NULL,
        phone TEXT,
        relationship TEXT DEFAULT 'Family',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # Patients table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS patients (
        id TEXT PRIMARY KEY COLLATE NOCASE,
        name TEXT NOT NULL,
        age INTEGER,
        pin_hash TEXT NOT NULL,
        salt TEXT NOT NULL,
        primary_language TEXT DEFAULT 'en',
        cognitive_stage TEXT DEFAULT 'Mild Cognitive Impairment (Early Stage)',
        diopter TEXT DEFAULT '+1.5',
        streak_days INTEGER DEFAULT 1,
        registration_type TEXT DEFAULT 'self',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # Caregiver-Patient Links
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS caregiver_patient_links (
        id TEXT PRIMARY KEY,
        caregiver_id TEXT NOT NULL,
        patient_id TEXT NOT NULL,
        role_type TEXT DEFAULT 'PRIMARY',
        can_edit_settings INTEGER DEFAULT 1,
        linked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (caregiver_id) REFERENCES caregivers(id) ON DELETE CASCADE,
        FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
        UNIQUE(caregiver_id, patient_id)
    );
    """)

    # Game Sessions Telemetry Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS game_sessions (
        id TEXT PRIMARY KEY,
        patient_id TEXT NOT NULL,
        game_type TEXT NOT NULL,
        difficulty TEXT NOT NULL,
        score INTEGER NOT NULL,
        reaction_time_ms INTEGER,
        accuracy INTEGER DEFAULT 100,
        completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
    );
    """)

    # Admins Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS admins (
        id TEXT PRIMARY KEY,
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        salt TEXT NOT NULL,
        name TEXT NOT NULL,
        role TEXT DEFAULT 'Super Admin',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # Reminders Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS reminders (
        id TEXT PRIMARY KEY,
        patient_id TEXT,
        title TEXT NOT NULL,
        time_str TEXT NOT NULL,
        category TEXT DEFAULT 'medication',
        voice_prompt TEXT,
        is_active INTEGER DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)


    # Family Memories Table (photos, names, stories uploaded by caregivers)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS family_memories (
        id TEXT PRIMARY KEY,
        patient_id TEXT NOT NULL,
        person_name TEXT NOT NULL,
        relationship TEXT DEFAULT 'Family',
        story TEXT DEFAULT '',
        photo_base64 TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
    );
    """)

    conn.commit()

    # --- AUTO-SEED ADMIN ON BOOT (Guarantees Admin survives restarts on Render) ---
    default_admin_user = os.environ.get("ADMIN_USERNAME", "pooja").strip().lower()
    default_admin_pass = os.environ.get("ADMIN_PASSWORD", "1234").strip()
    default_admin_name = os.environ.get("ADMIN_NAME", "Pooja (Super Admin)").strip()

    cursor.execute("SELECT id FROM admins WHERE username = ?", (default_admin_user,))
    existing_admin = cursor.fetchone()

    if not existing_admin:
        admin_id = "ADM-001"
        p_hash, p_salt = hash_secret(default_admin_pass)
        cursor.execute(
            "INSERT INTO admins (id, username, password_hash, salt, name, role) VALUES (?, ?, ?, ?, ?, ?)",
            (admin_id, default_admin_user, p_hash, p_salt, default_admin_name, "Super Admin")
        )
        conn.commit()
        print(f"[SMARAN DB] Auto-seeded Admin '{default_admin_user}' on startup.")
    else:
        # Keep credentials up to date
        p_hash, p_salt = hash_secret(default_admin_pass)
        cursor.execute(
            "UPDATE admins SET password_hash = ?, salt = ? WHERE username = ?",
            (p_hash, p_salt, default_admin_user)
        )
        conn.commit()

    conn.close()

# Initialize DB on load
init_database()
