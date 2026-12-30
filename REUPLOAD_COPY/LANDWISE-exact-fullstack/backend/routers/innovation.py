from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from models import InnovationChallenge
from schemas import ChallengeOut

router = APIRouter(prefix="/innovation-portal", tags=["innovation"])


@router.get("", response_model=List[ChallengeOut])
def get_challenges(db: Session = Depends(get_db)):
    """Static/pre-seeded list — doesn't need to be dynamic for the demo."""
    return db.query(InnovationChallenge).all()
