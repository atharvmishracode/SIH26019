import React, { useRef, useState } from "react";
import { FileText, Upload } from "lucide-react";
import { uploadDocument } from "../api";

const DOCS = [
  { name: "NITI_Aayog_Land_Records_Review.pdf", tag: "Policy", by: "Researcher A", real: true },
  { name: "DILRMP_Status_Report_2024.pdf", tag: "Report", by: "Researcher B", real: true },
  { name: "district_dispute_notes_MOCK.pdf", tag: "Notes", by: "Data team", real: false },
];

function ProvenanceTag({ real }) {
  return (
    <span className={`tag ${real ? "tag-real" : "tag-mock"}`}>
      {real ? "Real data" : "Illustrative"}
    </span>
  );
}

export default function Repository({ role, token }) {
  const fileInputRef = useRef(null);
  const [message, setMessage] = useState("");

  async function handleUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const result = await uploadDocument(file, token, file.name.replace(/\.pdf$/i, ""));
      setMessage(`${result.title}: ${result.status}`);
    } catch (error) {
      setMessage(error.message);
    }
    event.target.value = "";
  }

  return (
    <div style={{ padding: "32px 40px", maxWidth: 720, display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 22, margin: "0 0 6px" }}>Document Repository</h2>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 12.5, color: "var(--slate)", margin: 0 }}>
            Seed corpus powering the AI search. {role !== "researcher" && "Upload is limited to the Researcher role."}
          </p>
        </div>
        {role === "researcher" && (
          <button className="btn btn-outline" onClick={() => fileInputRef.current?.click()}>
            <Upload size={14} /> Upload
          </button>
        )}
      </div>

      <input ref={fileInputRef} hidden type="file" accept="application/pdf" onChange={handleUpload} />
      {message && <div style={{ fontFamily: "var(--font-sans)", fontSize: 12.5, color: "var(--slate)" }}>{message}</div>}

      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        {DOCS.map((d, i) => (
          <div
            key={d.name}
            style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "14px 18px", borderBottom: i < DOCS.length - 1 ? "1px solid var(--line)" : "none",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <FileText size={16} color="#1F6D45" />
              <div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: 13.5, fontWeight: 500 }}>{d.name}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: 11.5, color: "#8A9488" }}>{d.tag} · uploaded by {d.by}</div>
              </div>
            </div>
            <ProvenanceTag real={d.real} />
          </div>
        ))}
      </div>
    </div>
  );
}
