// import React from "react";

// export default function AdminDashboard() {
//   return (
//     <div className="dashboard-welcome">
//       <h1>Administration Portal</h1>
//       <p style={{ color: "var(--text-secondary)", fontSize: "1.2rem" }}>
//         Admin Dashboard Placeholder
//       </p>
//     </div>
//   );
// }

import React from "react";

export default function AdminDashboard() {
  return (
    <div id="adminDash">
      <div className="dashboard-welcome">
        <h1>Administration Portal</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "1.2rem" }}>
          Comprehensive analytics and management for institutional mental health support
        </p>
      </div>

      <div className="admin-stats">
        <div className="stat-card"><div className="stat-number">1,247</div><div className="stat-label">Total Registered Students</div></div>
        <div className="stat-card"><div className="stat-number">89</div><div className="stat-label">Active Screenings This Week</div></div>
        <div className="stat-card"><div className="stat-number">3</div><div className="stat-label">Emergency Alerts (24h)</div></div>
        <div className="stat-card"><div className="stat-number">45</div><div className="stat-label">Counseling Sessions Booked</div></div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <i className="fas fa-users"></i>
          <h3>Student Overview</h3>
          <p>View comprehensive student mental health statistics, trends, and demographics</p>
          <button className="nav-btn next-btn">View Details <i className="fas fa-chart-bar"></i></button>
        </div>
        <div className="dashboard-card">
          <i className="fas fa-exclamation-triangle"></i>
          <h3>Risk Analysis</h3>
          <p>Monitor high-risk students, emergency interventions, and crisis management protocols</p>
          <button className="nav-btn next-btn">View Risk Dashboard <i className="fas fa-shield-alt"></i></button>
        </div>
        <div className="dashboard-card">
          <i className="fas fa-chart-line"></i>
          <h3>Resource Analytics</h3>
          <p>Track resource utilization, popular content, and effectiveness metrics</p>
          <button className="nav-btn next-btn">View Analytics <i className="fas fa-analytics"></i></button>
        </div>
        <div className="dashboard-card">
          <i className="fas fa-cogs"></i>
          <h3>System Management</h3>
          <p>Configure system settings, manage user accounts, and update content</p>
          <button className="nav-btn next-btn">Manage System <i className="fas fa-tools"></i></button>
        </div>
        <div className="dashboard-card">
          <i className="fas fa-file-alt"></i>
          <h3>Reports & Export</h3>
          <p>Generate comprehensive reports, export data, and create institutional summaries</p>
          <button className="nav-btn next-btn">Generate Reports <i className="fas fa-download"></i></button>
        </div>
        <div className="dashboard-card">
          <i className="fas fa-bell"></i>
          <h3>Notifications & Alerts</h3>
          <p>Manage system notifications, emergency alerts, and communication settings</p>
          <button className="nav-btn next-btn">View Notifications <i className="fas fa-envelope"></i></button>
        </div>
      </div>
    </div>
  );
}
