// import React from "react";

// export default function StudentDashboard() {
//   return (
//     <div className="dashboard-welcome">
//       <h1>Welcome to Your Mental Wellness Hub</h1>
//       <p style={{ color: "var(--text-secondary)", fontSize: "1.2rem" }}>
//         Student Dashboard Placeholder
//       </p>
//     </div>
//   );
// }

// import React from "react";

// export default function StudentDashboard() {
//   return (
//     <div id="studentDash">
//       <div className="dashboard-welcome">
//         <h1>Welcome to Your Mental Wellness Hub</h1>
//         <p style={{ color: "var(--text-secondary)", fontSize: "1.2rem" }}>
//           Take control of your mental health journey with personalized support
//         </p>
//       </div>

//       <div className="dashboard-grid">
//         <div className="dashboard-card">
//           <i
//             className="fas fa-heartbeat"
//             style={{
//               background: "linear-gradient(135deg, var(--accent-purple), var(--accent-blue))",
//               WebkitBackgroundClip: "text",
//               WebkitTextFillColor: "transparent",
//             }}
//           ></i>
//           <h3>Mental Health Assessment</h3>
//           <p>
//             Complete our comprehensive PHQ-9 and GAD-7 screening to receive
//             personalized mental health insights and recommendations
//           </p>
//           <button className="login-button">Start Assessment <i className="fas fa-arrow-right"></i></button>
//         </div>

//         <div className="dashboard-card">
//           <i
//             className="fas fa-book-open"
//             style={{
//               background: "linear-gradient(135deg, var(--accent-emerald), var(--accent-teal))",
//               WebkitBackgroundClip: "text",
//               WebkitTextFillColor: "transparent",
//             }}
//           ></i>
//           <h3>Wellness Resources</h3>
//           <p>
//             Access expert-curated articles, guided meditations, and self-help
//             materials for mental wellness
//           </p>
//           <button className="nav-btn next-btn">Explore Resources <i className="fas fa-external-link-alt"></i></button>
//         </div>

//         <div className="dashboard-card">
//           <i
//             className="fas fa-robot"
//             style={{
//               background: "linear-gradient(135deg, var(--accent-pink), var(--accent-orange))",
//               WebkitBackgroundClip: "text",
//               WebkitTextFillColor: "transparent",
//             }}
//           ></i>
//           <h3>AI Mental Health Companion</h3>
//           <p>
//             Connect with our 24/7 AI counselor for immediate emotional support
//             and guidance
//           </p>
//           <button className="nav-btn next-btn">Chat Now <i className="fas fa-comments"></i></button>
//         </div>
//       </div>
//     </div>
//   );
// }



import React, { useState } from "react";
import Screening from "./Screening";

export default function StudentDashboard() {
  const [showTest, setShowTest] = useState(false);
  const [results, setResults] = useState(null);

  const handleFinish = (data) => {
    setResults(data);
    setShowTest(false);
  };

  if (showTest) {
    return <Screening onFinish={handleFinish} />;
  }

  return (
    <div id="studentDash">
      <div className="dashboard-welcome">
        <h1>Welcome to Your Mental Wellness Hub</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "1.2rem" }}>
          Take control of your mental health journey with personalized support
        </p>
      </div>

      <div className="dashboard-grid">
        {/* Mental Health Assessment */}
        <div className="dashboard-card">
          <i
            className="fas fa-heartbeat"
            style={{
              background:
                "linear-gradient(135deg, var(--accent-purple), var(--accent-blue))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          ></i>
          <h3>Mental Health Assessment</h3>
          <p>
            Complete our comprehensive PHQ-9 and GAD-7 screening to receive
            personalized mental health insights and recommendations
          </p>
          <button
            className="login-button"
            onClick={() => setShowTest(true)}
          >
            Start Assessment <i className="fas fa-arrow-right"></i>
          </button>
        </div>

        {/* Wellness Resources */}
        <div className="dashboard-card">
          <i
            className="fas fa-book-open"
            style={{
              background:
                "linear-gradient(135deg, var(--accent-emerald), var(--accent-teal))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          ></i>
          <h3>Wellness Resources</h3>
          <p>
            Access expert-curated articles, guided meditations, and self-help
            materials for mental wellness
          </p>
          <button className="nav-btn next-btn">
            Explore Resources <i className="fas fa-external-link-alt"></i>
          </button>
        </div>

        {/* AI Mental Health Companion */}
        <div className="dashboard-card">
          <i
            className="fas fa-robot"
            style={{
              background:
                "linear-gradient(135deg, var(--accent-pink), var(--accent-orange))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          ></i>
          <h3>AI Mental Health Companion</h3>
          <p>
            Connect with our 24/7 AI counselor for immediate emotional support
            and guidance
          </p>
          <button className="nav-btn next-btn">
            Chat Now <i className="fas fa-comments"></i>
          </button>
        </div>
      </div>

      {/* Results */}
      {results && (
        <div className="mcq-container">
          <h2>Your Results</h2>
          <div className="result-card">
            <p>PHQ-9 Score: {results.phqScore} / 27</p>
            <p>GAD-7 Score: {results.gadScore} / 21</p>
          </div>
          <button className="login-button" onClick={() => setResults(null)}>
            Back to Dashboard
          </button>
        </div>
      )}
    </div>
  );
}
