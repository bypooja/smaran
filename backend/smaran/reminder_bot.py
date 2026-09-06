"""
AI Bot with Reminders Engine
Conversational AI reminder assistant tailored for dementia patients.
Supports multilingual prompts (EN, AS, BN), reminder tracking, intent analysis, and caregiver alerts.
"""

from datetime import datetime, timedelta
from typing import List, Dict, Any, Optional

REMINDER_TYPES = ["medicine", "hydration", "activity", "appointment", "meal"]

# Localized bot speech templates
BOT_SPEECH_TEMPLATES = {
    "en": {
        "medicine": "Hello {name}! It's time for your morning medicine. Have you taken it?",
        "hydration": "Hi {name}! Time to drink a nice glass of water to stay hydrated.",
        "activity": "Hello {name}! Let's take a gentle 5-minute walk outside in the sunlight.",
        "appointment": "Hi {name}! You have a doctor appointment scheduled for today at {time}.",
        "meal": "Hello {name}! It's lunchtime. Hope you enjoy your meal!",
        "ack_affirmative": "Wonderful job, {name}! I have recorded that you completed this.",
        "ack_snooze": "No problem {name}! I will remind you again in 15 minutes.",
        "ack_query": "Your prescription says 1 tablet of Blood Pressure medicine after breakfast."
    },
    "as": {
        "medicine": "নমস্কাৰ {name}! আপোনাৰ পুৱাৰ ঔষধ খোৱাৰ সময় হৈছে। আপুনি ঔষধ খালেনে?",
        "hydration": "নমস্কাৰ {name}! এতিয়া এ গ্লাছ পানী খোৱাৰ সময় হৈছে।",
        "activity": "নমস্কাৰ {name}! বলক কিছু সময় ৰ’দত খোজ কাঢ়োঁ।",
        "appointment": "নমস্কাৰ {name}! আজি {time} বজাত আপোনাৰ চিকিৎসকৰ সাক্ষাৎ আছে।",
        "meal": "নমস্কাৰ {name}! দুপৰীয়াৰ আহাৰ খোৱাৰ সময় হৈছে।",
        "ack_affirmative": "বৰ ধুনীয়া, {name}! মই আপোনাৰ ঔষধ খোৱা তথ্য সংৰক্ষণ কৰিলোঁ।",
        "ack_snooze": "একো কথা নাই {name}! মই ১৫ মিনিট পিছত আকৌ মন পেলাই দিম।",
        "ack_query": "আপোনাৰ ঔষধ: পুৱাৰ আহাৰৰ পিছত ১ টা চাপৰ টেবলেট।"
    },
    "bn": {
        "medicine": "নমস্কার {name}! আপনার সকালের ওষুধ খাওয়ার সময় হয়েছে। আপনি কি ওষুধ খেয়েছেন?",
        "hydration": "নমস্কার {name}! এক গ্লাস জল খাওয়ার সময় হয়েছে।",
        "activity": "নমস্কার {name}! চলুন একটু রোদে হেঁটে আসি।",
        "appointment": "নমস্কার {name}! আজ {time} টায় আপনার ডাক্তারের সাথে দেখা করার কথা।",
        "meal": "নমস্কার {name}! দুপুরের খাবার খাওয়ার সময় হয়েছে।",
        "ack_affirmative": "খুব ভালো, {name}! আমি রেকর্ড করে রেখেছি।",
        "ack_snooze": "ঠিক আছে {name}! ১৫ মিনিট পরে আবার মনে করিয়ে দেব।",
        "ack_query": "আপনার ওষুধ: প্রাতরাশের পর ১ টি ব্লাড প্রেশারের ট্যাবলেট।"
    }
}

