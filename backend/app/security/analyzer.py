

from zxcvbn import zxcvbn

from app.security.entropy import calculate_entropy
from app.security.patterns import detect_patterns
from app.security.dictionary import check_dictionary


def analyze_password(password: str) -> dict:
    """
    Unified password security analysis engine.

    Combines:
    - Theoretical entropy
    - Pattern detection
    - Local dictionary checking
    - zxcvbn contextual analysis
    - Explainable project-defined scoring

    The final score is a project heuristic,
    not an official security standard.
    """

    # Validate input
    if not password:
        return {
            "score": 0,
            "strength": "Very Weak",
            "error": "Password cannot be empty."
        }

    # 1. Entropy analysis
    entropy = calculate_entropy(password)

    # 2. Pattern detection
    patterns = detect_patterns(password)

    # 3. Dictionary checking
    dictionary = check_dictionary(password)

    # 4. Context-aware password analysis
    zxcvbn_result = zxcvbn(password)

    # 5. Calculate individual scoring components

    # Length score: maximum 25
    length_score = min(len(password) / 16, 1) * 25

    # Character diversity: maximum 10
    diversity_score = min(
        entropy["character_pool"] / 94,
        1
    ) * 10

    # Pattern resistance: maximum 20
    pattern_score = max(
        0,
        20 - patterns["total_patterns"] * 5
    )

    # Dictionary resistance: maximum 25
    dictionary_score = (
        0 if dictionary["is_common"] else 25
    )

    # Contextual resistance: maximum 20
    contextual_score = (
        zxcvbn_result["score"] / 4
    ) * 20

    # 6. Calculate raw heuristic score
    raw_score = round(
        length_score
        + diversity_score
        + pattern_score
        + dictionary_score
        + contextual_score
    )

    # 7. Apply contextual security ceiling
    # A high character-diversity score should not
    # override a weak contextual password assessment.

    score_caps = {
        0: 20,
        1: 40,
        2: 60,
        3: 80,
        4: 100
    }

    contextual_cap = score_caps[zxcvbn_result["score"]]

    final_score = min(
        100,
        max(0, raw_score),
        contextual_cap
    )

    # 8. Determine password strength
    if final_score <= 20:
        strength = "Very Weak"
    elif final_score <= 40:
        strength = "Weak"
    elif final_score <= 60:
        strength = "Moderate"
    elif final_score <= 80:
        strength = "Strong"
    else:
        strength = "Very Strong"

    # 9. Return complete analysis report
    return {
        "score": final_score,
        "raw_score": raw_score,
        "contextual_score_cap": contextual_cap,
        "strength": strength,

        "entropy": entropy,

        "patterns": patterns,

        "dictionary": dictionary,

        "zxcvbn": {
            "score": zxcvbn_result["score"],
            "feedback": zxcvbn_result["feedback"],
            "guesses": str(zxcvbn_result["guesses"])
        },

        "score_breakdown": {
            "length": round(length_score, 2),
            "diversity": round(diversity_score, 2),
            "patterns": round(pattern_score, 2),
            "dictionary": round(dictionary_score, 2),
            "contextual": round(contextual_score, 2)
        }
    }
