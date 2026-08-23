import React, { useState } from "react";
import { Search as SearchIcon, FileText } from "lucide-react";
import { askQuestion } from "../api";

const SUGGESTED_QUESTIONS = [
  "What are the main challenges in ULPIN rollout?",
  "How does land fragmentation affect dispute rates?",
  "What role does GIS mapping play in reducing land conflicts?",
];

export default function Search() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function ask(q) {
    setQuery(q);
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const data = await askQuestion(q); // { answer, sources }
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: "32px 40px", maxWidth: 720, display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 22, margin: "0 0 6px" }}>Research &amp; Document Search</h2>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 12.5, color: "var(--slate)", margin: 0 }}>
          Ask a question. The answer is retrieved from uploaded land-governance documents, with sources.
        </p>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && query && ask(query)}
          placeholder="e.g. What are the main challenges in ULPIN rollout?"
          style={{ flex: 1, padding: "12px 14px", borderRadius: 8, border: "1px solid var(--line)", fontFamily: "var(--font-sans)", fontSize: 13.5, outline: "none" }}
        />
        <button className="btn btn-solid" onClick={() => query && ask(query)}>
          <SearchIcon size={15} /> Ask
        </button>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {SUGGESTED_QUESTIONS.map((q) => (
          <button
            key={q}
            onClick={() => ask(q)}
            style={{ fontFamily: "var(--font-sans)", fontSize: 11.5, padding: "6px 10px", borderRadius: 20, border: "1px solid var(--line)", background: "#fff", color: "var(--slate)", cursor: "pointer" }}
          >
            {q}
          </button>
        ))}
      </div>

      {loading && <div style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "#8A9488" }}>Retrieving relevant passages…</div>}

      {error && !loading && (
        <div style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "#B23B3B" }}>
          Search failed: {error}. Make sure the backend server is running.
        </div>
      )}

      {result && !loading && (
        <div className="card">
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 14.5, lineHeight: 1.6, margin: 0 }}>{result.answer}</p>
          {result.sources?.length > 0 && (
            <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 6 }}>
              {result.sources.map((s, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--green)" }}>
                  <FileText size={13} /> {typeof s === "string" ? s : JSON.stringify(s)}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
