import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../api";

export default function Account() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api.get("/auth/profile").then(({ data }) => {
      setFullName(data.user.fullName || "");
      setEmail(data.user.email || "");
    });
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMsg("");
    const { data } = await api.put("/auth/profile", { fullName, email, password });
    localStorage.setItem("rb_user", JSON.stringify(data.user));
    setPassword("");
    setMsg("Profile updated successfully!");
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="bg-white rounded shadow p-3 mt-4">
          <div className="d-flex justify-content-between border-bottom pb-2">
            <h5 className="mb-0">Account</h5>
            <button
              type="button"
              className="btn btn-link text-decoration-none p-0"
              onClick={() => navigate(-1)}
            >
              <i className="bi bi-arrow-left-circle"></i> Back
            </button>
          </div>

          {msg && <div className="alert alert-success mt-3 py-2 small">{msg}</div>}

          <form onSubmit={handleUpdate} className="row g-3 p-2 mt-1">
            <div className="col-md-6">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="col-12">
              <label className="form-label">New Password (leave blank to keep current)</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="col-12 text-end">
              <button type="submit" className="btn btn-primary">
                <i className="bi bi-floppy"></i> Update Profile
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
