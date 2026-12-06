

import math
import string


def get_character_pool(password: str) -> int:
    """
    Estimate the character pool based on character categories used.
    """

    pool = 0

    if any(c in string.ascii_lowercase for c in password):
        pool += 26

    if any(c in string.ascii_uppercase for c in password):
        pool += 26

    if any(c in string.digits for c in password):
        pool += 10

    if any(c in string.punctuation for c in password):
        pool += len(string.punctuation)

    if any(not c.isascii() for c in password):
        pool += 100

    return pool


def calculate_entropy(password: str) -> dict:
    """
    Calculate theoretical entropy using:
    Entropy = Length × log2(Character Pool)
    """

    if not password:
        return {
            "length": 0,
            "character_pool": 0,
            "entropy_bits": 0,
            "search_space": 0
        }

    pool = get_character_pool(password)
    length = len(password)

    entropy = length * math.log2(pool) if pool > 0 else 0
    search_space = pool ** length if pool > 0 else 0

    return {
        "length": length,
        "character_pool": pool,
        "entropy_bits": round(entropy, 2),
        "search_space": str(search_space)
    }
