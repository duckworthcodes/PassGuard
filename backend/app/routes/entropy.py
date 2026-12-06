
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.security.entropy import calculate_entropy

router = APIRouter(
    prefix="/api",
    tags=["Entropy & Guessing"]
)


class EntropyRequest(BaseModel):
    password: str = Field(
        min_length=1,
        max_length=256,
        repr=False
    )


@router.post("/entropy")
def calculate_password_entropy(request: EntropyRequest):
    try:
        result = calculate_entropy(request.password)

        return {
            **result,
            "assumption": (
                "Assumes uniformly random and independent "
                "character selection."
            )
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Entropy calculation failed."
        )

