import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import api from "../api";

export default function VerifyOtp() {
  const navigate = useNavigate();
  const email = sessionStorage.getItem("rb_reset_email");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!email) return <Navigate to="/forgot-password" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/verify-otp", { email, otp });
      sessionStorage.setItem("rb_reset_otp", otp);
      navigate("/change-password");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid OTP");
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
              <p className="m-0 text-secondary">Verify your email</p>
            </div>
          </div>

          <div className="mb-3 small">
            A 6-digit code was sent to <span className="fw-bold">{email}</span>
          </div>

          {error && <div className="alert alert-danger py-2 small">{error}</div>}

          <div className="form-floating mb-4">
            <input
              type="text"
              maxLength={6}
              className="form-control"
              placeholder="123456"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
            <label>
              <i className="bi bi-patch-check"></i> Enter 6 Digit Code
            </label>
          </div>

          <button className="btn btn-primary w-100 py-2" type="submit" disabled={loading}>
            <i className="bi bi-envelope-check-fill"></i> {loading ? "Verifying..." : "Verify Email"}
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
