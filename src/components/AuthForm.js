import React, { useState } from "react";
import axios from "axios";
import "./Auth.css";

const AuthForm = ({ setToken }) => {
  const [view, setView] = useState("login"); // login or register
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  // Register
  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage("⚠️ Passwords do not match");
      return;
    }
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", { username, password });
      setMessage("✅ " + res.data.message);
      setUsername(""); setPassword(""); setConfirmPassword("");
      setTimeout(() => { setView("login"); setMessage(""); }, 1500);
    } catch (err) {
      setMessage("❌ " + (err.response?.data?.message || "Registration failed"));
    }
  };

  // Login
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", { username, password });
      setMessage("✅ " + res.data.message);
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
    } catch (err) {
      setMessage("❌ " + (err.response?.data?.message || "Login failed"));
    }
  };

  return (
    <div className="auth-wrapper-new">
      <div className={`auth-card-new ${view}`}>
        {/* Left panel */}
        <div className="auth-panel">
          <h2>{view === "login" ? "Welcome Back 👋" : "Join Us ✨"}</h2>
          <p>{view === "login" ? "Login to manage your inventory" : "Register to get started"}</p>
          <div className="switch-view">
            {view === "login" ? (
              <p>New here? <span onClick={() => setView("register")}>Create account</span></p>
            ) : (
              <p>Already a user? <span onClick={() => setView("login")}>Login</span></p>
            )}
          </div>
        </div>

        {/* Right form */}
        <div className="auth-form-container">
          <form onSubmit={view === "login" ? handleLogin : handleRegister}>
            <div className="input-group">
              <input type="text" required value={username} onChange={(e) => setUsername(e.target.value)} />
              <label>Username</label>
            </div>
            <div className="input-group">
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
              <label>Password</label>
            </div>
            {view === "register" && (
              <div className="input-group">
                <input type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                <label>Confirm Password</label>
              </div>
            )}
            <button type="submit" className="btn-primary">{view === "login" ? "Login" : "Register"}</button>
            {message && <p className="message">{message}</p>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
