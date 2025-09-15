import React from "react";

export default function Notification({ show, type, text }) {
  if (!show) return null;
  return (
    <div className={`notification show ${type}`}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <i className="fas fa-info-circle"></i>
        <span>{text}</span>
      </div>
    </div>
  );
}
