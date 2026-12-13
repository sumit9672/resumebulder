import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import api from "../api";

export default function ChangePassword() {
  const navigate = useNavigate();
  const email = sessionStorage.getItem("rb_reset_email");
  const otp = sessionStorage.getItem("rb_reset_otp");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!email || !otp) return <Navigate to="/forgot-password" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/reset-password", { email, otp, newPassword });
      sessionStorage.removeItem("rb_reset_email");
      sessionStorage.removeItem("rb_reset_otp");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Password reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex align-items-center p-3" style={{ minHeight: "100vh" }}>
      <main className="form-signin w-100 m-auto bg-white shadow rounded">
        <form onSubmit={handleSubmit}>
          <div className="d-flex gap-2 justify-content-center align-items-center mb-3">
            <img
              src="/assets/images/logo.png"
              alt="Logo"
              height="65"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
            <div>
              <h1 className="h3 fw-normal my-1">
                <b>Resume</b> Builder
              </h1>
              <p className="m-0 text-secondary">Change Password</p>
            </div>
          </div>

          <div className="mb-3 fw-bold small">{email}</div>
          {error && <div className="alert alert-danger py-2 small">{error}</div>}

          <div className="form-floating mb-4">
            <input
              type="password"
              className="form-control"
              placeholder="New password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <label>
              <i className="bi bi-key"></i> Enter new password
            </label>
          </div>

          <button className="btn btn-primary w-100 py-2" type="submit" disabled={loading}>
            {loading ? "Saving..." : "Change Password"}
          </button>

          <div className="d-flex justify-content-between my-3">
            <Link to="/register" className="text-decoration-none">
              Register
            </Link>
            <Link to="/login" className="text-decoration-none">
              Login
            </Link>
          </div>
        </form>
      </main>
    </div>
  );
}
