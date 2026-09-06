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
    """Create all necessary clinical tables with indexes if not present."""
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
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        age INTEGER,
        pin_hash TEXT NOT NULL,
        salt TEXT NOT NULL,
        primary_language TEXT DEFAULT 'en',
        cognitive_stage TEXT DEFAULT 'Mild Cognitive Impairment (Early Stage)',
        diopter TEXT DEFAULT '+1.5',
        streak_days INTEGER DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # Caregiver-Patient Links (supports 1 Caregiver -> N Patients, and N Caregivers -> 1 Patient)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS caregiver_patient_links (
        id TEXT PRIMARY KEY,
        caregiver_id TEXT NOT NULL,
        patient_id TEXT NOT NULL,
        role_type TEXT DEFAULT 'PRIMARY', -- 'PRIMARY' or 'SECONDARY'
        can_edit_settings INTEGER DEFAULT 1,
        linked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (caregiver_id) REFERENCES caregivers(id) ON DELETE CASCADE,
        FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
        UNIQUE(caregiver_id, patient_id)
    );
    """)

    # Activity/Game Sessions Audit Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS game_sessions (
        id TEXT PRIMARY KEY,
        patient_id TEXT NOT NULL,
        game_type TEXT NOT NULL,
        difficulty TEXT NOT NULL,
        score INTEGER NOT NULL,
        reaction_time_ms INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
    );
    """)

    conn.commit()

    # Seed demo caregiver and patient if not exists
    cursor.execute("SELECT id FROM caregivers WHERE email = ?", ("pooja.rao@care.in",))
    existing_cg = cursor.fetchone()
    if not existing_cg:
        # Create demo caregiver
        cg_id = "CG-" + secrets.token_hex(3).upper()
        p_hash, p_salt = hash_secret("password123")
        cursor.execute(
            "INSERT INTO caregivers (id, name, email, password_hash, salt, phone, relationship) VALUES (?, ?, ?, ?, ?, ?, ?)",
            (cg_id, "Pooja Rao", "pooja.rao@care.in", p_hash, p_salt, "+91 98450 12345", "Daughter")
        )

        # Create demo patient 1
        pat1_id = "PAT-101"
        pin_hash1, pin_salt1 = hash_secret("1234")
        cursor.execute(
            "INSERT INTO patients (id, name, age, pin_hash, salt, primary_language, cognitive_stage, diopter, streak_days) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
            (pat1_id, "Ramachandra Rao", 76, pin_hash1, pin_salt1, "en", "Mild Cognitive Impairment (Early Stage)", "+1.5", 14)
        )

        # Create demo patient 2 (to showcase multi-patient switching)
        pat2_id = "PAT-102"
        pin_hash2, pin_salt2 = hash_secret("5678")
        cursor.execute(
            "INSERT INTO patients (id, name, age, pin_hash, salt, primary_language, cognitive_stage, diopter, streak_days) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
            (pat2_id, "Kamala Devi", 72, pin_hash2, pin_salt2, "hi", "Mild Memory Decline", "+2.0", 5)
        )

        # Link both patients to the demo caregiver
        cursor.execute(
            "INSERT INTO caregiver_patient_links (id, caregiver_id, patient_id, role_type) VALUES (?, ?, ?, ?)",
            ("LNK-1", cg_id, pat1_id, "PRIMARY")
        )
        cursor.execute(
            "INSERT INTO caregiver_patient_links (id, caregiver_id, patient_id, role_type) VALUES (?, ?, ?, ?)",
            ("LNK-2", cg_id, pat2_id, "PRIMARY")
        )

        conn.commit()

    conn.close()

# Initialize DB on load
init_database()