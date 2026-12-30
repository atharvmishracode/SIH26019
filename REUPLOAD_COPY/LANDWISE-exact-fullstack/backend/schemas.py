"""
Pydantic schemas — define the exact JSON shape of every request/response.
Share this file's shapes with your frontend dev on Day 1 so nobody blocks.
"""
from pydantic import BaseModel
from typing import Optional, List, Dict, Any


# ---------- Auth ----------
class LoginRequest(BaseModel):
    email: str
    password: str


class LoginResponse(BaseModel):
    token: str
    role: str
    name: str


class MeResponse(BaseModel):
    email: str
    role: str
    name: str


# ---------- Districts ----------
class DistrictOut(BaseModel):
    id: int
    name: str
    geometry: Dict[str, Any]
    land_use_pct: float
    dispute_score: float
    climate_risk: float
    agri_to_urban_rate: float
    population_density: float

    class Config:
        from_attributes = True


# ---------- RAG / Search ----------
class AskRequest(BaseModel):
    question: str


class SourceOut(BaseModel):
    doc: str
    page: Optional[int] = None


class AskResponse(BaseModel):
    answer: str
    sources: List[SourceOut]


# ---------- Simulation ----------
class SimulateRequest(BaseModel):
    district_id: int
    urban_conversion_pct: float
    digitization_level: float  # 0.0 - 1.0


class SimulateResult(BaseModel):
    dispute_risk: float


class SimulateResponse(BaseModel):
    before: SimulateResult
    after: SimulateResult
    formula_used: str


# ---------- Documents ----------
class DocumentOut(BaseModel):
    id: int
    title: str
    status: str


# ---------- Innovation Portal ----------
class ChallengeOut(BaseModel):
    id: int
    title: str
    description: str
    tags: Optional[str] = None

    class Config:
        from_attributes = True
