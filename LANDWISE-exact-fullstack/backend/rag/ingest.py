"""
Ingestion pipeline: PDF -> text chunks -> TF-IDF vectors -> saved to disk.

Extracts structured tables (not flat text) so each state's row becomes one
clean, self-contained chunk. Multi-page tables in these reports only print
the header row on the FIRST table encountered -- continuation pages have
no repeated header, so we capture the header once per document and treat
every row after that as real data (no fragile "is this a duplicate header"
detection, which kept misfiring on numeric-heavy tables).

Run standalone once to seed the corpus: `python -m rag.ingest`
Also called by /upload-doc to re-embed after a new file is added.
"""
import os
import pickle
import pdfplumber
from sklearn.feature_extraction.text import TfidfVectorizer

STORE_PATH = os.getenv("VECTOR_STORE_PATH", "./vector_store.pkl")
CHUNK_SIZE_WORDS = 200  # only used for the flat-text fallback path
CHUNK_OVERLAP_WORDS = 50


def chunk_text(text: str, chunk_size=CHUNK_SIZE_WORDS, overlap=CHUNK_OVERLAP_WORDS):
    words = text.split()
    chunks = []
    start = 0
    while start < len(words):
        end = start + chunk_size
        chunks.append(" ".join(words[start:end]))
        start = end - overlap
    return chunks


def _load_store():
    """Returns (chunks: list[str], metadatas: list[dict]). Empty if none saved yet."""
    if os.path.exists(STORE_PATH):
        with open(STORE_PATH, "rb") as f:
            data = pickle.load(f)
            return data["chunks"], data["metadatas"]
    return [], []


def _save_store(chunks, metadatas):
    with open(STORE_PATH, "wb") as f:
        pickle.dump({"chunks": chunks, "metadatas": metadatas}, f)


def _row_to_sentence(headers, row):
    """
    Turns one table row + its column headers into a readable sentence like:
    'State: BIHAR. Total Districts: 38. Total Tehsils: 534. ... (Yes/No): YES.'
    """
    parts = []
    for h, v in zip(headers, row):
        h = (h or "").replace("\n", " ").strip()
        v = (v or "").replace("\n", " ").strip()
        if h and v:
            parts.append(f"{h}: {v}")
    return ". ".join(parts) + "."


def ingest_pdf(filepath: str, doc_title: str) -> int:
    """Extracts tables page by page, chunks appropriately, appends to the
    vector store. Returns number of chunks added."""
    chunks, metadatas = _load_store()
    added = 0
    doc_headers = None

    with pdfplumber.open(filepath) as pdf:
        for page_num, page in enumerate(pdf.pages, start=1):
            tables = page.extract_tables()
            page_had_table = False

            for table in tables:
                if not table:
                    continue

                if doc_headers is None:
                    doc_headers = table[0]
                    data_rows = table[1:]
                else:
                    data_rows = table  # continuation table -> everything is data

                for row in data_rows:
                    if not any(cell and str(cell).strip() for cell in row):
                        continue
                    sentence = _row_to_sentence(doc_headers, row)
                    if len(sentence) > 15:
                        chunks.append(sentence)
                        metadatas.append({"doc": doc_title, "page": page_num})
                        added += 1
                        page_had_table = True

            if not page_had_table:
                text = page.extract_text() or ""
                if text.strip():
                    for chunk in chunk_text(text):
                        chunks.append(chunk)
                        metadatas.append({"doc": doc_title, "page": page_num})
                        added += 1

    _save_store(chunks, metadatas)
    return added


def ingest_folder(folder_path: str):
    """Convenience: ingest every PDF in a folder — used for the initial seed corpus."""
    total = 0
    for fname in os.listdir(folder_path):
        if fname.lower().endswith(".pdf"):
            full_path = os.path.join(folder_path, fname)
            title = os.path.splitext(fname)[0]
            n = ingest_pdf(full_path, title)
            print(f"Ingested {fname}: {n} chunks")
            total += n
    print(f"Done. Total chunks stored: {total}")


if __name__ == "__main__":
    ingest_folder("./data/documents")