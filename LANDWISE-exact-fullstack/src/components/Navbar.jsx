import React from "react";
import { LogIn, LogOut } from "lucide-react";
import logo from "../assets/Logo.webp";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "repository", label: "Repository" },
  { id: "dashboard", label: "GIS Dashboard" },
  { id: "simulation", label: "Policy Simulation" },
  { id: "portal", label: "Innovation Portal" },
];

export default function Navbar({ page, setPage, onLogin, user, onLogout }) {
  return (
    <header className="navbar">
      <div className="navbar-brand" onClick={() => setPage("home")}>
        <img src={logo} alt="Ministry logo" className="navbar-logo" />
        <div>
          <div className="navbar-title">National Digital Platform</div>
          <div className="navbar-subtitle">for Research &amp; Policy Innovation in Land Governance</div>
        </div>
      </div>

      <nav className="navbar-links">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`navbar-link ${page === item.id ? "active" : ""}`}
            onClick={() => setPage(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="navbar-actions">
        {user ? (
          <button className="btn btn-outline" onClick={onLogout}>
            <LogOut size={14} /> Logout
          </button>
        ) : (
          <button className="btn btn-outline" onClick={onLogin}>
            <LogIn size={14} /> Login
          </button>
        )}
      </div>
    </header>
  );
}
