import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./page/LoginPage";
import PortalDashboard from "./page/PortalDashboard";
import StudentPage from "./page/StudentPage";
import AttendancePage from "./page/AttendancePage";
import FacultyPage from "./page/FacultyPage";
import ExaminationPage from "./page/ExaminationPage";

function App() {
  const [user, setUser] = useState({ isLoggedIn: false, role: null });

  const handleLogin = (role) => {
    setUser({ isLoggedIn: true, role });
  };

  const handleLogout = () => {
    setUser({ isLoggedIn: false, role: null });
  };

  return (
    <Router>
      <Routes>
        {/* Login route */}
        <Route
          path="/"
          element={
            user.isLoggedIn ? (
              user.role === "student" ? (
                <Navigate to="/student" />
              ) : user.role === "faculty" ? (
                <Navigate to="/faculty" />
              ) : (
                <Navigate to="/dashboard" />
              )
            ) : (
              <LoginPage onLogin={handleLogin} />
            )
          }
        />

        {/* Admin portal dashboard */}
        <Route
          path="/dashboard"
          element={
            user.isLoggedIn && user.role === "admin" ? (
              <PortalDashboard onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* Student dashboard */}
        <Route
          path="/student"
          element={
            user.isLoggedIn && user.role === "student" ? (
              <StudentPage onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* Faculty dashboard */}
        <Route
          path="/faculty"
          element={
            user.isLoggedIn && user.role === "faculty" ? (
              <FacultyPage onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* Other pages (accessible if logged in) */}
        <Route
          path="/attendance"
          element={user.isLoggedIn ? <AttendancePage /> : <Navigate to="/" />}
        />
        <Route
          path="/examination"
          element={user.isLoggedIn ? <ExaminationPage /> : <Navigate to="/" />}
        />
      </Routes>
    </Router>
  );
}

export default App;
