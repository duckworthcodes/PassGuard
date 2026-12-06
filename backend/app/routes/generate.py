

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.security.generator import generate_password


router = APIRouter(prefix="/api", tags=["Password Generator"])


class GeneratorRequest(BaseModel):
    length: int = Field(default=16, ge=8, le=128)

    use_uppercase: bool = True
    use_lowercase: bool = True
    use_numbers: bool = True
    use_symbols: bool = True


@router.post("/generate")
def generate(request: GeneratorRequest):

    try:
        result = generate_password(
            length=request.length,
            use_uppercase=request.use_uppercase,
            use_lowercase=request.use_lowercase,
            use_numbers=request.use_numbers,
            use_symbols=request.use_symbols
        )

        return result

    except ValueError as error:
        raise HTTPException(
            status_code=422,
            detail=str(error)
        )
