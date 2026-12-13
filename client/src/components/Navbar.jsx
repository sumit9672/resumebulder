import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("rb_user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("rb_token");
    localStorage.removeItem("rb_user");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm no-print">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2 fw-bold" to="/dashboard">
          <img
            src="/assets/images/logo.png"
            alt="Logo"
            height="36"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
          <span>
            <b>Resume</b> Builder
          </span>
        </Link>

        <div className="d-flex align-items-center gap-2">
          <span className="text-secondary small d-none d-md-inline me-2">
            Hi, {user.fullName || "User"}
          </span>
          <Link to="/dashboard" className="btn btn-outline-secondary btn-sm">
            <i className="bi bi-file-earmark-text"></i> My Resumes
          </Link>
          <Link to="/account" className="btn btn-outline-primary btn-sm">
            <i className="bi bi-person-circle"></i> Account
          </Link>
          <button onClick={handleLogout} className="btn btn-danger btn-sm">
            <i className="bi bi-box-arrow-right"></i> Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
