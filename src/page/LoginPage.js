import React, { useState } from "react";

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    let role = null;

    // Role determination
    if (trimmedEmail === "admin@example.com" && trimmedPassword === "1234") {
      role = "admin";
    } else if (trimmedEmail.endsWith("@student.com") && trimmedPassword === "1234") {
      role = "student";
    } else if (trimmedEmail.endsWith("@faculty.com") && trimmedPassword === "1234") {
      role = "faculty";
    } else {
      alert("Invalid credentials");
      return;
    }

    onLogin(role);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Login Page</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br /><br />
        <button type="submit">Login</button>
      </form>
      <p style={{ marginTop: "20px" }}>
        <b>Test credentials:</b> <br />
        Admin: admin@example.com / 1234 <br />
        Student: any@student.com / 1234 <br />
        Faculty: any@faculty.com / 1234
      </p>
    </div>
  );
}

export default LoginPage;
