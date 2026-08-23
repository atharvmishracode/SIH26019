import os
import shutil
from fastapi import APIRouter, UploadFile, File, Form, Depends
from sqlalchemy.orm import Session

from database import get_db
from models import Document
from schemas import DocumentOut
from rag.ingest import ingest_pdf

router = APIRouter(prefix="/upload-doc", tags=["documents"])

UPLOAD_DIR = "./data/documents"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("", response_model=DocumentOut)
def upload_document(
    title: str = Form(...),
    tags: str = Form(""),
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    """Stores the uploaded PDF and immediately triggers embedding.
    Kept simple on purpose — no async job queue, just runs inline,
    which is fine for a handful of demo-sized PDFs."""
    save_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(save_path, "wb") as f:
        shutil.copyfileobj(file.file, f)

    doc = Document(title=title, filepath=save_path, uploaded_by="demo", tags=tags)
    db.add(doc)
    db.commit()
    db.refresh(doc)

    chunks_stored = ingest_pdf(save_path, title)
    status = "embedded" if chunks_stored > 0 else "uploaded_no_text_found"

    return DocumentOut(id=doc.id, title=doc.title, status=status)
