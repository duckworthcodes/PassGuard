

import re
import string


def detect_patterns(password: str) -> dict:
    findings = []

    if not password:
        return {
            "patterns_detected": [],
            "risk_level": "none",
            "total_patterns": 0
        }

    # Repeated characters: aaaaa, 11111
    if re.search(r"(.)\1{2,}", password):
        findings.append({
            "pattern": "Repeated characters",
            "severity": "medium",
            "description": "Contains three or more consecutive identical characters."
        })

    # Sequential numbers: 1234, 9876
    sequences = [
        "0123456789",
        "9876543210"
    ]

    for sequence in sequences:
        if any(
            sequence[i:i+3] in password
            for i in range(len(sequence) - 2)
        ):
            findings.append({
                "pattern": "Sequential numbers",
                "severity": "medium",
                "description": "Contains an easily predictable number sequence."
            })
            break

    # Alphabetical sequences: abc, xyz
    alphabet = string.ascii_lowercase

    for i in range(len(alphabet) - 2):
        sequence = alphabet[i:i+3]

        if sequence in password.lower():
            findings.append({
                "pattern": "Sequential letters",
                "severity": "medium",
                "description": "Contains consecutive alphabetical characters."
            })
            break

    # Common keyboard sequences
    keyboard_patterns = [
        "qwerty", "asdf", "zxcv",
        "qaz", "wsx", "edc"
    ]

    if any(pattern in password.lower() for pattern in keyboard_patterns):
        findings.append({
            "pattern": "Keyboard sequence",
            "severity": "high",
            "description": "Contains a predictable keyboard pattern."
        })

    # Simple year/date-like patterns
    if re.search(r"(19|20)\d{2}", password):
        findings.append({
            "pattern": "Year-like sequence",
            "severity": "low",
            "description": "Contains a four-digit year-like sequence."
        })

    # Common substitutions
    substitutions = {
        "@": "a",
        "0": "o",
        "1": "i",
        "$": "s",
        "3": "e"
    }

    normalized = password.lower()

    for symbol, replacement in substitutions.items():
        normalized = normalized.replace(symbol, replacement)

    if normalized != password.lower():
        findings.append({
            "pattern": "Character substitutions",
            "severity": "low",
            "description": "Uses common letter-to-symbol substitutions."
        })

    risk_levels = {
        "high": 3,
        "medium": 2,
        "low": 1
    }

    highest_risk = max(
        (risk_levels[item["severity"]] for item in findings),
        default=0
    )

    risk_level = {
        0: "none",
        1: "low",
        2: "medium",
        3: "high"
    }[highest_risk]

    return {
        "patterns_detected": findings,
        "risk_level": risk_level,
        "total_patterns": len(findings)
    }
