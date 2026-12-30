from fastapi import APIRouter, HTTPException
from schemas import AskRequest, AskResponse, SourceOut
from rag.query import ask_question

router = APIRouter(prefix="/ask", tags=["search"])


@router.post("", response_model=AskResponse)
def ask(payload: AskRequest):
    try:
        result = ask_question(payload.question)
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"{type(e).__name__}: {str(e)}",
        )
    return AskResponse(
        answer=result["answer"],
        sources=[SourceOut(**s) for s in result["sources"]],
    )