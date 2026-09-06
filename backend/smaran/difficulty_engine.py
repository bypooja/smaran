"""
Adaptive Difficulty Engine — Hybrid AI/ML Model
Provides rule-based fallback and scikit-learn ML inference for dynamic cognitive game difficulty.
"""

import os
import pickle
from typing import List, Dict, Any, Optional

# Path to trained ML model file
MODEL_PATH = os.path.join(os.path.dirname(__file__), "..", "ml", "difficulty_model.pkl")

LEVEL_ORDER = ["easy", "medium", "hard"]
LEVEL_MAP = {"easy": 0, "medium": 1, "hard": 2}
REVERSE_LEVEL_MAP = {0: "easy", 1: "medium", 2: "hard"}
GAME_TYPE_MAP = {"memory": 0, "attention": 1, "routine": 2, "object_recognition": 3}

def rule_based_next_difficulty(
    current_level: str,
    avg_accuracy: float,
    avg_response_time_ms: float
) -> Dict[str, Any]:
    """
    Phase 1 Rule-based Adaptive Difficulty Engine.
    Adjusts difficulty based on accuracy and response time metrics.
    """
    curr_idx = LEVEL_MAP.get(current_level.lower(), 0)
    reason = "Performance within standard parameters; level maintained."
    new_idx = curr_idx

    # Level Up conditions: >85% accuracy and fast response time
    if avg_accuracy >= 0.85 and avg_response_time_ms <= 4500:
        if curr_idx < len(LEVEL_ORDER) - 1:
            new_idx = curr_idx + 1
            reason = f"High accuracy ({avg_accuracy * 100:.0f}%) & fast response time ({avg_response_time_ms:.0f}ms). Promoted level!"
        else:
            reason = "Maximum difficulty reached."
            
    # Level Down conditions: <50% accuracy or very slow response time
    elif avg_accuracy < 0.50 or avg_response_time_ms >= 9000:
        if curr_idx > 0:
            new_idx = curr_idx - 1
            reason = f"Lower accuracy ({avg_accuracy * 100:.0f}%) or extended response time ({avg_response_time_ms:.0f}ms). Reduced level for comfort."
        else:
            reason = "Minimum difficulty active."

    return {
        "engine": "rule_based",
        "previous_level": current_level,
        "next_level": LEVEL_ORDER[new_idx],
        "adjusted": new_idx != curr_idx,
        "reason": reason
    }

def predict_next_difficulty(
    session_history: List[Dict[str, Any]],
    current_level: str = "easy",
    game_type: str = "memory"
) -> Dict[str, Any]:
    """
    Phase 2 ML Model Prediction with Rule-Based Fallback.
    """
    if not session_history:
        return {
            "engine": "default",
            "previous_level": current_level,
            "next_level": current_level,
            "adjusted": False,
            "reason": "Insufficient session history."
        }

    # Extract performance metrics from last 3-5 sessions
    recent_sessions = session_history[-3:]
    avg_accuracy = sum(s.get("accuracy", 0.0) for s in recent_sessions) / len(recent_sessions)
    avg_response_time = sum(s.get("response_time_ms", 5000) for s in recent_sessions) / len(recent_sessions)
    
    streak_count = 0
    for s in reversed(session_history):
        if s.get("accuracy", 0.0) >= 0.80:
            streak_count += 1
        else:
            break

    # Check if trained scikit-learn model exists
    if os.path.exists(MODEL_PATH):
        try:
            with open(MODEL_PATH, "rb") as f:
                model_data = pickle.load(f)
                clf = model_data["model"]

            # Prepare feature vector: [avg_accuracy, avg_response_time_ms, streak_count, game_type_code, current_level_code]
            game_code = GAME_TYPE_MAP.get(game_type.lower(), 0)
            level_code = LEVEL_MAP.get(current_level.lower(), 0)
            
            features = [[avg_accuracy, avg_response_time, streak_count, game_code, level_code]]
            predicted_code = int(clf.predict(features)[0])
            predicted_level = REVERSE_LEVEL_MAP.get(predicted_code, current_level)

            return {
                "engine": "scikit_learn_decision_tree",
                "previous_level": current_level,
                "next_level": predicted_level,
                "adjusted": predicted_level != current_level,
                "metrics": {
                    "avg_accuracy": round(avg_accuracy, 2),
                    "avg_response_time_ms": round(avg_response_time, 0),
                    "streak_count": streak_count
                },
                "reason": f"ML model predicted level '{predicted_level}' based on patient gameplay features."
            }
        except Exception as e:
            # Fallback to rule-based engine if model loading fails
            pass

    # Fallback to Rule-based engine
    res = rule_based_next_difficulty(current_level, avg_accuracy, avg_response_time)
    res["metrics"] = {
        "avg_accuracy": round(avg_accuracy, 2),
        "avg_response_time_ms": round(avg_response_time, 0),
        "streak_count": streak_count
    }
    return res
