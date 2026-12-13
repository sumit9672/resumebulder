import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import Navbar from "../components/Navbar";
import A4ResumeSheet from "../components/A4ResumeSheet";
import api from "../api";

const FONTS = [
  { label: "System Font", value: "inherit" },
  { label: "Poppins", value: "'Poppins', sans-serif" },
  { label: "Nunito", value: "'Nunito', sans-serif" },
  { label: "Exo", value: "'Exo', sans-serif" },
  { label: "Mooli", value: "'Mooli', sans-serif" },
  { label: "Zilla Slab", value: "'Zilla Slab', serif" },
  { label: "Caveat", value: "'Caveat', cursive" },
  { label: "Dancing Script", value: "'Dancing Script', cursive" },
  { label: "Gloria Hallelujah", value: "'Gloria Hallelujah', cursive" },
  { label: "Fuggles", value: "'Fuggles', cursive" },
];

const TILES = [
  ...Array.from({ length: 22 }, (_, i) => `tile${i + 1}.png`),
  "tile23.jpg",
];

const emptyResume = () => ({
  resumeTitle: `Resume_${new Date().toISOString().slice(0, 10)}`,
  template: "classic",
  font: "'Poppins', sans-serif",
  background: "tile1.png",
  personalInfo: {
    fullName: "",
    email: "",
    mobile: "",
    address: "",
    objective: "",
    dob: "",
    gender: "Male",
    religion: "Hindu",
    nationality: "Indian",
    maritalStatus: "Single",
    hobbies: "",
    languages: "Marathi, Hindi, English",
  },
  experiences: [],
  projects: [],
  educations: [],
  skills: [],
  declaration:
    "I hereby declare that above information is correct to the best of my knowledge and can be supported by relevant documents as and when required.",
});

