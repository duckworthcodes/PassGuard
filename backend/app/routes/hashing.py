

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.security.hashing import hash_password, verify_password

router = APIRouter(prefix="/api", tags=["Password Hashing Lab"])


class HashRequest(BaseModel):
    password: str = Field(min_length=1, max_length=256, repr=False)


class VerifyRequest(BaseModel):
    password: str = Field(min_length=1, max_length=256, repr=False)
    hashed_password: str = Field(min_length=1, max_length=512, repr=False)


@router.post("/hash")
def create_hash(request: HashRequest):
    try:
        return hash_password(request.password)
    except ValueError as error:
        raise HTTPException(status_code=422, detail=str(error))
    except Exception:
        raise HTTPException(status_code=500, detail="Password hashing failed.")


@router.post("/verify")
def check_hash(request: VerifyRequest):
    return verify_password(
        request.password,
        request.hashed_password
    )
