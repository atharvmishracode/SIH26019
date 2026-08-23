import React, { useState, useEffect } from "react";
import { Lightbulb } from "lucide-react";
import { fetchChallenges } from "../api";

export default function Portal() {
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchChallenges()
      .then(setChallenges)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: "32px 40px", maxWidth: 720, display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 22, margin: "0 0 6px" }}>Innovation Portal</h2>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 12.5, color: "var(--slate)", margin: 0 }}>
          Open research challenges in land governance — a living, contributor-driven list.
        </p>
      </div>

      {loading && <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "var(--slate)" }}>Loading challenges…</p>}
      {error && <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "#B23B3B" }}>Couldn't load challenges: {error}</p>}

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {challenges.map((c, i) => (
          <div key={c.id ?? i} className="card" style={{ padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Lightbulb size={16} color="#C97A2B" />
              <span style={{ fontFamily: "var(--font-sans)", fontSize: 13.5 }}>{c.title}</span>
            </div>
            {c.tags && (
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--slate)", border: "1px solid var(--line)", borderRadius: 20, padding: "3px 9px" }}>
                {c.tags}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
