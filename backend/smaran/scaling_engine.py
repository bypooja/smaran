"""
Diopter-Adaptive Text, UI & Contrast Scaling Engine
Tailored for elderly dementia patients with age-related visual decline.
"""

from typing import Dict, Any, Optional

SEVERITY_MAP = {
    "none": 0,
    "mild": 1,
    "moderate": 2,
    "strong": 3
}

def diopter_to_severity_level(diopter: float) -> int:
    """
    Maps optical diopter power (|D|) to a vision severity index (0 to 3).
    - < 1.0 D  -> 0 (None)
    - 1.0 - 2.4 D -> 1 (Mild)
    - 2.5 - 4.4 D -> 2 (Moderate)
    - >= 4.5 D    -> 3 (Strong)
    """
    abs_d = abs(diopter)
    if abs_d < 1.0:
        return 0
    elif abs_d < 2.5:
        return 1
    elif abs_d < 4.5:
        return 2
    else:
        return 3

def compute_ui_scaling(
    severity: Optional[str] = "none",
    diopter: Optional[float] = None,
    base_font_size: int = 16
) -> Dict[str, Any]:
    """
    Computes UI scaling parameters, text sizes, touch targets, and contrast theme configuration.
    
    Args:
        severity: "none", "mild", "moderate", or "strong"
        diopter: Glasses power in diopters (e.g., -2.5, +1.75). If provided, overrides severity string.
        base_font_size: Base body font size in pixels (default 16).
        
    Returns:
        Dict containing font sizes, icon scale, touch target size, contrast boost, and color design tokens.
    """
    if diopter is not None:
        level = diopter_to_severity_level(diopter)
    else:
        level = SEVERITY_MAP.get(severity.lower() if severity else "none", 0)

    # Formula scaling calculations
    font_size_body = base_font_size + (level * 4)          # 16px -> 20px -> 24px -> 28px
    font_size_header = (base_font_size + 8) + (level * 6)  # 24px -> 30px -> 36px -> 42px
    font_size_button = base_font_size + 2 + (level * 4)    # 18px -> 22px -> 26px -> 30px
    
    icon_scale = round(1.0 + (0.15 * level), 2)            # 1.0 -> 1.15 -> 1.30 -> 1.45
    touch_target_px = 44 + (8 * level)                     # 44px -> 52px -> 60px -> 68px
    
    # Contrast boost requirement
    contrast_boost = level >= 2 or (diopter is not None and abs(diopter) >= 3.0)
    
    # Dementia-friendly visual contrast tokens
    if contrast_boost:
        theme = {
            "mode": "high_contrast",
            "background_color": "#FFFFFF",
            "card_background": "#F0F4F8",
            "text_color_primary": "#000000",
            "text_color_secondary": "#1A1A1A",
            "border_color": "#000000",
            "button_bg": "#004085",
            "button_text": "#FFFFFF",
            "accent_highlight": "#FFD700"  # High visibility gold/yellow
        }
    else:
        theme = {
            "mode": "standard",
            "background_color": "#F8F9FA",
            "card_background": "#FFFFFF",
            "text_color_primary": "#212529",
            "text_color_secondary": "#495057",
            "border_color": "#CED4DA",
            "button_bg": "#0D6EFD",
            "button_text": "#FFFFFF",
            "accent_highlight": "#0D6EFD"
        }

    return {
        "severity_level": level,
        "input_diopter": diopter,
        "typography": {
            "font_size_body_px": font_size_body,
            "font_size_header_px": font_size_header,
            "font_size_button_px": font_size_button,
            "line_height": 1.6 if level >= 2 else 1.4,
            "letter_spacing_em": 0.03 if level >= 2 else 0.0
        },
        "accessibility": {
            "icon_scale_factor": icon_scale,
            "min_touch_target_px": touch_target_px,
            "contrast_boost_enabled": contrast_boost
        },
        "theme_tokens": theme
    }
