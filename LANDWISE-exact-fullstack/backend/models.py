"""
SQLAlchemy models — one class per table.
Geometry is stored as JSON (not PostGIS) since the demo only needs to
hand it straight to Leaflet, not run spatial queries.
"""
from sqlalchemy import Column, Integer, String, Float, JSON, DateTime, ForeignKey
from sqlalchemy.sql import func
from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False, index=True)
    password_hash = Column(String, nullable=False)
    role = Column(String, nullable=False)  # researcher | policymaker | public


class District(Base):
    __tablename__ = "districts"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    geometry = Column(JSON, nullable=False)  # GeoJSON geometry object
    land_use_pct = Column(Float, default=0.0)
    dispute_score = Column(Float, default=0.0)
    climate_risk = Column(Float, default=0.0)
    agri_to_urban_rate = Column(Float, default=0.0)
    population_density = Column(Float, default=0.0)


class Document(Base):
    __tablename__ = "documents"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    filepath = Column(String, nullable=False)
    uploaded_by = Column(String, nullable=True)
    tags = Column(String, nullable=True)  # comma-separated, keep it simple
    created_at = Column(DateTime(timezone=True), server_default=func.now())


class Simulation(Base):
    __tablename__ = "simulations"

    id = Column(Integer, primary_key=True, index=True)
    input_params = Column(JSON, nullable=False)
    output_result = Column(JSON, nullable=False)
    created_by = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())


class InnovationChallenge(Base):
    __tablename__ = "innovation_challenges"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(String, nullable=False)
    tags = Column(String, nullable=True)
