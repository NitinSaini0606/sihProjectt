import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Notification from "./components/Notification";
import Login from "./components/Login";
import StudentDashboard from "./components/StudentDashboard";
import AdminDashboard from "./components/AdminDashboard";
import PeerDashboard from "./components/PeerDashboard";

export default function App() {
  const [userType, setUserType] = useState(null); // student, admin, peer
  const [notification, setNotification] = useState({ show: false, type: "", text: "" });

  const handleLogin = (type) => {
    setUserType(type);
    setNotification({ show: true, type: "success", text: `Logged in as ${type}` });
    setTimeout(() => setNotification({ show: false }), 3000);
  };

  return (
    <>
      <Navbar onEmergency={() => setNotification({ show: true, type: "warning", text: "Emergency triggered!" })} />
      <Notification {...notification} />
      <main className="main-content">
        {!userType && <Login onLogin={handleLogin} />}
        {userType === "student" && <StudentDashboard />}
        {userType === "admin" && <AdminDashboard />}
        {userType === "peer" && <PeerDashboard />}
      </main>
    </>
  );
}
