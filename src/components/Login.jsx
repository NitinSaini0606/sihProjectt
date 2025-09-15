import React, { useState } from "react";

export default function Login({ onLogin }) {
  const [tab, setTab] = useState("student");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(tab);
  };

  return (
    <div className="login-container" id="loginStep">
      <div className="login-card">
        <div className="login-header">
          <h2>Welcome Back</h2>
          <p>Your mental wellness journey continues here</p>
        </div>
        <div className={`user-type-toggle ${tab}`}>
          <button className={tab === "student" ? "active" : ""} onClick={() => setTab("student")}>
            <i className="fas fa-user-graduate"></i> Student
          </button>
          <button className={tab === "admin" ? "active" : ""} onClick={() => setTab("admin")}>
            <i className="fas fa-user-tie"></i> Admin
          </button>
          <button className={tab === "peer" ? "active" : ""} onClick={() => setTab("peer")}>
            <i className="fas fa-users"></i> Peer Support
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <div className="input-wrapper">
              <i className="fas fa-user input-icon"></i>
              <input placeholder="Enter your ID" required type="text" />
            </div>
          </div>
          <div className="form-group">
            <div className="input-wrapper">
              <i className="fas fa-lock input-icon"></i>
              <input placeholder="Enter password" required type="password" />
            </div>
          </div>
          <button className="login-button" type="submit">
            <i className="fas fa-sign-in-alt"></i> Sign In Securely
          </button>
        </form>
        <div style={{ textAlign: "center", marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid var(--border-subtle)" }}>
          <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>Need immediate help?</p>
          <button className="emergency-btn" onClick={() => alert("24/7 Crisis Hotline")} style={{ fontSize: "0.95rem" }}>
            <i className="fas fa-phone"></i> 24/7 Crisis Hotline
          </button>
        </div>
      </div>
    </div>
  );
}
