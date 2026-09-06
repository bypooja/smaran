"""
Object Recognition Game Engine — Cultural Familiarity
Cognitive stimulation using familiar regional North-Eastern cultural items.
"""

import json
import os
import random
from typing import List, Dict, Any

DATA_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "objects_catalog.json")

def load_objects_catalog() -> List[Dict[str, Any]]:
    """Loads object catalog from JSON dataset."""
    if os.path.exists(DATA_PATH):
        with open(DATA_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    return [
        {
            "object_id": "japi_01",
            "image_url": "assets/objects/japi.jpg",
            "names": {"en": "Bamboo Hat (Japi)", "as": "জাপি", "bn": "জাপি"},
            "audio_url": {"en": "assets/audio/japi_en.mp3"},
            "category": "traditional_wear"
        }
    ]

def generate_round(
    language: str = "en",
    difficulty_level: str = "easy"
) -> Dict[str, Any]:
    """
    Generates an object recognition round serving image URL, audio playback URL, and localized options.
    """
    catalog = load_objects_catalog()
    lang = language.lower() if language.lower() in ["en", "as", "bn"] else "en"
    
    target = random.choice(catalog)
    target_name = target["names"].get(lang, target["names"]["en"])
    
    num_options = 3 if difficulty_level.lower() == "easy" else 4
    
    # Collect distractor names in the target language
    all_names = [obj["names"].get(lang, obj["names"]["en"]) for obj in catalog if obj["object_id"] != target["object_id"]]
    
    distractors = random.sample(all_names, min(num_options - 1, len(all_names)))
    options = distractors + [target_name]
    random.shuffle(options)

    return {
        "game_type": "object_recognition",
        "difficulty_level": difficulty_level,
        "language": lang,
        "object_id": target["object_id"],
        "image_url": target["image_url"],
        "audio_url": target["audio_url"].get(lang, target["audio_url"].get("en")),
        "category": target["category"],
        "options": options,
        "correct_name": target_name
    }

def validate_attempt(
    selected_name: str,
    correct_name: str,
    response_time_ms: int
) -> Dict[str, Any]:
    """
    Validates patient response and calculates score.
    """
    is_correct = selected_name.strip().lower() == correct_name.strip().lower()
    accuracy = 1.0 if is_correct else 0.0
    
    base_score = 100 if is_correct else 0
    speed_bonus = max(0, 40 - int(response_time_ms / 250)) if is_correct else 0
    
    return {
        "game_type": "object_recognition",
        "is_correct": is_correct,
        "accuracy": accuracy,
        "response_time_ms": response_time_ms,
        "score": base_score + speed_bonus
    }
