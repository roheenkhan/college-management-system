import React from "react";
import { Link } from "react-router-dom";

export default function PortalDashboard() {
  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h2>Portal Dashboard</h2>
      <p>Welcome to the College Management Portal!</p>

      <ul style={{ listStyle: "none", padding: 0 }}>
        <li><Link to="/student">Student Page</Link></li>
        <li><Link to="/attendance">Attendance Page</Link></li>
        <li><Link to="/faculty">Faculty Page</Link></li>
        <li><Link to="/examination">Examination Page</Link></li>
      </ul>
    </div>
  );
}
