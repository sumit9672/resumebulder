import React from "react";

const THEMES = {
  classic: {
    name: "Classic Simple",
    primary: "#1e293b",
    secondary: "#475569",
    line: "#cbd5e1",
    bandBg: "transparent",
    badgeBg: "#f1f5f9",
    badgeText: "#1e293b",
    sheetBg: "#ffffff",
    text: "#1f2937",
  },
  navy: {
    name: "Royal Navy",
    primary: "#0f294a",
    secondary: "#1d4ed8",
    line: "#bfdbfe",
    bandBg: "#eff6ff",
    badgeBg: "#dbeafe",
    badgeText: "#0f294a",
    sheetBg: "#ffffff",
    text: "#1f2937",
  },
  emerald: {
    name: "Emerald Crisp",
    primary: "#064e3b",
    secondary: "#047857",
    line: "#a7f3d0",
    bandBg: "#ecfdf5",
    badgeBg: "#d1fae5",
    badgeText: "#064e3b",
    sheetBg: "#ffffff",
    text: "#1f2937",
  },
  slate: {
    name: "Warm Slate",
    primary: "#3f2e21",
    secondary: "#9a3412",
    line: "#fed7aa",
    bandBg: "#fff7ed",
    badgeBg: "#ffedd5",
    badgeText: "#7c2d12",
    sheetBg: "#ffffff",
    text: "#1f2937",
  },
  darkexec: {
    name: "Dark Executive",
    primary: "#f59e0b",
    secondary: "#38bdf8",
    line: "#334155",
    bandBg: "#1e293b",
    badgeBg: "#1e293b",
    badgeText: "#e2e8f0",
    sheetBg: "#0f172a",
    text: "#f1f5f9",
  },
};

const LABELS = {
  en: {
    title: "Resume",
    mobile: "Mobile",
    email: "Email",
    address: "Address",
    objective: "Objective",
    experience: "Experience",
    fresher: "I am a Fresher.",
    projects: "Projects",
    education: "Education",
    noEducation: "No education added yet.",
    skills: "Skills",
    noSkills: "- No skills added yet.",
    personalDetails: "Personal Details",
    dob: "Date of Birth",
    gender: "Gender",
    religion: "Religion",
    nationality: "Nationality",
    maritalStatus: "Marital Status",
    hobbies: "Hobbies",
    languages: "Languages Known",
    declaration: "Declaration",
    defaultDeclaration:
      "I hereby declare that above information is correct to the best of my knowledge and can be supported by relevant documents as and when required.",
    date: "Date",
  },
  mr: {
    title: "रेझ्युमे (Resume)",
    mobile: "मोबाईल",
    email: "ईमेल",
    address: "पत्ता",
    objective: "उद्दिष्ट (Objective)",
    experience: "अनुभव (Experience)",
    fresher: "मी फ्रेशर (Fresher) आहे.",
    projects: "प्रोजेक्ट्स (Projects)",
    education: "शिक्षण (Education)",
    noEducation: "शिक्षणाची माहिती अद्याप जोडलेली नाही.",
    skills: "कौशल्ये (Skills)",
    noSkills: "- कौशल्ये अद्याप जोडलेली नाहीत.",
    personalDetails: "वैयक्तिक माहिती",
    dob: "जन्मतारीख",
    gender: "लिंग",
    religion: "धर्म",
    nationality: "राष्ट्रीयत्व",
    maritalStatus: "वैवाहिक स्थिती",
    hobbies: "छंद",
    languages: "जाणकार भाषा",
    declaration: "घोषणापत्र",
    defaultDeclaration:
      "मी याद्वारे घोषित करतो की वरील सर्व माहिती माझ्या माहितीनुसार अचूक व खरी आहे आणि गरज पडल्यास संबंधित कागदपत्रे सादर करता येतील.",
    date: "दिनांक",
  },
};

