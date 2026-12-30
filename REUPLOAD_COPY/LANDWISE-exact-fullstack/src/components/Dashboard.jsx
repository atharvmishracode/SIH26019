import React, { useState, useEffect } from "react";
import { METRICS, colorForValue } from "./data";
import { fetchDistricts } from "../api";

function ProvenanceTag({ real }) {
  return (
    <span className={`tag ${real ? "tag-real" : "tag-mock"}`}>
      {real ? "Real data" : "Illustrative"}
    </span>
  );
}

export default function Dashboard({ role }) {
  const [districts, setDistricts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [metric, setMetric] = useState("dispute_score");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchDistricts()
      .then((data) => {
        setDistricts(data);
        setSelected(data[0] || null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const m = METRICS[metric];

  if (loading) {
    return <div style={{ padding: "32px 40px", fontFamily: "var(--font-sans)", color: "var(--slate)" }}>Loading districts…</div>;
  }

  if (error) {
    return (
      <div style={{ padding: "32px 40px", fontFamily: "var(--font-sans)", color: "#B23B3B" }}>
        Couldn't load districts: {error}. Make sure the backend server is running on port 8000.
      </div>
    );
  }

  return (
    <div style={{ padding: "32px 40px", display: "flex", gap: 24 }}>
      <div style={{ flex: 1.4, display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 22, margin: 0 }}>District Overview</h2>
          <select
            value={metric}
            onChange={(e) => setMetric(e.target.value)}
            style={{ fontFamily: "var(--font-sans)", fontSize: 13, padding: "8px 12px", borderRadius: 8, border: "1px solid var(--line)", background: "#fff", cursor: "pointer" }}
          >
            {Object.entries(METRICS).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </div>

        <p style={{ fontFamily: "var(--font-sans)", fontSize: 12.5, color: "var(--slate)", margin: 0 }}>
          Box grid — colour reflects {m.label.toLowerCase()}. Click a district for details.
        </p>

        <div className="district-grid">
          {districts.map((d) => (
            <button
              key={d.id}
              className={`district-box ${selected?.id === d.id ? "selected" : ""}`}
              style={{ background: colorForValue(d[metric], m.max) }}
              onClick={() => setSelected(d)}
            >
              {d.name}
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, opacity: 0.9 }}>{d[metric]}{m.unit}</span>
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center", fontFamily: "var(--font-sans)", fontSize: 11.5, color: "var(--slate)" }}>
          <span>Low</span>
          <div style={{ flex: 1, height: 8, borderRadius: 4, background: "linear-gradient(90deg, var(--green), var(--amber))" }} />
          <span>High</span>
        </div>
      </div>

      {selected && (
        <div className="card" style={{ flex: 1, height: "fit-content" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 19, margin: 0 }}>{selected.name}</h3>
            <ProvenanceTag real={true} />
          </div>

          <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 14 }}>
            {Object.entries(METRICS).map(([k, v]) => (
              <div key={k}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-sans)", fontSize: 12.5, color: "var(--slate)" }}>
                  <span>{v.label}</span>
                  <span style={{ fontFamily: "var(--font-mono)", color: "var(--ink)", fontWeight: 600 }}>{selected[k]}{v.unit}</span>
                </div>
                <div style={{ height: 6, borderRadius: 3, background: "#EEF1EC", marginTop: 4 }}>
                  <div style={{ height: "100%", borderRadius: 3, width: `${Math.min(100, (selected[k] / v.max) * 100)}%`, background: "var(--green)" }} />
                </div>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-sans)", fontSize: 12.5, color: "var(--slate)" }}>
              <span>Population Density</span>
              <span style={{ fontFamily: "var(--font-mono)", color: "var(--ink)", fontWeight: 600 }}>{selected.population_density}/km²</span>
            </div>
          </div>

          {role === "public" && (
            <p style={{ marginTop: 20, fontFamily: "var(--font-sans)", fontSize: 11.5, color: "#8A9488", fontStyle: "italic" }}>
              Public view shows summary stats only. Log in as Researcher for full analytics.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
