import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/forgot-password", { email });
      sessionStorage.setItem("rb_reset_email", email);
      navigate("/verify-otp");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP");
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
              <p className="m-0 text-secondary">Forgot your password</p>
            </div>
          </div>

          {error && <div className="alert alert-danger py-2 small">{error}</div>}

          <div className="form-floating mb-4">
            <input
              type="email"
              className="form-control"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label>
              <i className="bi bi-envelope"></i> Email address
            </label>
          </div>

          <button className="btn btn-primary w-100 py-2" type="submit" disabled={loading}>
            <i className="bi bi-send"></i> {loading ? "Sending..." : "Send Verification Code"}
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
