import os
import re
from dotenv import load_dotenv
from groq import Groq
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from rag.ingest import _load_store

load_dotenv()
GROQ_MODEL = "openai/gpt-oss-20b"

SYSTEM_PROMPT = (
    "You are a research assistant for a land governance policy platform. "
    "Answer ONLY using the provided context chunks. If the context does not "
    "contain the answer, say so plainly instead of guessing. "
    "Keep answers concise (3-5 sentences) and cite which document each claim comes from."
)

def _extract_keywords(question: str):
    words = re.findall(r"[A-Z][a-zA-Z]{2,}", question)
    return set(w for w in words if w.lower() not in {"what", "which", "how", "who"})

def retrieve_chunks(question: str, top_k: int = 15):
    chunks, metadatas = _load_store()
    if not chunks:
        return []
    vectorizer = TfidfVectorizer(stop_words="english")
    matrix = vectorizer.fit_transform(chunks + [question])
    scores = cosine_similarity(matrix[-1], matrix[:-1])[0].copy()

    keywords = _extract_keywords(question)
    q_words = set(re.findall(r"[a-zA-Z]{4,}", question.lower()))

    for i, chunk in enumerate(chunks):
        chunk_lower = chunk.lower()

        # Flat bonus if the chunk mentions ANY of the question's proper
        # nouns -- capped at 1 hit so a chunk that happens to list several
        # states together doesn't unfairly outrank a real data row that
        # only mentions one state (its own).
        chunk_nospace = re.sub(r"\s+", "", chunk_lower)
        kw_hits = any(kw.lower() in chunk_lower or kw.lower() in chunk_nospace for kw in keywords)
        if kw_hits:
            scores[i] += 0.5

        # Strong boost if chunk's source doc matches the question's topic
        # -- this should dominate, since an on-topic document's row is
        # almost always what's actually being asked for.
        doc_title = metadatas[i]["doc"].lower()
        title_words = set(re.findall(r"[a-zA-Z]{4,}", doc_title))
        if title_words & q_words:
            scores[i] += 1.0

        # Penalize chunks with no digits -- almost always extraction
        # artifacts (mislabeled header rows), not real data.
        if not any(ch.isdigit() for ch in chunk):
            scores[i] -= 0.5

    ranked = scores.argsort()[::-1][:top_k]
    return [(chunks[i], metadatas[i]) for i in ranked if scores[i] > 0]

def ask_question(question: str) -> dict:
    chunks = retrieve_chunks(question, top_k=30)
    if not chunks:
        return {"answer": "I couldn't find relevant information in the document repository for this question.", "sources": []}

    context_block = "\n\n".join(f"[Source: {m['doc']}, page {m['page']}]\n{d}" for d, m in chunks)
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        return {
            "answer": "The document search is ready, but GROQ_API_KEY is missing in backend/.env.",
            "sources": [],
        }

    try:
        client = Groq(api_key=api_key)
        response = client.chat.completions.create(
            model=GROQ_MODEL,
            max_tokens=2000,
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": f"Context:\n{context_block}\n\nQuestion: {question}"},
            ],
        )
        answer_text = response.choices[0].message.content
        if not answer_text:
            answer_text = "The model returned an empty response. Please try rephrasing your question."
    except Exception as e:
        return {"answer": f"Error generating answer: {str(e)}", "sources": []}
    sources, seen, unique = [{"doc": m["doc"], "page": m["page"]} for _, m in chunks], set(), []
    for s in sources:
        k = (s["doc"], s["page"])
        if k not in seen:
            seen.add(k); unique.append(s)
    return {"answer": answer_text, "sources": unique}
