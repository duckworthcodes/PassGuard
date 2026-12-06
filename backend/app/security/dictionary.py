

from pathlib import Path


DICTIONARY_PATH = (
    Path(__file__).resolve().parents[2]
    / "data"
    / "common_passwords.txt"
)


def load_dictionary() -> set[str]:
    """
    Load common passwords from a local dictionary file.
    """

    if not DICTIONARY_PATH.exists():
        return set()

    with DICTIONARY_PATH.open(
        "r",
        encoding="utf-8"
    ) as file:
        return {
            line.strip().lower()
            for line in file
            if line.strip()
        }


def check_dictionary(password: str) -> dict:
    """
    Check whether a password appears in the local dictionary.
    """

    if not password:
        return {
            "is_common": False,
            "risk": "none",
            "message": "No password supplied."
        }

    common_passwords = load_dictionary()

    is_common = password.lower() in common_passwords

    return {
        "is_common": is_common,
        "risk": "high" if is_common else "low",
        "message": (
            "Password found in the common-password dictionary."
            if is_common
            else "Password not found in the local dictionary."
        )
    }
