import os
from dotenv import load_dotenv

load_dotenv()
"""
FastAPI Server Wrapper for Smaran Backend
Exposes all game engines, diopter scaling, ML adaptive model, AI reminder bot,
and production JWT Authentication + RBAC Multi-Patient Database Architecture.
"""

import os
import secrets
from typing import List, Dict, Any, Optional
from pydantic import BaseModel

try:
    from fastapi import FastAPI, HTTPException, Depends, Header, status
    from fastapi.middleware.cors import CORSMiddleware
    FASTAPI_AVAILABLE = True
except ImportError:
    FASTAPI_AVAILABLE = False

from smaran.scaling_engine import compute_ui_scaling
from smaran import memory_game, attention_game, routine_game, object_game, difficulty_engine
from smaran.reminder_bot import AIReminderBot
import smaran_db

if FASTAPI_AVAILABLE:
    app = FastAPI(
        title="Smaran Backend API",
        description="REST API for Dementia Cognitive Games, Vision Scaling, Adaptive ML, and Secure Caregiver-Patient Authentication Architecture",
        version="1.1.0"
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    bot_instance = AIReminderBot()

    # --- Pydantic Schemas ---
    class DiopterRequest(BaseModel):
        diopter: Optional[float] = None
        severity: Optional[str] = "none"

    class AnswerSubmitRequest(BaseModel):
        selected_option: str
        correct_option: str
        response_time_ms: int

    class SequenceSubmitRequest(BaseModel):
        target_sequence: List[int]
        patient_input: List[int]
        response_time_ms: int

    class RoutineSubmitRequest(BaseModel):
        patient_order: List[str]
        correct_order: List[str]
        response_time_ms: int

    class DifficultyPredictRequest(BaseModel):
        current_level: str = "easy"
        game_type: str = "memory"
        session_history: List[Dict[str, Any]]

    class BotInteractRequest(BaseModel):
        reminder_id: str
        patient_speech_input: str
        language: str = "en"

    # --- Auth & User Management Schemas ---
    class CaregiverRegisterRequest(BaseModel):
        name: str
        email: str
        password: str
        phone: str
        relationship: Optional[str] = "Family"
        add_patient_now: Optional[bool] = False
        is_patient_registered: Optional[bool] = False
        # If new patient:
        patient_name: Optional[str] = None
        patient_age: Optional[int] = None
        patient_pin: Optional[str] = None
        primary_language: Optional[str] = "en"
        cognitive_stage: Optional[str] = "Mild Cognitive Impairment (Early Stage)"
        diopter: Optional[str] = "+1.5"
        # If existing patient:
        existing_patient_id: Optional[str] = None
        existing_patient_pin: Optional[str] = None

    class CaregiverLoginRequest(BaseModel):
        email: str
        password: str

    class PatientLoginRequest(BaseModel):
        patient_id: str
        pin: str

    class PatientRegisterRequest(BaseModel):
        name: str
        age: Optional[int] = 70
        pin: str
        primary_language: Optional[str] = "en"
        cognitive_stage: Optional[str] = "Healthy Senior Brain Wellness"
        diopter: Optional[str] = "+0.0"
        caregiver_name: Optional[str] = None
        caregiver_phone: Optional[str] = None

    class AddPatientRequest(BaseModel):
        is_patient_registered: bool = False
        patient_name: Optional[str] = None
        patient_age: Optional[int] = None
        patient_pin: Optional[str] = None
        primary_language: Optional[str] = "en"
        cognitive_stage: Optional[str] = "Mild Cognitive Impairment (Early Stage)"
        diopter: Optional[str] = "+1.5"
        existing_patient_id: Optional[str] = None
        existing_patient_pin: Optional[str] = None

    # --- Security & Auth Helper Dependencies ---
    def get_token_from_header(authorization: Optional[str] = Header(None)) -> Optional[Dict[str, Any]]:
        if not authorization or not authorization.startswith("Bearer "):
            return None
        token = authorization.split(" ")[1]
        payload = smaran_db.decode_jwt_token(token)
        return payload

    def require_caregiver_auth(authorization: Optional[str] = Header(None)) -> Dict[str, Any]:
        payload = get_token_from_header(authorization)
        if not payload or payload.get("role") != "caregiver":
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Caregiver authentication required. Access denied."
            )
        return payload

    def require_patient_auth(authorization: Optional[str] = Header(None)) -> Dict[str, Any]:
        payload = get_token_from_header(authorization)
        if not payload or payload.get("role") != "patient":
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Patient authentication required. Access denied."
            )
        return payload

    # --- Core & Health Routes ---
    @app.get("/")
    def root():
        return {
            "status": "online",
            "service": "Smaran Cognitive Backend Engine",
            "version": "1.1.0",
            "message": "AI Cognitive Care Platform with Secure Patient-Caregiver RBAC"
        }

    @app.get("/health")
    def health_check():
        return {"status": "healthy", "service": "smaran-backend"}

    # --- Authentication Endpoints ---
    @app.post("/api/v1/auth/patient/register")
    def register_patient_self(req: PatientRegisterRequest):
        conn = smaran_db.get_db_connection()
        cursor = conn.cursor()

        pat_id = "PAT-" + secrets.token_hex(3).upper()
        pin_to_use = req.pin.strip() if req.pin else str(secrets.randbelow(9000) + 1000)
        pin_hash, pin_salt = smaran_db.hash_secret(pin_to_use)

        cursor.execute(
            """INSERT INTO patients (id, name, age, pin_hash, salt, primary_language, cognitive_stage, diopter, streak_days)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (
                pat_id,
                req.name.strip(),
                req.age or 70,
                pin_hash,
                pin_salt,
                req.primary_language or "en",
                req.cognitive_stage or "Healthy Senior Brain Wellness",
                req.diopter or "+0.0",
                1
            )
        )
        conn.commit()
        conn.close()

        token = smaran_db.generate_jwt_token({
            "sub": pat_id,
            "role": "patient",
            "name": req.name.strip()
        })

        patient_obj = {
            "id": pat_id,
            "name": req.name.strip(),
            "role": "patient",
            "age": req.age or 70,
            "primary_language": req.primary_language or "en",
            "cognitive_stage": req.cognitive_stage or "Healthy Senior Brain Wellness",
            "diopter": req.diopter or "+0.0",
            "streak_days": 1,
            "caregiverName": req.caregiver_name,
            "caregiverPhone": req.caregiver_phone or "+919845012345"
        }

        return {
            "status": "success",
            "access_token": token,
            "token_type": "bearer",
            "patient": patient_obj,
            "credentials": {
                "patient_id": pat_id,
                "pin": pin_to_use
            }
        }

    @app.post("/api/v1/auth/caregiver/register")
    def register_caregiver(req: CaregiverRegisterRequest):
        conn = smaran_db.get_db_connection()
        cursor = conn.cursor()

        # Check existing caregiver email
        cursor.execute("SELECT id FROM caregivers WHERE email = ?", (req.email.lower(),))
        if cursor.fetchone():
            conn.close()
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="An account with this email already exists."
            )

        # Hash caregiver password with random salt
        cg_id = "CG-" + secrets.token_hex(4).upper()
        p_hash, p_salt = smaran_db.hash_secret(req.password)

        cursor.execute(
            "INSERT INTO caregivers (id, name, email, password_hash, salt, phone, relationship) VALUES (?, ?, ?, ?, ?, ?, ?)",
            (cg_id, req.name, req.email.lower(), p_hash, p_salt, req.phone, req.relationship or "Family")
        )

        created_patient = None
        patient_creds = None

        if req.add_patient_now:
            if req.is_patient_registered:
                # Link existing patient
                cursor.execute(
                    "SELECT id, name, age, pin_hash, salt, primary_language, cognitive_stage, diopter, streak_days FROM patients WHERE id = ?",
                    (req.existing_patient_id.strip(),)
                )
                pat = cursor.fetchone()
                if not pat:
                    conn.rollback()
                    conn.close()
                    raise HTTPException(
                        status_code=status.HTTP_404_NOT_FOUND,
                        detail="Existing Patient ID not found in SMARAN records."
                    )
                if not smaran_db.verify_secret(req.existing_patient_pin, pat["pin_hash"], pat["salt"]):
                    conn.rollback()
                    conn.close()
                    raise HTTPException(
                        status_code=status.HTTP_401_UNAUTHORIZED,
                        detail="Invalid Patient PIN for linking."
                    )
                
                # Check link
                link_id = "LNK-" + secrets.token_hex(4).upper()
                cursor.execute(
                    "INSERT OR IGNORE INTO caregiver_patient_links (id, caregiver_id, patient_id, role_type) VALUES (?, ?, ?, ?)",
                    (link_id, cg_id, pat["id"], "SECONDARY")
                )
                created_patient = {
                    "id": pat["id"],
                    "name": pat["name"],
                    "age": pat["age"],
                    "primary_language": pat["primary_language"],
                    "cognitive_stage": pat["cognitive_stage"],
                    "diopter": pat["diopter"],
                    "streak_days": pat["streak_days"]
                }
            else:
                # Create brand new patient
                pat_id = "PAT-" + secrets.token_hex(3).upper()
                pin_to_use = req.patient_pin.strip() if req.patient_pin else str(secrets.randbelow(9000) + 1000)
                pin_hash, pin_salt = smaran_db.hash_secret(pin_to_use)

                cursor.execute(
                    "INSERT INTO patients (id, name, age, pin_hash, salt, primary_language, cognitive_stage, diopter, streak_days) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
                    (
                        pat_id,
                        req.patient_name or "Loved One",
                        req.patient_age or 70,
                        pin_hash,
                        pin_salt,
                        req.primary_language or "en",
                        req.cognitive_stage or "Mild Cognitive Impairment (Early Stage)",
                        req.diopter or "+1.5",
                        1
                    )
                )

                link_id = "LNK-" + secrets.token_hex(4).upper()
                cursor.execute(
                    "INSERT INTO caregiver_patient_links (id, caregiver_id, patient_id, role_type) VALUES (?, ?, ?, ?)",
                    (link_id, cg_id, pat_id, "PRIMARY")
                )

                created_patient = {
                    "id": pat_id,
                    "name": req.patient_name or "Loved One",
                    "age": req.patient_age or 70,
                    "primary_language": req.primary_language or "en",
                    "cognitive_stage": req.cognitive_stage or "Mild Cognitive Impairment (Early Stage)",
                    "diopter": req.diopter or "+1.5",
                    "streak_days": 1
                }
                patient_creds = {
                    "patient_id": pat_id,
                    "pin": pin_to_use,
                    "notice": "Give this Patient ID and PIN to the senior to access their gentle gaming sanctuary."
                }

        conn.commit()

        # Fetch all linked patients
        cursor.execute("""
            SELECT p.id, p.name, p.age, p.primary_language, p.cognitive_stage, p.diopter, p.streak_days, l.role_type
            FROM patients p
            JOIN caregiver_patient_links l ON p.id = l.patient_id
            WHERE l.caregiver_id = ?
        """, (cg_id,))
        linked_patients = [dict(row) for row in cursor.fetchall()]
        conn.close()

        # Generate JWT
        token = smaran_db.generate_jwt_token({
            "sub": cg_id,
            "role": "caregiver",
            "name": req.name,
            "email": req.email.lower()
        })

        return {
            "status": "success",
            "access_token": token,
            "token_type": "bearer",
            "caregiver": {
                "id": cg_id,
                "name": req.name,
                "email": req.email.lower(),
                "role": "caregiver",
                "phone": req.phone,
                "relationship": req.relationship or "Family"
            },
            "patient": created_patient,
            "patient_credentials": patient_creds,
            "linked_patients": linked_patients
        }

    @app.post("/api/v1/auth/caregiver/login")
    def login_caregiver(req: CaregiverLoginRequest):
        conn = smaran_db.get_db_connection()
        cursor = conn.cursor()

        cursor.execute("SELECT id, name, email, password_hash, salt, phone, relationship FROM caregivers WHERE email = ?", (req.email.lower().strip(),))
        cg = cursor.fetchone()

        if not cg or not smaran_db.verify_secret(req.password, cg["password_hash"], cg["salt"]):
            conn.close()
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid caregiver email or password."
            )

        cg_id = cg["id"]

        # Fetch all linked patients
        cursor.execute("""
            SELECT p.id, p.name, p.age, p.primary_language, p.cognitive_stage, p.diopter, p.streak_days, l.role_type
            FROM patients p
            JOIN caregiver_patient_links l ON p.id = l.patient_id
            WHERE l.caregiver_id = ?
        """, (cg_id,))
        linked_patients = [dict(row) for row in cursor.fetchall()]
        conn.close()

        token = smaran_db.generate_jwt_token({
            "sub": cg_id,
            "role": "caregiver",
            "name": cg["name"],
            "email": cg["email"]
        })

        return {
            "status": "success",
            "access_token": token,
            "token_type": "bearer",
            "caregiver": {
                "id": cg_id,
                "name": cg["name"],
                "email": cg["email"],
                "role": "caregiver",
                "phone": cg["phone"],
                "relationship": cg["relationship"]
            },
            "linked_patients": linked_patients
        }

    @app.post("/api/v1/auth/patient/login")
    def login_patient(req: PatientLoginRequest):
        conn = smaran_db.get_db_connection()
        cursor = conn.cursor()

        pat_id = req.patient_id.strip().upper()
        cursor.execute(
            "SELECT id, name, age, pin_hash, salt, primary_language, cognitive_stage, diopter, streak_days FROM patients WHERE id = ?",
            (pat_id,)
        )
        pat = cursor.fetchone()

        if not pat or not smaran_db.verify_secret(req.pin.strip(), pat["pin_hash"], pat["salt"]):
            conn.close()
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid Patient ID or PIN. Please check your credentials with your caregiver."
            )

        # Fetch caregiver contact for the patient
        cursor.execute("""
            SELECT c.name, c.phone, c.relationship
            FROM caregivers c
            JOIN caregiver_patient_links l ON c.id = l.caregiver_id
            WHERE l.patient_id = ? AND l.role_type = 'PRIMARY'
            LIMIT 1
        """, (pat_id,))
        primary_cg = cursor.fetchone()
        conn.close()

        # Strictly scoped patient JWT token (Role: patient)
        token = smaran_db.generate_jwt_token({
            "sub": pat["id"],
            "role": "patient",
            "name": pat["name"]
        })

        return {
            "status": "success",
            "access_token": token,
            "token_type": "bearer",
            "patient": {
                "id": pat["id"],
                "name": pat["name"],
                "role": "patient",
                "age": pat["age"],
                "primary_language": pat["primary_language"],
                "cognitive_stage": pat["cognitive_stage"],
                "diopter": pat["diopter"],
                "streak_days": pat["streak_days"],
                "caregiverName": primary_cg["name"] if primary_cg else "Caregiver",
                "caregiverPhone": primary_cg["phone"] if primary_cg else "+91 98450 12345"
            }
        }

    # --- Caregiver Multi-Patient Management Endpoints ---
    @app.get("/api/v1/caregiver/patients")
    def get_caregiver_patients(auth: Dict[str, Any] = Depends(require_caregiver_auth)):
        cg_id = auth["sub"]
        conn = smaran_db.get_db_connection()
        cursor = conn.cursor()

        cursor.execute("""
            SELECT p.id, p.name, p.age, p.primary_language, p.cognitive_stage, p.diopter, p.streak_days, l.role_type, l.linked_at
            FROM patients p
            JOIN caregiver_patient_links l ON p.id = l.patient_id
            WHERE l.caregiver_id = ?
            ORDER BY l.linked_at ASC
        """, (cg_id,))
        patients = [dict(row) for row in cursor.fetchall()]
        conn.close()

        return {"status": "success", "patients": patients}

    @app.post("/api/v1/caregiver/patients/add")
    def add_patient_to_caregiver(req: AddPatientRequest, auth: Dict[str, Any] = Depends(require_caregiver_auth)):
        cg_id = auth["sub"]
        conn = smaran_db.get_db_connection()
        cursor = conn.cursor()

        if req.is_patient_registered:
            # Link existing patient
            if not req.existing_patient_id or not req.existing_patient_pin:
                conn.close()
                raise HTTPException(status_code=400, detail="Existing Patient ID and PIN are required.")

            cursor.execute(
                "SELECT id, name, age, pin_hash, salt, primary_language, cognitive_stage, diopter, streak_days FROM patients WHERE id = ?",
                (req.existing_patient_id.strip().upper(),)
            )
            pat = cursor.fetchone()
            if not pat or not smaran_db.verify_secret(req.existing_patient_pin.strip(), pat["pin_hash"], pat["salt"]):
                conn.close()
                raise HTTPException(status_code=401, detail="Invalid Patient ID or PIN verification.")

            # Check if already linked
            cursor.execute("SELECT id FROM caregiver_patient_links WHERE caregiver_id = ? AND patient_id = ?", (cg_id, pat["id"]))
            if cursor.fetchone():
                conn.close()
                raise HTTPException(status_code=400, detail="This patient is already linked to your caregiver account.")

            link_id = "LNK-" + secrets.token_hex(4).upper()
            cursor.execute(
                "INSERT INTO caregiver_patient_links (id, caregiver_id, patient_id, role_type) VALUES (?, ?, ?, ?)",
                (link_id, cg_id, pat["id"], "SECONDARY")
            )
            patient_data = dict(pat)
            patient_creds = None
        else:
            # Create new patient
            pat_id = "PAT-" + secrets.token_hex(3).upper()
            pin_to_use = req.patient_pin.strip() if req.patient_pin else str(secrets.randbelow(9000) + 1000)
            pin_hash, pin_salt = smaran_db.hash_secret(pin_to_use)

            cursor.execute(
                "INSERT INTO patients (id, name, age, pin_hash, salt, primary_language, cognitive_stage, diopter, streak_days) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
                (
                    pat_id,
                    req.patient_name or "Loved One",
                    req.patient_age or 70,
                    pin_hash,
                    pin_salt,
                    req.primary_language or "en",
                    req.cognitive_stage or "Mild Cognitive Impairment (Early Stage)",
                    req.diopter or "+1.5",
                    1
                )
            )

            link_id = "LNK-" + secrets.token_hex(4).upper()
            cursor.execute(
                "INSERT INTO caregiver_patient_links (id, caregiver_id, patient_id, role_type) VALUES (?, ?, ?, ?)",
                (link_id, cg_id, pat_id, "PRIMARY")
            )

            patient_data = {
                "id": pat_id,
                "name": req.patient_name or "Loved One",
                "age": req.patient_age or 70,
                "primary_language": req.primary_language or "en",
                "cognitive_stage": req.cognitive_stage or "Mild Cognitive Impairment (Early Stage)",
                "diopter": req.diopter or "+1.5",
                "streak_days": 1
            }
            patient_creds = {
                "patient_id": pat_id,
                "pin": pin_to_use
            }

        conn.commit()

        # Fetch refreshed patient list
        cursor.execute("""
            SELECT p.id, p.name, p.age, p.primary_language, p.cognitive_stage, p.diopter, p.streak_days, l.role_type
            FROM patients p
            JOIN caregiver_patient_links l ON p.id = l.patient_id
            WHERE l.caregiver_id = ?
        """, (cg_id,))
        linked_patients = [dict(row) for row in cursor.fetchall()]
        conn.close()

        return {
            "status": "success",
            "message": "Patient successfully linked!",
            "patient": patient_data,
            "patient_credentials": patient_creds,
            "linked_patients": linked_patients
        }

    @app.get("/api/v1/caregiver/patients/{patient_id}")
    def get_patient_clinical_profile(patient_id: str, auth: Dict[str, Any] = Depends(require_caregiver_auth)):
        cg_id = auth["sub"]
        conn = smaran_db.get_db_connection()
        cursor = conn.cursor()

        # Strict IDOR prevention: Check if caregiver has authorization for this patient
        cursor.execute(
            "SELECT id FROM caregiver_patient_links WHERE caregiver_id = ? AND patient_id = ?",
            (cg_id, patient_id.upper())
        )
        if not cursor.fetchone():
            conn.close()
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Security Breach Prevention: You are not authorized to view this patient profile."
            )

        cursor.execute(
            "SELECT id, name, age, primary_language, cognitive_stage, diopter, streak_days, created_at FROM patients WHERE id = ?",
            (patient_id.upper(),)
        )
        pat = cursor.fetchone()
        conn.close()

        if not pat:
            raise HTTPException(status_code=404, detail="Patient not found.")

        return {"status": "success", "patient": dict(pat)}

    # --- Scaling & Cognitive Game Endpoints ---
    @app.post("/api/v1/scaling/config")
    def get_scaling_config(req: DiopterRequest):
        return compute_ui_scaling(severity=req.severity, diopter=req.diopter)

    @app.get("/api/v1/games/memory/round")
    def get_memory_round(difficulty: str = "easy"):
        return memory_game.generate_round(difficulty_level=difficulty)

    @app.post("/api/v1/games/memory/submit")
    def submit_memory_round(req: AnswerSubmitRequest):
        return memory_game.validate_attempt(req.selected_option, req.correct_option, req.response_time_ms)

    @app.get("/api/v1/games/attention/sequence")
    def get_attention_sequence(difficulty: str = "easy"):
        return attention_game.generate_sequence(difficulty_level=difficulty)

    @app.post("/api/v1/games/attention/submit")
    def submit_attention_sequence(req: SequenceSubmitRequest):
        return attention_game.validate_attempt(req.target_sequence, req.patient_input, req.response_time_ms)

    @app.get("/api/v1/games/routine/round")
    def get_routine_round(language: str = "en", difficulty: str = "easy"):
        return routine_game.generate_round(language=language, difficulty_level=difficulty)

    @app.post("/api/v1/games/routine/submit")
    def submit_routine_round(req: RoutineSubmitRequest):
        return routine_game.validate_attempt(req.patient_order, req.correct_order, req.response_time_ms)

    @app.get("/api/v1/games/objects/round")
    def get_objects_round(language: str = "en", difficulty: str = "easy"):
        return object_game.generate_round(language=language, difficulty_level=difficulty)

    @app.post("/api/v1/games/objects/submit")
    def submit_objects_round(req: AnswerSubmitRequest):
        return object_game.validate_attempt(req.selected_option, req.correct_option, req.response_time_ms)

    @app.post("/api/v1/difficulty/predict")
    def predict_difficulty(req: DifficultyPredictRequest):
        return difficulty_engine.predict_next_difficulty(req.session_history, req.current_level, req.game_type)

    @app.get("/api/v1/reminders/due")
    def get_due_reminders(patient_id: str = "pat_01", language: str = "en"):
        reminders = bot_instance.get_due_reminders(patient_id)
        if not reminders:
            return {"due_reminders": []}
        prompts = [bot_instance.generate_bot_prompt(rem, language) for rem in reminders]
        return {"due_reminders": prompts}

    @app.post("/api/v1/reminders/interact")
    def interact_with_bot(req: BotInteractRequest):
        return bot_instance.process_patient_intent(req.reminder_id, req.patient_speech_input, req.language)

else:
    app = None

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("api_server:app", host="0.0.0.0", port=8000, reload=True)