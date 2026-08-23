from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from models import District
from schemas import DistrictOut

router = APIRouter(prefix="/districts", tags=["districts"])


@router.get("", response_model=List[DistrictOut])
def get_all_districts(db: Session = Depends(get_db)):
    """Returns every district with stats + geometry, for the map view."""
    return db.query(District).all()


@router.get("/{district_id}", response_model=DistrictOut)
def get_district(district_id: int, db: Session = Depends(get_db)):
    """Single district detail, for the click-to-view side panel."""
    district = db.query(District).filter(District.id == district_id).first()
    if not district:
        raise HTTPException(status_code=404, detail="District not found")
    return district
