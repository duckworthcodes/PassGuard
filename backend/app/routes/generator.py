

import secrets
import string


def generate_password(
    length: int = 16,
    use_uppercase: bool = True,
    use_lowercase: bool = True,
    use_numbers: bool = True,
    use_symbols: bool = True
) -> dict:
    """
    Generate a cryptographically secure password.

    Guarantees at least one character from every
    enabled character category.
    """

    if not 8 <= length <= 128:
        raise ValueError("Password length must be between 8 and 128.")

    character_sets = []

    if use_lowercase:
        character_sets.append(string.ascii_lowercase)

    if use_uppercase:
        character_sets.append(string.ascii_uppercase)

    if use_numbers:
        character_sets.append(string.digits)

    if use_symbols:
        character_sets.append("!@#$%^&*()-_=+[]{};:,.?")

    if not character_sets:
        raise ValueError("Select at least one character category.")

    if len(character_sets) > length:
        raise ValueError("Password length is too short for selected categories.")

    # Select at least one character from every enabled category.
    password_characters = [
        secrets.choice(characters)
        for characters in character_sets
    ]

    # Combine all enabled character pools.
    combined_pool = "".join(character_sets)

    # Fill the remaining password length.
    for _ in range(length - len(password_characters)):
        password_characters.append(
            secrets.choice(combined_pool)
        )

    # Securely shuffle the resulting characters.
    secrets.SystemRandom().shuffle(password_characters)

    password = "".join(password_characters)

    return {
        "password": password,
        "length": len(password),
        "character_options": {
            "uppercase": use_uppercase,
            "lowercase": use_lowercase,
            "numbers": use_numbers,
            "symbols": use_symbols
        }
    }
