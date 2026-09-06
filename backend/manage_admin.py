#!/usr/bin/env python3
"""
SMARAN Admin & Database CLI Utility
Allows creating, listing, and resetting administrator accounts directly via CLI (e.g. Render Shell, VPS, or local).
"""

import sys
import os
import secrets

# Ensure backend directory is in python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from smaran_db import get_db_connection, hash_secret, verify_secret

def list_admins():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT id, username, name, role, created_at FROM admins ORDER BY created_at ASC")
    admins = cursor.fetchall()
    conn.close()

    print("\n=== SMARAN Authorized Administrators ===")
    if not admins:
        print("No admin accounts found.")
        return
    for a in admins:
        print(f"• ID: {a['id']} | Username: {a['username']} | Name: {a['name']} | Role: {a['role']} | Created: {a['created_at']}")
    print("=========================================\n")

def add_admin(username, password, name, role="Admin"):
    username = username.strip().lower()
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT id FROM admins WHERE username = ?", (username,))
    if cursor.fetchone():
        print(f"[ERROR] Admin with username '{username}' already exists.")
        conn.close()
        return

    admin_id = "ADM-" + secrets.token_hex(3).upper()
    p_hash, p_salt = hash_secret(password.strip())

    cursor.execute(
        "INSERT INTO admins (id, username, password_hash, salt, name, role) VALUES (?, ?, ?, ?, ?, ?)",
        (admin_id, username, p_hash, p_salt, name.strip(), role.strip())
    )
    conn.commit()
    conn.close()
    print(f"[SUCCESS] Created Admin '{username}' ({name}) with ID: {admin_id}")

def reset_password(username, new_password):
    username = username.strip().lower()
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT id FROM admins WHERE username = ?", (username,))
    if not cursor.fetchone():
        print(f"[ERROR] Admin '{username}' not found.")
        conn.close()
        return

    p_hash, p_salt = hash_secret(new_password.strip())
    cursor.execute("UPDATE admins SET password_hash = ?, salt = ? WHERE username = ?", (p_hash, p_salt, username))
    conn.commit()
    conn.close()
    print(f"[SUCCESS] Password for admin '{username}' updated successfully.")

def clear_test_data():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM patients")
    cursor.execute("DELETE FROM caregivers")
    cursor.execute("DELETE FROM caregiver_patient_links")
    cursor.execute("DELETE FROM game_sessions")
    conn.commit()
    conn.close()
    print("[SUCCESS] Cleared all test patient and caregiver records. Database is fresh.")

def print_help():
    print("""
SMARAN Admin CLI Utility
Usage:
  python manage_admin.py list
  python manage_admin.py add <username> <password> "<Full Name>" ["<Role>"]
  python manage_admin.py reset-password <username> <new_password>
  python manage_admin.py clear-test-data

Examples:
  python manage_admin.py add doctor 1234 "Dr. Meera" "Clinical Reviewer"
  python manage_admin.py reset-password pooja 1234
    """)

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print_help()
        sys.exit(1)

    cmd = sys.argv[1].lower()

    if cmd == "list":
        list_admins()
    elif cmd == "add":
        if len(sys.argv) < 5:
            print("[ERROR] Missing arguments. Usage: python manage_admin.py add <username> <password> <name> [role]")
            sys.exit(1)
        role = sys.argv[5] if len(sys.argv) > 5 else "Admin"
        add_admin(sys.argv[2], sys.argv[3], sys.argv[4], role)
    elif cmd == "reset-password":
        if len(sys.argv) < 4:
            print("[ERROR] Usage: python manage_admin.py reset-password <username> <new_password>")
            sys.exit(1)
        reset_password(sys.argv[2], sys.argv[3])
    elif cmd == "clear-test-data":
        clear_test_data()
    else:
        print_help()