export default function A4ResumeSheet({ resume, sheetRef, lang = "en" }) {
  const info = resume.personalInfo || {};
  const theme = THEMES[resume.template] || THEMES.classic;
  const t = LABELS[lang] || LABELS.en;

  const formattedDate = new Date(resume.updatedAt || Date.now()).toLocaleDateString(
    lang === "mr" ? "mr-IN" : "en-GB",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <div
      ref={sheetRef}
      className="a4-sheet mx-auto shadow"
      style={{
        width: "21cm",
        minHeight: "29.7cm",
        padding: "0.65cm 0.75cm",
        fontFamily: resume.font || "'Poppins', sans-serif",
        fontSize: "11.5pt",
        backgroundColor: theme.sheetBg,
        color: theme.text,
        borderTop: `5px solid ${theme.primary}`,
      }}
    >
      {/* Header */}
      <div
        className="mb-3 pb-2"
        style={{
          backgroundColor: theme.bandBg,
          padding: resume.template === "classic" ? "0 0 8px 0" : "10px 14px",
          borderRadius: "6px",
          borderBottom: `1.5px solid ${theme.line}`,
        }}
      >
        <div className="text-center fw-bold fs-4 mb-2" style={{ color: theme.primary }}>
          {t.title}
        </div>

        <div className="row align-items-start">
          <div className="col-4"></div>
          <div className="col-8">
            <div className="fw-bold fs-5" style={{ color: theme.primary }}>
              {info.fullName || "Your Name"}
            </div>
            {info.mobile && (
              <div className="small">
                <span style={{ color: theme.secondary, fontWeight: 600 }}>{t.mobile} :</span> +91-
                {info.mobile}
              </div>
            )}
            {info.email && (
              <div className="small">
                <span style={{ color: theme.secondary, fontWeight: 600 }}>{t.email} :</span>{" "}
                {info.email}
              </div>
            )}
            {info.address && (
              <div className="small">
                <span style={{ color: theme.secondary, fontWeight: 600 }}>{t.address} :</span>{" "}
                {info.address}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Two-Column Sections */}
      <table className="w-100" style={{ borderCollapse: "collapse" }}>
        <tbody>
          {info.objective && (
            <tr>
              <td
                className="fw-bold align-top text-nowrap pe-4 pb-3"
                style={{ width: "26%", color: theme.secondary }}
              >
                {t.objective}
              </td>
              <td className="pb-3">{info.objective}</td>
            </tr>
          )}

          <tr>
            <td
              className="fw-bold align-top text-nowrap pe-4 pb-3"
              style={{ width: "26%", color: theme.secondary }}
            >
              {t.experience}
            </td>
            <td className="pb-3">
              {resume.experiences?.length ? (
                resume.experiences.map((exp, idx) => (
                  <div
                    key={idx}
                    className="mb-2 ps-2"
                    style={{ borderLeft: `2px solid ${theme.line}` }}
                  >
                    <div className="fw-bold" style={{ color: theme.primary }}>
                      {exp.position}
                    </div>
                    <div className="small fw-semibold" style={{ color: theme.secondary }}>
                      {exp.company}
                    </div>
                    {(exp.started || exp.ended) && (
                      <div className="small opacity-75">
                        {exp.started} – {exp.ended}
                      </div>
                    )}
                    {exp.jobDesc && <div className="small mt-1">{exp.jobDesc}</div>}
                  </div>
                ))
              ) : (
                <div>{t.fresher}</div>
              )}
            </td>
          </tr>

          {resume.projects?.length > 0 && (
            <tr>
              <td
                className="fw-bold align-top text-nowrap pe-4 pb-3"
                style={{ width: "26%", color: theme.secondary }}
              >
                {t.projects}
              </td>
              <td className="pb-3">
                {resume.projects.map((proj, idx) => (
                  <div
                    key={idx}
                    className="mb-2 ps-2"
                    style={{ borderLeft: `2px solid ${theme.line}` }}
                  >
                    <div className="fw-bold" style={{ color: theme.primary }}>
                      {proj.title}{" "}
                      {proj.tech && (
                        <span className="small fw-normal opacity-75">({proj.tech})</span>
                      )}
                    </div>
                    {proj.description && <div className="small mt-1">{proj.description}</div>}
                  </div>
                ))}
              </td>
            </tr>
          )}

          {resume.certificates?.length > 0 && (
  <tr>
    <td
      className="fw-bold align-top text-nowrap pe-4 pb-3"
      style={{ width: "26%", color: theme.secondary }}
    >
      {t.certificates}
    </td>
    <td className="pb-3">
      {resume.certificates.map((cert, idx) => (
        <div
          key={idx}
          className="mb-2 ps-2"
          style={{ borderLeft: `2px solid ${theme.line}` }}
        >
          <div className="fw-bold" style={{ color: theme.primary }}>
            {cert.title}{" "}
            {cert.year && <span className="small fw-normal opacity-75">({cert.year})</span>}
          </div>
          {cert.issuer && <div className="small">{cert.issuer}</div>}
        </div>
      ))}
    </td>
  </tr>
)}

          <tr>
            <td
              className="fw-bold align-top text-nowrap pe-4 pb-3"
              style={{ width: "26%", color: theme.secondary }}
            >
              {t.education}
            </td>
            <td className="pb-3">
              {resume.educations?.length ? (
                resume.educations.map((edu, idx) => (
                  <div
                    key={idx}
                    className="mb-2 ps-2"
                    style={{ borderLeft: `2px solid ${theme.line}` }}
                  >
                    <div className="fw-bold" style={{ color: theme.primary }}>
                      {edu.course}
                    </div>
                    <div className="small">{edu.institute}</div>
                    {(edu.started || edu.ended) && (
                      <div className="small opacity-75">
                        {edu.started} – {edu.ended}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div>{t.noEducation}</div>
              )}
            </td>
          </tr>

          <tr>
            <td
              className="fw-bold align-top text-nowrap pe-4 pb-3"
              style={{ width: "26%", color: theme.secondary }}
            >
              {t.skills}
            </td>
            <td className="pb-3">
              {resume.skills?.length ? (
                <div className="d-flex flex-wrap gap-1">
                  {resume.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="badge fw-normal px-2 py-1"
                      style={{
                        backgroundColor: theme.badgeBg,
                        color: theme.badgeText,
                        border: `1px solid ${theme.line}`,
                        fontSize: "10.5pt",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <div>{t.noSkills}</div>
              )}
            </td>
          </tr>

          <tr>
            <td
              className="fw-bold align-top text-nowrap pe-4 pb-3"
              style={{ width: "26%", color: theme.secondary }}
            >
              {t.personalDetails}
            </td>
            <td className="pb-3">
              <table className="small">
                <tbody>
                  <tr>
                    <td className="pe-3">{t.dob}</td>
                    <td>: {info.dob}</td>
                  </tr>
                  <tr>
                    <td className="pe-3">{t.gender}</td>
                    <td>: {info.gender}</td>
                  </tr>
                  <tr>
                    <td className="pe-3">{t.religion}</td>
                    <td>: {info.religion}</td>
                  </tr>
                  <tr>
                    <td className="pe-3">{t.nationality}</td>
                    <td>: {info.nationality}</td>
                  </tr>
                  <tr>
                    <td className="pe-3">{t.maritalStatus}</td>
                    <td>: {info.maritalStatus}</td>
                  </tr>
                  <tr>
                    <td className="pe-3">{t.hobbies}</td>
                    <td>: {info.hobbies}</td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>

          <tr>
            <td
              className="fw-bold align-top text-nowrap pe-4 pb-3"
              style={{ width: "26%", color: theme.secondary }}
            >
              {t.languages}
            </td>
            <td className="pb-3">{info.languages}</td>
          </tr>

          <tr>
            <td
              className="fw-bold align-top text-nowrap pe-4 pb-3"
              style={{ width: "26%", color: theme.secondary }}
            >
              {t.declaration}
            </td>
            <td className="pb-3 small">{resume.declaration || t.defaultDeclaration}</td>
          </tr>
        </tbody>
      </table>

      <div
        className="d-flex justify-content-between px-2 pt-2 mt-2 small"
        style={{ borderTop: `1px solid ${theme.line}` }}
      >
        <div>
          {t.date} : {formattedDate}
        </div>
        <div className="fw-bold" style={{ color: theme.primary }}>
          {info.fullName}
        </div>
      </div>
    </div>
  );
}