import React, { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Dashboard from "./components/Dashboard";
import Search from "./components/Search";
import Simulation from "./components/Simulation";
import Repository from "./components/Repository";
import Portal from "./components/Portal";
import Footer from "./components/Footer";
import LoginModal from "./components/LoginModal";

export default function App() {
  const [page, setPage] = useState("home");
  const [showLogin, setShowLogin] = useState(false);
  // user = null means logged out ("Public"). Once logged in: { token, role, name }
  const [user, setUser] = useState(null);

  const role = user ? user.role : "public";

  function handleLoginSuccess(data) {
    setUser(data);
    setShowLogin(false);
  }

  function handleLogout() {
    setUser(null);
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <Navbar
        page={page}
        setPage={setPage}
        onLogin={() => setShowLogin(true)}
        user={user}
        onLogout={handleLogout}
      />

      <div style={{ padding: "8px 40px 0", display: "flex", justifyContent: "flex-end" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--slate)" }}>
          {user ? (
            <>Logged in as: <b style={{ color: "#1F6D45" }}>{user.name}</b> ({user.role})</>
          ) : (
            <>Viewing as: <b style={{ color: "#1F6D45" }}>Public</b></>
          )}
        </span>
      </div>

      {page === "home" && <Home setPage={setPage} />}
      {page === "dashboard" && <Dashboard role={role} />}
      {page === "search" && <Search />}
      {page === "simulation" && <Simulation />}
      {page === "repository" && <Repository role={role} token={user?.token} />}
      {page === "portal" && <Portal />}

      <Footer />

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </div>
  );
}
