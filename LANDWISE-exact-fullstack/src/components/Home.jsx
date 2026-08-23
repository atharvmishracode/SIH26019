import React from "react";
import { Map, Search, SlidersHorizontal, User, FolderClosed, Users, BarChart3, Lightbulb, ArrowRight } from "lucide-react";
import Hero from "./Hero";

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

function FeatureCard({ icon: Icon, title, desc, tint, onClick }) {
  return (
    <div className="feature-card" style={{ background: tint }}>
      <Icon size={22} color="#124A2E" />
      <h4>{title}</h4>
      <p>{desc}</p>
      <button className="feature-link" onClick={onClick}>
        Explore <ArrowRight size={14} />
      </button>
    </div>
  );
}

export default function Home({ setPage }) {
  return (
    <div>
      <Hero setPage={setPage} />

      <section className="feature-grid">
        <FeatureCard icon={Map} title="Data Dashboard" desc="Explore land data, metrics and insights across districts." tint="#E9F3EC" onClick={() => setPage("dashboard")} />
        <FeatureCard icon={Search} title="AI-Powered Search" desc="Search across policy documents, research papers and reports using natural language." tint="#EEF3FB" onClick={() => setPage("search")} />
        <FeatureCard icon={SlidersHorizontal} title="Policy Simulation" desc="Simulate policy scenarios and see potential impact using data-driven models." tint="#F3EEFB" onClick={() => setPage("simulation")} />
        <FeatureCard icon={User} title="Role-Based Workspace" desc="Customized dashboards and tools for Researchers, Policymakers and the Public." tint="#FCF3E7" onClick={() => setPage("repository")} />
      </section>

      <section className="stats-bar">
        <StatCard icon={FolderClosed} value="10,000+" label="Documents in Repository" />
        <StatCard icon={Map} value="9 Pilot" label="Districts Covered" />
        <StatCard icon={Users} value="750+" label="Active Researchers" />
        <StatCard icon={BarChart3} value="50+" label="Simulations Run" />
        <StatCard icon={Lightbulb} value="100+" label="Innovation Challenges" />
      </section>
      <p className="stats-note">
        Figures above are based on seeded pilot data across a 9-district sample set — not a national census.
        See individual records for real vs. illustrative tags.
      </p>
    </div>
  );
}
