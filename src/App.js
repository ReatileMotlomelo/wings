import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";
import AuthForm from "./components/AuthForm";
import Dashboard from "./components/Dashboard";
import StockManagement from "./components/StockManagement";
import SalesManagement from "./components/SalesManagement";
import CustomerDashboard from "./components/CustomerDashboard";
import Reports from "./components/Reports";
import "./App.css";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <Router>
      {!token ? (
        // Show login/register form if no token
        <AuthForm setToken={setToken} />
      ) : (
        // Show main app if token exists
        <div className="app-container">
          {/* Sidebar */}
          <div
            className={`sidebar ${sidebarOpen ? "open" : ""}`}
            onMouseEnter={() => setSidebarOpen(true)}
            onMouseLeave={() => setSidebarOpen(false)}
          >
            <div className="sidebar-logo">☕ Wings Cafe</div>
            <nav className="sidebar-links">
              <Link to="/" className="sidebar-link">Dashboard</Link>
              <Link to="/stock" className="sidebar-link">Stock Management</Link>
              <Link to="/sales" className="sidebar-link">Sales Management</Link>
              <Link to="/customers" className="sidebar-link">Customers</Link>
              <Link to="/reports" className="sidebar-link">Reports</Link>
            </nav>
            <button className="sidebar-logout" onClick={handleLogout}>
              Logout
            </button>
          </div>

          {/* Main Content */}
          <div className="main-content">
            <header className="top-bar">
              <h2>Welcome to Wings Cafe - Feel the Aroma</h2>
            </header>

            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/stock" element={<StockManagement />} />
              <Route path="/sales" element={<SalesManagement />} />
              <Route path="/customers" element={<CustomerDashboard />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </div>
      )}
    </Router>
  );
}

export default App;