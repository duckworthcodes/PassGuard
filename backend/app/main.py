

import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.analyze import router as analyze_router
from app.routes.generate import router as generate_router
from app.routes.hashing import router as hashing_router
from app.routes.entropy import router as entropy_router


app = FastAPI(
    title="PassGuard API",
    description="Intelligent Password Strength and Security Analyzer",
    version="1.0.0"
)

allowed_origins = [
    origin.strip()
    for origin in os.getenv(
        "FRONTEND_ORIGINS",
        "http://localhost:5173"
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

app.include_router(analyze_router)
app.include_router(generate_router)
app.include_router(hashing_router)
app.include_router(entropy_router)


@app.get("/")
def root():
    return {
        "application": "PassGuard",
        "version": "1.0.0",
        "status": "running"
    }


@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "application": "PassGuard API"
    }
