

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.security.analyzer import analyze_password


router = APIRouter(prefix="/api", tags=["Password Analysis"])


class PasswordRequest(BaseModel):
    password: str = Field(
        min_length=1,
        max_length=256,
        repr=False
    )


@router.post("/analyze")
def analyze(request: PasswordRequest):

    try:
        result = analyze_password(request.password)
        return result

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Password analysis failed."
        )
