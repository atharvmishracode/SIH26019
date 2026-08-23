from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import District, Simulation
from schemas import SimulateRequest, SimulateResponse, SimulateResult

router = APIRouter(prefix="/simulate", tags=["simulation"])

FORMULA_DESC = "new_dispute_risk = base_dispute_score + (urban_conversion_pct/100 * 0.4) - (digitization_level * 0.3)"


def calculate_dispute_risk(base_score: float, urban_conversion_pct: float, digitization_level: float) -> float:
    """
    Simple illustrative formula-based model — intentionally not ML.
    Clearly label this as illustrative in the pitch; judges respect the
    honesty more than a fake black-box model would earn you.
    """
    risk = base_score + (urban_conversion_pct / 100 * 0.4) - (digitization_level * 0.3)
    # clamp to a sane 0-1 range so the chart never shows nonsense
    return max(0.0, min(1.0, round(risk, 3)))


@router.post("", response_model=SimulateResponse)
def run_simulation(payload: SimulateRequest, db: Session = Depends(get_db)):
    district = db.query(District).filter(District.id == payload.district_id).first()
    if not district:
        raise HTTPException(status_code=404, detail="District not found")

    before_risk = district.dispute_score
    after_risk = calculate_dispute_risk(
        base_score=district.dispute_score,
        urban_conversion_pct=payload.urban_conversion_pct,
        digitization_level=payload.digitization_level,
    )

    # log the run — nice touch for the "evidence-based" pitch narrative
    record = Simulation(
        input_params=payload.model_dump(),
        output_result={"before": before_risk, "after": after_risk},
        created_by="demo",
    )
    db.add(record)
    db.commit()

    return SimulateResponse(
        before=SimulateResult(dispute_risk=before_risk),
        after=SimulateResult(dispute_risk=after_risk),
        formula_used=FORMULA_DESC,
    )
