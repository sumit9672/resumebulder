import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../api";

export default function Dashboard() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchResumes = async () => {
    try {
      const { data } = await api.get("/resumes");
      setResumes(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this resume?")) return;
    await api.delete(`/resumes/${id}`);
    setResumes((prev) => prev.filter((r) => r._id !== id));
  };

  const handleClone = async (slug) => {
    const { data } = await api.post(`/resumes/clone/${slug}`);
    setResumes((prev) => [data, ...prev]);
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="bg-white rounded shadow p-3 mt-4" style={{ minHeight: "80vh" }}>
          <div className="d-flex justify-content-between align-items-center border-bottom pb-2">
            <h5 className="mb-0">My Resumes</h5>
            <Link to="/builder" className="btn btn-primary btn-sm">
              <i className="bi bi-file-earmark-plus"></i> Add New
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-5 text-secondary">Loading resumes...</div>
          ) : resumes.length > 0 ? (
            <div className="row mt-2">
              {resumes.map((resume) => (
                <div key={resume._id} className="col-12 col-md-6 p-2">
                  <div className="p-3 border rounded h-100 d-flex flex-column justify-content-between">
                    <div>
                      <h5 className="mb-1">{resume.resumeTitle}</h5>
                      <p className="small text-secondary m-0" style={{ fontSize: "12px" }}>
                        <i className="bi bi-clock-history"></i> Last Updated{" "}
                        {new Date(resume.updatedAt).toLocaleString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>

                    <div className="d-flex flex-wrap gap-3 mt-3 pt-2 border-top">
                      <Link
                        to={`/resume/${resume.slug}`}
                        target="_blank"
                        className="text-decoration-none small"
                      >
                        <i className="bi bi-file-text"></i> Open
                      </Link>
                      <Link
                        to={`/builder/${resume.slug}`}
                        className="text-decoration-none small"
                      >
                        <i className="bi bi-pencil-square"></i> Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(resume._id)}
                        className="btn btn-link text-danger text-decoration-none small p-0"
                      >
                        <i className="bi bi-trash2"></i> Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => handleClone(resume.slug)}
                        className="btn btn-link text-decoration-none small p-0"
                      >
                        <i className="bi bi-copy"></i> Clone
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              className="text-center py-4 border rounded mt-3"
              style={{ backgroundColor: "rgba(236, 236, 236, 0.56)" }}
            >
              <i className="bi bi-file-text fs-4 d-block mb-1"></i>
              No Resumes Available — click <b>Add New</b> to create your first resume!
            </div>
          )}
        </div>
      </div>
    </>
  );
}