export default function Builder() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const sheetRef = useRef(null);

  const [resume, setResume] = useState(emptyResume());
  const [skillInput, setSkillInput] = useState("");
  const [lang, setLang] = useState("en");
  const [showTileFrame, setShowTileFrame] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  useEffect(() => {
    if (slug) {
      api.get(`/resumes/public/${slug}`).then(({ data }) => {
        setResume({ ...emptyResume(), ...data, projects: data.projects || [] });
      });
    }
  }, [slug]);

  const readiness = useMemo(() => {
    const info = resume.personalInfo || {};
    const checks = [
      Boolean(info.fullName?.trim()),
      Boolean(info.email?.trim() && info.mobile?.trim()),
      Boolean(info.objective?.trim()),
      Boolean(resume.experiences?.length || resume.projects?.length),
      Boolean(resume.educations?.length),
      Boolean(resume.skills?.length >= 3),
    ];
    const score = Math.round((checks.filter(Boolean).length / checks.length) * 100);
    const missing = [];
    if (!info.fullName?.trim()) missing.push("Full Name");
    if (!info.email?.trim() || !info.mobile?.trim()) missing.push("Contact");
    if (!info.objective?.trim()) missing.push("Objective");
    if (!resume.experiences?.length && !resume.projects?.length) missing.push("Experience/Project");
    if (!resume.educations?.length) missing.push("Education");
    if (!resume.skills?.length || resume.skills.length < 3) missing.push("3+ Skills");
    return { score, missing };
  }, [resume]);

  const updateInfo = (field, value) => {
    setResume((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  const addExperience = () => {
    setResume((prev) => ({
      ...prev,
      experiences: [
        ...prev.experiences,
        { position: "", company: "", started: "", ended: "", jobDesc: "" },
      ],
    }));
  };

  const updateExperience = (idx, field, val) => {
    setResume((prev) => {
      const updated = [...prev.experiences];
      updated[idx] = { ...updated[idx], [field]: val };
      return { ...prev, experiences: updated };
    });
  };

  const removeExperience = (idx) => {
    setResume((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((_, i) => i !== idx),
    }));
  };

  const addProject = () => {
    setResume((prev) => ({
      ...prev,
      projects: [...(prev.projects || []), { title: "", tech: "", description: "" }],
    }));
  };

  const updateProject = (idx, field, val) => {
    setResume((prev) => {
      const updated = [...(prev.projects || [])];
      updated[idx] = { ...updated[idx], [field]: val };
      return { ...prev, projects: updated };
    });
  };

  const removeProject = (idx) => {
    setResume((prev) => ({
      ...prev,
      projects: (prev.projects || []).filter((_, i) => i !== idx),
    }));
  };

  const addEducation = () => {
    setResume((prev) => ({
      ...prev,
      educations: [
        ...prev.educations,
        { course: "", institute: "", started: "", ended: "" },
      ],
    }));
  };

  const updateEducation = (idx, field, val) => {
    setResume((prev) => {
      const updated = [...prev.educations];
      updated[idx] = { ...updated[idx], [field]: val };
      return { ...prev, educations: updated };
    });
  };

  const removeEducation = (idx) => {
    setResume((prev) => ({
      ...prev,
      educations: prev.educations.filter((_, i) => i !== idx),
    }));
  };

  const addSkill = (e) => {
    e.preventDefault();
    const trimmed = skillInput.trim();
    if (!trimmed) return;
    setResume((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
    setSkillInput("");
  };

  const removeSkill = (idx) => {
    setResume((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== idx),
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    setStatusMsg("");
    try {
      if (slug) {
        const { data } = await api.put(`/resumes/${slug}`, resume);
        setResume({ ...emptyResume(), ...data, projects: data.projects || [] });
        setStatusMsg("Resume saved!");
      } else {
        const { data } = await api.post("/resumes", resume);
        setStatusMsg("Resume created!");
        navigate(`/builder/${data.slug}`, { replace: true });
      }
    } catch (err) {
      setStatusMsg(err.response?.data?.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (!sheetRef.current) return;
    const canvas = await html2canvas(sheetRef.current, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${resume.personalInfo?.fullName || "Resume"} - ${resume.resumeTitle}.pdf`);
  };

  const info = resume.personalInfo || {};

  return (
    <>
      <Navbar />
      <div className="container-fluid py-3">
        <div className="d-flex flex-wrap justify-content-between align-items-center bg-white p-2 px-3 rounded shadow-sm mb-3 gap-2 no-print">
          <div className="d-flex flex-wrap align-items-center gap-2">
            <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate("/dashboard")}>
              <i className="bi bi-arrow-left"></i> Back
            </button>
            <input
              type="text"
              className="form-control form-control-sm fw-bold"
              style={{ width: "210px" }}
              value={resume.resumeTitle}
              onChange={(e) => setResume({ ...resume, resumeTitle: e.target.value })}
            />
            <span
              className={`badge ${
                readiness.score >= 80 ? "bg-success" : "bg-warning text-dark"
              }`}
              title={readiness.missing.length ? `Pending: ${readiness.missing.join(", ")}` : "Complete"}
            >
              Readiness: {readiness.score}%
            </span>
            {statusMsg && <span className="badge bg-primary">{statusMsg}</span>}
          </div>

          <div className="d-flex flex-wrap gap-2">
            <select
              className="form-select form-select-sm"
              style={{ width: "165px" }}
              value={resume.template}
              onChange={(e) => setResume({ ...resume, template: e.target.value })}
            >
              <option value="classic">Classic Simple</option>
              <option value="navy">Royal Navy</option>
              <option value="emerald">Emerald Crisp</option>
              <option value="slate">Warm Slate</option>
              <option value="darkexec">Dark Executive</option>
            </select>

            <select
              className="form-select form-select-sm"
              style={{ width: "145px" }}
              value={resume.font}
              onChange={(e) => setResume({ ...resume, font: e.target.value })}
            >
              {FONTS.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="btn btn-outline-dark btn-sm"
              onClick={() => setLang((prev) => (prev === "en" ? "mr" : "en"))}
            >
              {lang === "en" ? "मराठी" : "EN"}
            </button>

            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              onClick={() => setShowTileFrame((prev) => !prev)}
            >
              {showTileFrame ? "Hide Tile" : "Show Tile"}
            </button>

            <button className="btn btn-success btn-sm" onClick={handleSave} disabled={saving}>
              <i className="bi bi-floppy"></i> {saving ? "Saving..." : "Save Resume"}
            </button>
            <button className="btn btn-dark btn-sm" onClick={handleDownloadPdf}>
              <i className="bi bi-file-earmark-pdf"></i> PDF
            </button>
            {slug && (
              <a
                href={`/resume/${slug}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-primary btn-sm"
              >
                <i className="bi bi-box-arrow-up-right"></i> Share View
              </a>
            )}
          </div>
        </div>

        <div className="row g-3">
          {/* LEFT EDITOR */}
          <div className="col-lg-5 no-print" style={{ maxHeight: "82vh", overflowY: "auto" }}>
            <div className="bg-white p-3 rounded shadow-sm mb-3">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <span className="small fw-bold">Resume Completeness</span>
                <span className="small fw-bold text-primary">{readiness.score}%</span>
              </div>
              <div className="progress mb-2" style={{ height: "7px" }}>
                <div
                  className="progress-bar bg-success"
                  style={{ width: `${readiness.score}%` }}
                />
              </div>
              {readiness.missing.length > 0 && (
                <div className="small text-muted">
                  Add next: <strong>{readiness.missing.join(", ")}</strong>
                </div>
              )}
            </div>

            <div className="bg-white p-3 rounded shadow-sm mb-3">
              <h6 className="fw-bold text-primary border-bottom pb-2">
                <i className="bi bi-person-badge"></i> Personal Information
              </h6>
              <div className="row g-2">
                <div className="col-md-6">
                  <label className="form-label small mb-1">Full Name</label>
                  <input
                    className="form-control form-control-sm"
                    value={info.fullName || ""}
                    onChange={(e) => updateInfo("fullName", e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small mb-1">Email</label>
                  <input
                    type="email"
                    className="form-control form-control-sm"
                    value={info.email || ""}
                    onChange={(e) => updateInfo("email", e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small mb-1">Mobile No</label>
                  <input
                    className="form-control form-control-sm"
                    value={info.mobile || ""}
                    onChange={(e) => updateInfo("mobile", e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small mb-1">Date Of Birth</label>
                  <input
                    type="date"
                    className="form-control form-control-sm"
                    value={info.dob || ""}
                    onChange={(e) => updateInfo("dob", e.target.value)}
                  />
                </div>
                <div className="col-12">
                  <label className="form-label small mb-1">Objective</label>
                  <textarea
                    rows="2"
                    className="form-control form-control-sm"
                    value={info.objective || ""}
                    onChange={(e) => updateInfo("objective", e.target.value)}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small mb-1">Gender</label>
                  <select
                    className="form-select form-select-sm"
                    value={info.gender || "Male"}
                    onChange={(e) => updateInfo("gender", e.target.value)}
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Transgender</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label small mb-1">Religion</label>
                  <select
                    className="form-select form-select-sm"
                    value={info.religion || "Hindu"}
                    onChange={(e) => updateInfo("religion", e.target.value)}
                  >
                    <option>Hindu</option>
                    <option>Muslim</option>
                    <option>Sikh</option>
                    <option>Christian</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label small mb-1">Marital Status</label>
                  <select
                    className="form-select form-select-sm"
                    value={info.maritalStatus || "Single"}
                    onChange={(e) => updateInfo("maritalStatus", e.target.value)}
                  >
                    <option>Single</option>
                    <option>Married</option>
                    <option>Divorced</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label small mb-1">Nationality</label>
                  <input
                    className="form-control form-control-sm"
                    value={info.nationality || ""}
                    onChange={(e) => updateInfo("nationality", e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small mb-1">Languages Known</label>
                  <input
                    className="form-control form-control-sm"
                    value={info.languages || ""}
                    onChange={(e) => updateInfo("languages", e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small mb-1">Hobbies</label>
                  <input
                    className="form-control form-control-sm"
                    value={info.hobbies || ""}
                    onChange={(e) => updateInfo("hobbies", e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small mb-1">Address</label>
                  <input
                    className="form-control form-control-sm"
                    value={info.address || ""}
                    onChange={(e) => updateInfo("address", e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* EXPERIENCE */}
            <div className="bg-white p-3 rounded shadow-sm mb-3">
              <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-2">
                <h6 className="fw-bold text-primary mb-0">
                  <i className="bi bi-briefcase"></i> Experience
                </h6>
                <button type="button" className="btn btn-outline-primary btn-sm" onClick={addExperience}>
                  + Add
                </button>
              </div>
              {resume.experiences.map((exp, idx) => (
                <div key={idx} className="border rounded p-2 mb-2 bg-light">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="small fw-bold">Experience #{idx + 1}</span>
                    <button
                      type="button"
                      className="btn btn-sm btn-link text-danger p-0"
                      onClick={() => removeExperience(idx)}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <input
                        placeholder="Position / Role"
                        className="form-control form-control-sm"
                        value={exp.position}
                        onChange={(e) => updateExperience(idx, "position", e.target.value)}
                      />
                    </div>
                    <div className="col-6">
                      <input
                        placeholder="Company"
                        className="form-control form-control-sm"
                        value={exp.company}
                        onChange={(e) => updateExperience(idx, "company", e.target.value)}
                      />
                    </div>
                    <div className="col-6">
                      <input
                        placeholder="Started (e.g. Jan 2025)"
                        className="form-control form-control-sm"
                        value={exp.started}
                        onChange={(e) => updateExperience(idx, "started", e.target.value)}
                      />
                    </div>
                    <div className="col-6">
                      <input
                        placeholder="Ended (e.g. Present)"
                        className="form-control form-control-sm"
                        value={exp.ended}
                        onChange={(e) => updateExperience(idx, "ended", e.target.value)}
                      />
                    </div>
                    <div className="col-12">
                      <textarea
                        rows="2"
                        placeholder="Job description"
                        className="form-control form-control-sm"
                        value={exp.jobDesc}
                        onChange={(e) => updateExperience(idx, "jobDesc", e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* PROJECTS */}
            <div className="bg-white p-3 rounded shadow-sm mb-3">
              <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-2">
                <h6 className="fw-bold text-primary mb-0">
                  <i className="bi bi-code-slash"></i> Projects
                </h6>
                <button type="button" className="btn btn-outline-primary btn-sm" onClick={addProject}>
                  + Add
                </button>
              </div>
              {(resume.projects || []).map((proj, idx) => (
                <div key={idx} className="border rounded p-2 mb-2 bg-light">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="small fw-bold">Project #{idx + 1}</span>
                    <button
                      type="button"
                      className="btn btn-sm btn-link text-danger p-0"
                      onClick={() => removeProject(idx)}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <input
                        placeholder="Project Title"
                        className="form-control form-control-sm"
                        value={proj.title}
                        onChange={(e) => updateProject(idx, "title", e.target.value)}
                      />
                    </div>
                    <div className="col-6">
                      <input
                        placeholder="Tech Stack (e.g. MERN, MongoDB)"
                        className="form-control form-control-sm"
                        value={proj.tech}
                        onChange={(e) => updateProject(idx, "tech", e.target.value)}
                      />
                    </div>
                    <div className="col-12">
                      <textarea
                        rows="2"
                        placeholder="Key features or outcome"
                        className="form-control form-control-sm"
                        value={proj.description}
                        onChange={(e) => updateProject(idx, "description", e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* EDUCATION */}
            <div className="bg-white p-3 rounded shadow-sm mb-3">
              <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-2">
                <h6 className="fw-bold text-primary mb-0">
                  <i className="bi bi-mortarboard"></i> Education
                </h6>
                <button type="button" className="btn btn-outline-primary btn-sm" onClick={addEducation}>
                  + Add
                </button>
              </div>
              {resume.educations.map((edu, idx) => (
                <div key={idx} className="border rounded p-2 mb-2 bg-light">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="small fw-bold">Education #{idx + 1}</span>
                    <button
                      type="button"
                      className="btn btn-sm btn-link text-danger p-0"
                      onClick={() => removeEducation(idx)}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <input
                        placeholder="Course / Degree"
                        className="form-control form-control-sm"
                        value={edu.course}
                        onChange={(e) => updateEducation(idx, "course", e.target.value)}
                      />
                    </div>
                    <div className="col-6">
                      <input
                        placeholder="Institute / University"
                        className="form-control form-control-sm"
                        value={edu.institute}
                        onChange={(e) => updateEducation(idx, "institute", e.target.value)}
                      />
                    </div>
                    <div className="col-6">
                      <input
                        placeholder="Started (e.g. 2023)"
                        className="form-control form-control-sm"
                        value={edu.started}
                        onChange={(e) => updateEducation(idx, "started", e.target.value)}
                      />
                    </div>
                    <div className="col-6">
                      <input
                        placeholder="Ended (e.g. 2025)"
                        className="form-control form-control-sm"
                        value={edu.ended}
                        onChange={(e) => updateEducation(idx, "ended", e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* SKILLS */}
            <div className="bg-white p-3 rounded shadow-sm mb-3">
              <h6 className="fw-bold text-primary border-bottom pb-2">
                <i className="bi bi-tools"></i> Skills
              </h6>
              <form onSubmit={addSkill} className="d-flex gap-2 mb-2">
                <input
                  className="form-control form-control-sm"
                  placeholder="e.g. MongoDB, Express.js, React.js, Node.js"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Add
                </button>
              </form>
              <div className="d-flex flex-wrap gap-2">
                {resume.skills.map((sk, idx) => (
                  <span key={idx} className="badge bg-secondary d-flex align-items-center gap-1">
                    {sk}
                    <i
                      className="bi bi-x-circle"
                      style={{ cursor: "pointer" }}
                      onClick={() => removeSkill(idx)}
                    ></i>
                  </span>
                ))}
              </div>
            </div>

            {/* BACKGROUND TILES */}
            <div className="bg-white p-3 rounded shadow-sm mb-3">
              <h6 className="fw-bold text-primary border-bottom pb-2">
                <i className="bi bi-image"></i> Share Page Background Tile
              </h6>
              <div className="d-flex flex-wrap gap-2">
                {TILES.map((tile) => (
                  <div
                    key={tile}
                    onClick={() => setResume({ ...resume, background: tile })}
                    className={`tile-thumb rounded border ${
                      resume.background === tile ? "active" : ""
                    }`}
                    style={{ backgroundImage: `url(/assets/images/tiles/${tile})` }}
                    title={tile}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT LIVE A4 PREVIEW */}
          <div
            className="col-lg-7 p-3 rounded overflow-auto"
            style={{
              maxHeight: "82vh",
              backgroundImage: showTileFrame
                ? `url(/assets/images/tiles/${resume.background})`
                : "none",
              backgroundColor: showTileFrame ? "transparent" : "#e2e8f0",
              backgroundSize: "cover",
            }}
          >
            <A4ResumeSheet resume={resume} sheetRef={sheetRef} lang={lang} />
          </div>
        </div>
      </div>
    </>
  );
}