"""
Attention Game Engine — Pattern-Tap Sequences
Concentration & short-term working memory training for dementia patients.
"""

import random
from typing import List, Dict, Any

DIFFICULTY_PARAMS = {
    "easy": {"grid_size": 9, "length": 3, "display_speed_ms": 1000},
    "medium": {"grid_size": 9, "length": 4, "display_speed_ms": 850},
    "hard": {"grid_size": 16, "length": 5, "display_speed_ms": 700}
}

def generate_sequence(difficulty_level: str = "easy") -> Dict[str, Any]:
    """
    Procedurally generates a pattern sequence of illuminated grid cells.
    """
    params = DIFFICULTY_PARAMS.get(difficulty_level.lower(), DIFFICULTY_PARAMS["easy"])
    grid_size = params["grid_size"]
    length = params["length"]
    
    # Generate random sequence without immediate duplicate cell light-up
    sequence = []
    available_cells = list(range(grid_size))
    
    for _ in range(length):
        if sequence:
            candidates = [c for c in available_cells if c != sequence[-1]]
            cell = random.choice(candidates)
        else:
            cell = random.choice(available_cells)
        sequence.append(cell)

    return {
        "game_type": "attention",
        "difficulty_level": difficulty_level,
        "grid_size": grid_size,
        "grid_dimensions": "3x3" if grid_size == 9 else "4x4",
        "sequence": sequence,
        "sequence_length": len(sequence),
        "display_speed_ms": params["display_speed_ms"]
    }

def validate_attempt(
    target_sequence: List[int],
    patient_input: List[int],
    response_time_ms: int
) -> Dict[str, Any]:
    """
    Validates patient tap sequence against the target pattern.
    Calculates prefix matching accuracy for partial credit.
    """
    if not target_sequence:
        return {"error": "Target sequence cannot be empty"}
        
    is_exact_match = target_sequence == patient_input
    
    # Calculate matching prefix length
    matched_count = 0
    for t_val, p_val in zip(target_sequence, patient_input):
        if t_val == p_val:
            matched_count += 1
        else:
            break
            
    accuracy = matched_count / float(len(target_sequence))
    
    base_score = int(accuracy * 100)
    speed_bonus = max(0, 30 - int(response_time_ms / 300)) if is_exact_match else 0
    
    return {
        "game_type": "attention",
        "is_exact_match": is_exact_match,
        "accuracy": round(accuracy, 2),
        "matched_steps": matched_count,
        "total_steps": len(target_sequence),
        "response_time_ms": response_time_ms,
        "score": base_score + speed_bonus
    }
