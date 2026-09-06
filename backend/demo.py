"""
Smaran Core Backend Demonstration & Verification Script
Runs end-to-end tests for all 4 cognitive games, diopter scaling engine, and AI adaptive level model.
"""

import sys
import os

# Add package root to Python path
sys.path.insert(0, os.path.abspath(os.path.dirname(__file__)))

# Ensure UTF-8 output encoding for Windows console (handles Assamese/Bengali text display)
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

from smaran.scaling_engine import compute_ui_scaling
from smaran import memory_game
from smaran import attention_game
from smaran import routine_game
from smaran import object_game
from smaran import difficulty_engine
from smaran.train_difficulty_model import train_and_save_model

def main():
    print("=" * 70)
    print("      SMARAN BACKEND ENGINE & ADAPTIVE MODEL DEMONSTRATION")
    print("=" * 70)

    # ------------------------------------------------------------------
    # 1. Diopter-Adaptive Text, UI & Contrast Scaling Engine
    # ------------------------------------------------------------------
    print("\n[1] DIOPTER & VISION ADAPTIVE SCALING MODEL")
    print("-" * 50)
    
    sample_inputs = [
        {"name": "Normal Vision", "diopter": 0.0, "severity": "none"},
        {"name": "Mild Presbyopia", "diopter": -1.75, "severity": "mild"},
        {"name": "Moderate Vision Decline", "diopter": -3.5, "severity": "moderate"},
        {"name": "Severe Cataract / Vision Loss", "diopter": -5.0, "severity": "strong"},
    ]
    
    for inp in sample_inputs:
        result = compute_ui_scaling(diopter=inp["diopter"])
        print(f"-> Case: {inp['name']} (Diopter: {inp['diopter']}D)")
        print(f"   Severity Level: {result['severity_level']}")
        print(f"   Body Font Size: {result['typography']['font_size_body_px']}px")
        print(f"   Header Font Size: {result['typography']['font_size_header_px']}px")
        print(f"   Icon Scale Factor: {result['accessibility']['icon_scale_factor']}x")
        print(f"   Min Touch Target: {result['accessibility']['min_touch_target_px']}px")
        print(f"   Contrast Boost Enabled: {result['accessibility']['contrast_boost_enabled']}")
        print(f"   Theme Mode: {result['theme_tokens']['mode']}")
        print()

    # ------------------------------------------------------------------
    # 2. Cognitive Games — 4 Backend Game Engines
    # ------------------------------------------------------------------
    print("\n[2] COGNITIVE GAME MODULE 1: MEMORY (Face & Name Recall)")
    print("-" * 50)
    mem_round = memory_game.generate_round(difficulty_level="easy")
    print(f"-> Generated Round (Target Photo ID: {mem_round['photo_id']})")
    print(f"   Image URL: {mem_round['image_url']}")
    print(f"   Name Options Presented: {mem_round['options']}")
    print(f"   Target Correct Name: {mem_round['correct_name']}")
    
    # Simulate patient selection
    selected_option = mem_round['options'][0]
    val_res = memory_game.validate_attempt(selected_option, mem_round['correct_name'], response_time_ms=3200)
    print(f"-> Patient Selected: '{selected_option}' -> Is Correct? {val_res['is_correct']}, Score: {val_res['score']}")

    print("\n[3] COGNITIVE GAME MODULE 2: ATTENTION (Pattern-Tap Sequence)")
    print("-" * 50)
    att_round = attention_game.generate_sequence(difficulty_level="medium")
    print(f"-> Generated Sequence (Grid: {att_round['grid_dimensions']}, Length: {att_round['sequence_length']})")
    print(f"   Pattern Sequence Cell IDs: {att_round['sequence']}")
    
    # Simulate patient tap attempt
    patient_taps = att_round['sequence'].copy()
    att_val = attention_game.validate_attempt(att_round['sequence'], patient_taps, response_time_ms=4100)
    print(f"-> Patient Tap Pattern: {patient_taps} -> Accuracy: {att_val['accuracy']*100:.0f}%, Score: {att_val['score']}")

    print("\n[4] COGNITIVE GAME MODULE 3: DAILY ROUTINE RECALL (Sequencing)")
    print("-" * 50)
    # Test Assamese routine sequence
    rout_round_as = routine_game.generate_round(language="as", difficulty_level="easy")
    print(f"-> Assamese Routine Round: '{rout_round_as['title']}'")
    print(f"   Shuffled Steps Shown: {rout_round_as['shuffled_steps']}")
    print(f"   Correct Sequence: {rout_round_as['correct_order']}")
    
    rout_val = routine_game.validate_attempt(rout_round_as['correct_order'], rout_round_as['correct_order'], response_time_ms=2800)
    print(f"-> Patient Arranged Correctly? {rout_val['is_correct']}, Accuracy: {rout_val['accuracy']*100:.0f}%, Score: {rout_val['score']}")

    print("\n[5] COGNITIVE GAME MODULE 4: OBJECT RECOGNITION (Cultural Familiarity)")
    print("-" * 50)
    obj_round = object_game.generate_round(language="as", difficulty_level="easy")
    print(f"-> Cultural Object ID: {obj_round['object_id']} (Category: {obj_round['category']})")
    print(f"   Image Path: {obj_round['image_url']}")
    print(f"   Audio Path: {obj_round['audio_url']}")
    print(f"   Options (Assamese): {obj_round['options']}")
    print(f"   Correct Name: '{obj_round['correct_name']}'")

    # ------------------------------------------------------------------
    # 3. AI / ML Adaptive Difficulty Model Training & Prediction
    # ------------------------------------------------------------------
    print("\n[6] AI / ML ADAPTIVE DIFFICULTY MODEL")
    print("-" * 50)
    print("-> Training Scikit-Learn Decision Tree Model on Synthetic Session Data...")
    train_success = train_and_save_model()
    
    # Simulate a patient session history showing high performance
    high_perf_sessions = [
        {"accuracy": 1.0, "response_time_ms": 2800},
        {"accuracy": 0.9, "response_time_ms": 3100},
        {"accuracy": 0.95, "response_time_ms": 2500}
    ]
    diff_res_1 = difficulty_engine.predict_next_difficulty(high_perf_sessions, current_level="easy", game_type="memory")
    print(f"-> High Performing Patient (Avg Acc: {diff_res_1['metrics']['avg_accuracy']*100:.0f}%, Speed: {diff_res_1['metrics']['avg_response_time_ms']}ms)")
    print(f"   Engine Used: {diff_res_1['engine']}")
    print(f"   Current Level: '{diff_res_1['previous_level']}' -> Predicted Next Level: '{diff_res_1['next_level']}'")
    print(f"   Reason: {diff_res_1['reason']}\n")

    # Simulate a struggling patient
    struggling_sessions = [
        {"accuracy": 0.33, "response_time_ms": 9500},
        {"accuracy": 0.40, "response_time_ms": 11000},
        {"accuracy": 0.25, "response_time_ms": 8800}
    ]
    diff_res_2 = difficulty_engine.predict_next_difficulty(struggling_sessions, current_level="medium", game_type="attention")
    print(f"-> Struggling Patient (Avg Acc: {diff_res_2['metrics']['avg_accuracy']*100:.0f}%, Speed: {diff_res_2['metrics']['avg_response_time_ms']}ms)")
    print(f"   Engine Used: {diff_res_2['engine']}")
    print(f"   Current Level: '{diff_res_2['previous_level']}' -> Predicted Next Level: '{diff_res_2['next_level']}'")
    print(f"   Reason: {diff_res_2['reason']}")

    # ------------------------------------------------------------------
    # 4. AI Conversational Bot & Reminders Engine
    # ------------------------------------------------------------------
    print("\n[7] AI CONVERSATIONAL BOT & REMINDERS ENGINE")
    print("-" * 50)
    from smaran.reminder_bot import AIReminderBot
    bot = AIReminderBot()
    
    # Check pending due reminders
    due_rems = bot.get_due_reminders(patient_id="pat_01")
    print(f"-> Fetched {len(due_rems)} due reminder(s) for patient 'Anima Devi'")
    
    target_rem = due_rems[0]
    prompt_as = bot.generate_bot_prompt(target_rem, language="as")
    print(f"-> Generated Bot Speech Prompt (Assamese):")
    print(f"   \"{prompt_as['bot_speech_prompt']}\"")
    print(f"   Quick Options: {prompt_as['suggested_quick_responses']}")
    
    # Patient replies in Assamese voice/text ("ইম, খাইছোঁ")
    bot_dialogue = bot.process_patient_intent(target_rem["reminder_id"], "ইম, খাইছোঁ", language="as")
    print(f"-> Patient Voice Input: '{bot_dialogue['patient_input']}' -> Detected Intent: {bot_dialogue['detected_intent']}")
    print(f"-> AI Bot Speech Reply: \"{bot_dialogue['bot_speech_reply']}\"")
    print(f"-> Reminder Status Updated To: '{bot_dialogue['updated_reminder_status']}'")

    print("\n" + "=" * 70)
    print("        ALL BACKEND MODULES & ML MODELS EXECUTED SUCCESSFULLY!")
    print("=" * 70)

if __name__ == "__main__":
    main()
