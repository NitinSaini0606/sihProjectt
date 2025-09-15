import React, { useState } from "react";

export default function Navbar({ onEmergency }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo" onClick={() => window.location.reload()}>
          <i className="fas fa-heart"></i> MindCare
        </div>
        <ul className={`nav-links ${menuOpen ? "show" : ""}`} id="navLinks">
        </ul>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <button className="emergency-btn" onClick={onEmergency}>
            <i className="fas fa-phone"></i> Crisis Help
          </button>
          <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </div>
    </nav>
  );
}
