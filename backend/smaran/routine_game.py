"""
Daily Routine Recall Game Engine — Sequencing
Cognitive sequencing and daily executive function exercise for dementia patients.
"""

import json
import os
import random
from typing import List, Dict, Any, Optional

DATA_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "routine_sequences.json")

def load_routines() -> List[Dict[str, Any]]:
    """Loads routine sequences from JSON dataset."""
    if os.path.exists(DATA_PATH):
        with open(DATA_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    # Hardcoded fallback routines if file missing
    return [
        {
            "id": "morning_en",
            "title": "Morning Routine",
            "language": "en",
            "steps": ["Wake up", "Brush teeth", "Eat breakfast", "Take medicine", "Sit in sunlight"]
        }
    ]

def generate_round(
    language: str = "en",
    difficulty_level: str = "easy"
) -> Dict[str, Any]:
    """
    Picks a routine for the requested language and shuffles a subset of steps.
    """
    all_routines = load_routines()
    matching = [r for r in all_routines if r.get("language", "en").lower() == language.lower()]
    
    if not matching:
        matching = [r for r in all_routines if r.get("language") == "en"]
        
    routine = random.choice(matching)
    steps = routine["steps"]
    
    # Determine how many steps to include based on difficulty
    num_steps = 3 if difficulty_level.lower() == "easy" else (4 if difficulty_level.lower() == "medium" else min(5, len(steps)))
    selected_steps = steps[:num_steps]
    
    shuffled = selected_steps.copy()
    while shuffled == selected_steps and len(shuffled) > 1:
        random.shuffle(shuffled)

    return {
        "game_type": "routine",
        "routine_id": routine["id"],
        "title": routine["title"],
        "language": routine["language"],
        "difficulty_level": difficulty_level,
        "shuffled_steps": shuffled,
        "correct_order": selected_steps
    }

def validate_attempt(
    patient_order: List[str],
    correct_order: List[str],
    response_time_ms: int
) -> Dict[str, Any]:
    """
    Validates patient step ordering accuracy.
    """
    if not correct_order or len(patient_order) != len(correct_order):
        return {"error": "Invalid order input length"}

    matches = sum(1 for p, c in zip(patient_order, correct_order) if p.strip().lower() == c.strip().lower())
    accuracy = matches / float(len(correct_order))
    is_correct = matches == len(correct_order)
    
    base_score = int(accuracy * 100)
    speed_bonus = max(0, 40 - int(response_time_ms / 300)) if is_correct else 0

    return {
        "game_type": "routine",
        "is_correct": is_correct,
        "accuracy": round(accuracy, 2),
        "correct_positions": matches,
        "total_steps": len(correct_order),
        "response_time_ms": response_time_ms,
        "score": base_score + speed_bonus
    }
