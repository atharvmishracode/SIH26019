import React, { useState, useEffect } from "react";
import { BarChart3, Search, FileText, Users, Landmark } from "lucide-react";
import heroBg from "../assets/herobackground.jpeg";
import { METRICS, colorForValue } from "./data";
import { fetchDistricts } from "../api";
import "../Hero.css";

function StatCard({ icon: Icon, value, label }) {
  return (
    <div className="stat-card">
      <div className="stat-icon"><Icon size={19} color="#1F6D45" /></div>
      <div>
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}

export default function Hero({ setPage }) {
  const metric = "dispute_score";
  const [districts, setDistricts] = useState([]);

  useEffect(() => {
    fetchDistricts().then(setDistricts).catch(() => setDistricts([]));
  }, []);

  return (
    <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="hero-text">
        <h1>
          Transforming Land Governance
          <br />
          <span>with Data, AI &amp; Innovation</span>
        </h1>
        <p>
          A unified digital platform for researchers, policymakers and citizens to
          access data, discover insights and co-create sustainable land governance
          solutions.
        </p>

        <div className="hero-stats">
          <StatCard icon={FileText} value="10,000+" label="Documents" />
          <StatCard icon={Users} value="750+" label="Researchers" />
          <StatCard icon={Landmark} value="250+" label="Policies Analyzed" />
        </div>

        <div className="hero-actions">
          <button className="btn btn-solid" onClick={() => setPage("dashboard")}>
            <BarChart3 size={16} /> Explore Dashboard
          </button>
          <button className="btn btn-outline" onClick={() => setPage("search")}>
            <Search size={15} /> Ask AI Assistant
          </button>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-visual-card">
          <div className="hero-visual-label">District Overview · {METRICS[metric].label}</div>
          <div className="hero-grid">
            {districts.map((d) => (
              <div
                key={d.id}
                className="hero-grid-box"
                style={{ background: colorForValue(d[metric], METRICS[metric].max) }}
              >
                {d.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
