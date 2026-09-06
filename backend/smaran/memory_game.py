"""
Memory Game Engine — Face & Name Recall
Reminiscence-based personalized memory game for dementia patients.
"""

import random
from typing import List, Dict, Any

DEFAULT_DEMO_PHOTOS = [
    {"photo_id": "p1", "image_url": "assets/family/grandfather.jpg", "person_name": "Ramesh (Grandfather)"},
    {"photo_id": "p2", "image_url": "assets/family/grandmother.jpg", "person_name": "Sunita (Grandmother)"},
    {"photo_id": "p3", "image_url": "assets/family/son.jpg", "person_name": "Rahul (Son)"},
    {"photo_id": "p4", "image_url": "assets/family/daughter.jpg", "person_name": "Priya (Daughter)"},
    {"photo_id": "p5", "image_url": "assets/family/granddaughter.jpg", "person_name": "Ananya (Granddaughter)"},
    {"photo_id": "p6", "image_url": "assets/family/brother.jpg", "person_name": "Vikram (Brother)"}
]

def generate_round(
    patient_photos: List[Dict[str, Any]] = None,
    difficulty_level: str = "easy"
) -> Dict[str, Any]:
    """
    Generates a memory game round with a target photo and distractor name options.
    """
    is_custom = bool(patient_photos and len(patient_photos) >= 1)
    photos = patient_photos if is_custom else DEFAULT_DEMO_PHOTOS
    
    target = random.choice(photos)
    target_name = target["person_name"]
    
    num_distractors = 2 if difficulty_level.lower() == "easy" else (3 if difficulty_level.lower() == "medium" else 4)
    
    # Select distractor names from other photos in the list
    other_names = [p["person_name"] for p in photos if p["person_name"] != target_name]
    
    if len(other_names) < num_distractors:
        # Fallback names if photos list is small
        fallback_pool = ["Anita (Aunt)", "Suresh (Uncle)", "Amit (Nephew)", "Kavita (Niece)"]
        other_names.extend([name for name in fallback_pool if name != target_name and name not in other_names])

    selected_distractors = random.sample(other_names, min(num_distractors, len(other_names)))
    
    options = selected_distractors + [target_name]
    random.shuffle(options)
    
    return {
        "game_type": "memory",
        "difficulty_level": difficulty_level,
        "photo_id": target.get("photo_id"),
        "image_url": target.get("image_url"),
        "options": options,
        "correct_name": target_name,
        "is_custom_memory": is_custom,
        "story": target.get("story", "")
    }

def validate_attempt(
    selected_name: str,
    correct_name: str,
    response_time_ms: int
) -> Dict[str, Any]:
    """
    Validates patient response and scores accuracy.
    """
    is_correct = selected_name.strip().lower() == correct_name.strip().lower()
    accuracy = 1.0 if is_correct else 0.0
    
    # Calculate score based on accuracy and speed bonus
    base_score = 100 if is_correct else 0
    speed_bonus = max(0, 50 - int(response_time_ms / 200)) if is_correct else 0
    
    return {
        "game_type": "memory",
        "is_correct": is_correct,
        "accuracy": accuracy,
        "response_time_ms": response_time_ms,
        "score": base_score + speed_bonus
    }