class AIReminderBot:
    def __init__(self):
        self.reminders_db: List[Dict[str, Any]] = []
        self._seed_sample_reminders()

    def _seed_sample_reminders(self):
        """Seed sample initial reminders for testing."""
        now = datetime.now()
        self.reminders_db = [
            {
                "reminder_id": "rem_101",
                "patient_id": "pat_01",
                "patient_name": "Anima Devi",
                "type": "medicine",
                "title": "Blood Pressure Medicine",
                "scheduled_time": (now - timedelta(minutes=5)).strftime("%H:%M"),
                "status": "pending",
                "recurrence": "daily",
                "is_critical": True
            },
            {
                "reminder_id": "rem_102",
                "patient_id": "pat_01",
                "patient_name": "Anima Devi",
                "type": "hydration",
                "title": "Drink 1 Glass Water",
                "scheduled_time": (now + timedelta(minutes=30)).strftime("%H:%M"),
                "status": "pending",
                "recurrence": "every_2_hours",
                "is_critical": False
            }
        ]

    def add_reminder(
        self,
        patient_id: str,
        patient_name: str,
        reminder_type: str,
        title: str,
        scheduled_time: str,
        is_critical: bool = False
    ) -> Dict[str, Any]:
        """Creates a new reminder entry."""
        rem_id = f"rem_{len(self.reminders_db) + 101}"
        new_rem = {
            "reminder_id": rem_id,
            "patient_id": patient_id,
            "patient_name": patient_name,
            "type": reminder_type if reminder_type in REMINDER_TYPES else "activity",
            "title": title,
            "scheduled_time": scheduled_time,
            "status": "pending",
            "recurrence": "daily",
            "is_critical": is_critical
        }
        self.reminders_db.append(new_rem)
        return new_rem

    def get_due_reminders(self, patient_id: str) -> List[Dict[str, Any]]:
        """Fetches pending due reminders for the patient."""
        return [r for r in self.reminders_db if r["patient_id"] == patient_id and r["status"] == "pending"]

    def generate_bot_prompt(
        self,
        reminder: Dict[str, Any],
        language: str = "en"
    ) -> Dict[str, Any]:
        """
        Generates empathetic, dementia-friendly conversational speech prompt for the AI bot.
        """
        lang = language.lower() if language.lower() in BOT_SPEECH_TEMPLATES else "en"
        r_type = reminder.get("type", "medicine")
        name = reminder.get("patient_name", "Friend")
        time_str = reminder.get("scheduled_time", "now")

        template = BOT_SPEECH_TEMPLATES[lang].get(r_type, BOT_SPEECH_TEMPLATES[lang]["medicine"])
        speech_text = template.format(name=name, time=time_str)

        return {
            "reminder_id": reminder.get("reminder_id"),
            "language": lang,
            "type": r_type,
            "bot_speech_prompt": speech_text,
            "visual_badge_color": "#DC3545" if reminder.get("is_critical") else "#0D6EFD",
            "suggested_quick_responses": self._get_quick_responses(lang)
        }

    def _get_quick_responses(self, language: str) -> List[str]:
        """Returns simplified voice/tap options for elderly dementia patients."""
        if language == "as":
            return ["ইম, খাইছোঁ (Yes, Taken)", "পিছত খাম (Later)", "কি ঔষধ? (Which medicine?)"]
        elif language == "bn":
            return ["হ্যাঁ, খেয়েছি (Yes, Taken)", "পরে খাব (Later)", "কী ওষুধ? (Which medicine?)"]
        else:
            return ["Yes, I took it", "Remind me later", "Which medicine?"]

    def process_patient_intent(
        self,
        reminder_id: str,
        patient_speech_input: str,
        language: str = "en"
    ) -> Dict[str, Any]:
        """
        Analyzes patient voice/text response intent and updates reminder status.
        Intents: AFFIRMATIVE, SNOOZE, QUERY, NEGATIVE
        """
        lang = language.lower() if language.lower() in BOT_SPEECH_TEMPLATES else "en"
        text = patient_speech_input.strip().lower()
        
        # Simple dementia-friendly NLP intent matching
        affirmative_keywords = ["yes", "took", "done", "khaiso", "kheyechi", "ইম", "খাইছোঁ", "হ্যাঁ", "খেয়েছি"]
        snooze_keywords = ["later", "after", "wait", "pisot", "pore", "পিছত", "পরে", "পড়ে"]
        query_keywords = ["which", "what", "ki", "কী", "কি"]

        matched_reminder = next((r for r in self.reminders_db if r["reminder_id"] == reminder_id), None)
        patient_name = matched_reminder.get("patient_name", "Friend") if matched_reminder else "Friend"

        if any(kw in text for kw in affirmative_keywords):
            intent = "AFFIRMATIVE"
            if matched_reminder:
                matched_reminder["status"] = "acknowledged"
            bot_reply = BOT_SPEECH_TEMPLATES[lang]["ack_affirmative"].format(name=patient_name)
            caregiver_alert = None
            
        elif any(kw in text for kw in snooze_keywords):
            intent = "SNOOZE"
            if matched_reminder:
                matched_reminder["status"] = "snoozed"
            bot_reply = BOT_SPEECH_TEMPLATES[lang]["ack_snooze"].format(name=patient_name)
            caregiver_alert = None
            
        elif any(kw in text for kw in query_keywords):
            intent = "QUERY"
            bot_reply = BOT_SPEECH_TEMPLATES[lang]["ack_query"].format(name=patient_name)
            caregiver_alert = None
            
        else:
            intent = "UNRESOLVED"
            bot_reply = BOT_SPEECH_TEMPLATES[lang]["medicine"].format(name=patient_name, time="")
            # Escalation alert if critical medicine is unresolved
            caregiver_alert = None
            if matched_reminder and matched_reminder.get("is_critical"):
                matched_reminder["status"] = "missed"
                caregiver_alert = {
                    "alert_type": "CRITICAL_MEDICINE_MISSED",
                    "patient_id": matched_reminder["patient_id"],
                    "patient_name": patient_name,
                    "title": matched_reminder["title"],
                    "timestamp": datetime.now().isoformat(),
                    "message": f"Alert! Patient {patient_name} missed critical reminder: '{matched_reminder['title']}'."
                }

        return {
            "reminder_id": reminder_id,
            "patient_input": patient_speech_input,
            "detected_intent": intent,
            "bot_speech_reply": bot_reply,
            "updated_reminder_status": matched_reminder["status"] if matched_reminder else "unknown",
            "caregiver_alert": caregiver_alert
        }
