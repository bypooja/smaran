"""
ML Training Script — Adaptive Difficulty Model
Generates synthetic game session logs for dementia patients and trains a DecisionTreeClassifier.
Saves model to ml/difficulty_model.pkl
"""

import os
import random
import pickle
import numpy as np
from typing import List, Dict, Any, Tuple

# Try importing scikit-learn
try:
    from sklearn.tree import DecisionTreeClassifier
    from sklearn.metrics import accuracy_score
    SKLEARN_AVAILABLE = True
except ImportError:
    SKLEARN_AVAILABLE = False

GAME_TYPES = {"memory": 0, "attention": 1, "routine": 2, "object_recognition": 3}
LEVELS = {"easy": 0, "medium": 1, "hard": 2}
REVERSE_LEVELS = {0: "easy", 1: "medium", 2: "hard"}

def generate_synthetic_sessions(n_samples: int = 600) -> Tuple[np.ndarray, np.ndarray]:
    """
    Generates synthetic session logs representing dementia patient gameplay:
    Features: [avg_accuracy, avg_response_time_ms, streak_count, game_type_code, current_level_code]
    Target Label: next_level_code (0: easy, 1: medium, 2: hard)
    """
    X = []
    y = []

    for _ in range(n_samples):
        game_type = random.choice(list(GAME_TYPES.values()))
        curr_level = random.choice(list(LEVELS.values()))
        
        # Simulate accuracy & response time based on cognitive performance trends
        avg_accuracy = round(random.uniform(0.1, 1.0), 2)
        avg_response_time = random.randint(1500, 12000)  # ms
        streak_count = random.randint(0, 5)

        # Rule to determine ground truth next level
        if avg_accuracy >= 0.80 and avg_response_time <= 5000:
            next_level = min(2, curr_level + 1)
        elif avg_accuracy <= 0.45 or avg_response_time >= 9000:
            next_level = max(0, curr_level - 1)
        else:
            next_level = curr_level

        X.append([avg_accuracy, avg_response_time, streak_count, game_type, curr_level])
        y.append(next_level)

    return np.array(X), np.array(y)

def train_and_save_model(output_path: str = None) -> bool:
    """Trains DecisionTreeClassifier model and saves as pickle."""
    if not SKLEARN_AVAILABLE:
        print("[WARNING] scikit-learn is not installed in the current environment. Rule-based model will be used as fallback.")
        return False

    if output_path is None:
        output_dir = os.path.join(os.path.dirname(__file__), "..", "ml")
        os.makedirs(output_dir, exist_ok=True)
        output_path = os.path.join(output_dir, "difficulty_model.pkl")

    X, y = generate_synthetic_sessions(600)
    
    # Train decision tree
    clf = DecisionTreeClassifier(max_depth=4, random_state=42)
    clf.fit(X, y)
    
    # Evaluate
    preds = clf.predict(X)
    acc = accuracy_score(y, preds)
    print(f"[ML TRAINER] Model successfully trained! Training Accuracy: {acc * 100:.2f}%")

    with open(output_path, "wb") as f:
        pickle.dump({"model": clf, "game_types": GAME_TYPES, "levels": LEVELS}, f)
        
    print(f"[ML TRAINER] Model saved to {output_path}")
    return True

if __name__ == "__main__":
    train_and_save_model()
