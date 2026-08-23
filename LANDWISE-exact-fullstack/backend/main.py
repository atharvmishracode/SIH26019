"""
FastAPI entrypoint. Run locally with:
    uvicorn main:app --reload --port 8000
Then open http://localhost:8000/docs for interactive Swagger testing.
"""
import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from database import Base, engine
from routers import auth_routes, districts, simulate, documents, innovation, search

# Creates tables if they don't exist yet (fine for a hackathon; use
# Alembic migrations instead if this were a real production project)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Land Governance Platform API", version="0.1.0")

load_dotenv()

allowed_origins = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173",
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_routes.router)
app.include_router(districts.router)
app.include_router(search.router)
app.include_router(simulate.router)
app.include_router(documents.router)
app.include_router(innovation.router)


@app.get("/health", tags=["health"])
def health_check():
    """Hit this after deploying to confirm the server is actually up."""
    return {"status": "ok"}


@app.get("/", tags=["health"])
def root():
    return {"message": "Land Governance Platform API is running. See /docs for API explorer."}
