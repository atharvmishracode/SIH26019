import React, { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { fetchDistricts, runSimulation } from "../api";

export default function Simulation() {
  const [districts, setDistricts] = useState([]);
  const [districtId, setDistrictId] = useState(null);
  const [urbanConv, setUrbanConv] = useState(20);
  const [digitization, setDigitization] = useState(40);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDistricts()
      .then((data) => {
        setDistricts(data);
        if (data.length) setDistrictId(data[0].id);
      })
      .catch((err) => setError(err.message));
  }, []);

  async function handleRun() {
    if (districtId == null) return;
    setLoading(true);
    setError("");
    try {
      const data = await runSimulation(districtId, urbanConv, digitization / 100);
      setResult(data); // { before: {dispute_risk}, after: {dispute_risk}, formula_used }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const chartData = result
    ? [
        { name: "Current", risk: result.before.dispute_risk },
        { name: "Projected", risk: result.after.dispute_risk },
      ]
    : [];

  return (
    <div style={{ padding: "32px 40px", maxWidth: 760, display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 22, margin: "0 0 6px" }}>Policy Simulation</h2>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 12.5, color: "var(--slate)", margin: 0 }}>
          Simplified illustrative model demonstrating decision-support capability — not a validated forecast.
        </p>
      </div>

      <div className="card" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div>
          <label style={{ fontFamily: "var(--font-sans)", fontSize: 13, display: "block", marginBottom: 8 }}>District</label>
          <select
            value={districtId ?? ""}
            onChange={(e) => setDistrictId(Number(e.target.value))}
            style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid var(--line)", fontFamily: "var(--font-sans)", fontSize: 13.5 }}
          >
            {districts.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </div>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-sans)", fontSize: 13, marginBottom: 8 }}>
            <span>Agri → Urban conversion</span>
            <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600 }}>{urbanConv}%</span>
          </div>
          <input type="range" min={0} max={100} value={urbanConv} onChange={(e) => setUrbanConv(+e.target.value)} style={{ width: "100%", accentColor: "#1F6D45" }} />
        </div>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-sans)", fontSize: 13, marginBottom: 8 }}>
            <span>Digitization level</span>
            <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600 }}>{digitization}%</span>
          </div>
          <input type="range" min={0} max={100} value={digitization} onChange={(e) => setDigitization(+e.target.value)} style={{ width: "100%", accentColor: "#1F6D45" }} />
        </div>

        <button className="btn btn-solid" style={{ justifyContent: "center", padding: "11px 0" }} onClick={handleRun} disabled={loading}>
          {loading ? "Running…" : "Run Simulation"}
        </button>

        {error && <p style={{ color: "#B23B3B", fontFamily: "var(--font-sans)", fontSize: 12.5, margin: 0 }}>{error}</p>}

        {result && (
          <>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFEDE6" />
                <XAxis dataKey="name" tick={{ fontFamily: "Inter, sans-serif", fontSize: 12, fill: "#5C6B62" }} />
                <YAxis tick={{ fontFamily: "Inter, sans-serif", fontSize: 12, fill: "#5C6B62" }} />
                <Tooltip />
                <Bar dataKey="risk" fill="#1F6D45" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 11.5, color: "#8A9488", fontStyle: "italic", margin: 0 }}>
              Formula used: {result.formula_used}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
