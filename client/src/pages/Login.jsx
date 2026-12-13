import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { email, password });
      localStorage.setItem("rb_token", data.token);
      localStorage.setItem("rb_user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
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
              <p className="m-0 text-secondary">Login to your account</p>
            </div>
          </div>

          {error && <div className="alert alert-danger py-2 small">{error}</div>}

          <div className="form-floating mb-2">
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

          <div className="form-floating mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <label>
              <i className="bi bi-key"></i> Password
            </label>
          </div>

          <button className="btn btn-primary w-100 py-2" type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"} <i className="bi bi-box-arrow-in-right"></i>
          </button>

          <div className="d-flex justify-content-between my-3">
            <Link to="/forgot-password" className="text-decoration-none">
              Forgot Password ?
            </Link>
            <Link to="/register" className="text-decoration-none">
              Register
            </Link>
          </div>
        </form>
      </main>
    </div>
  );
}
