

from argon2 import PasswordHasher
from argon2.exceptions import (
    VerifyMismatchError,
    VerificationError,
    InvalidHashError
)


# Argon2id configuration
password_hasher = PasswordHasher(
    time_cost=3,
    memory_cost=65536,
    parallelism=4,
    hash_len=32,
    salt_len=16
)


def hash_password(password: str) -> dict:
    """
    Hash a password using Argon2id.

    A unique cryptographically secure salt is
    generated automatically for every hash.
    """

    if not password:
        raise ValueError("Password cannot be empty.")

    hashed_password = password_hasher.hash(password)

    return {
        "algorithm": "Argon2id",
        "hash": hashed_password,
        "parameters": {
            "time_cost": 3,
            "memory_cost_kib": 65536,
            "parallelism": 4,
            "hash_length": 32,
            "salt_length": 16
        }
    }


def verify_password(password: str, hashed_password: str) -> dict:
    """
    Verify a password against an existing Argon2id hash.
    """

    if not password or not hashed_password:
        return {
            "verified": False,
            "message": "Password and hash are required."
        }

    try:
        password_hasher.verify(hashed_password, password)

        return {
            "verified": True,
            "message": "Password verification successful."
        }

    except VerifyMismatchError:
        return {
            "verified": False,
            "message": "Password does not match the stored hash."
        }

    except (VerificationError, InvalidHashError):
        return {
            "verified": False,
            "message": "Invalid or unverifiable password hash."
        }
