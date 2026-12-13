import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import A4ResumeSheet from "../components/A4ResumeSheet";
import api from "../api";

export default function ResumeView() {
  const { slug } = useParams();
  const sheetRef = useRef(null);
  const [resume, setResume] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/resumes/public/${slug}`)
      .then(({ data }) => setResume(data))
      .catch(() => setError("Resume not found"));
  }, [slug]);

  const handleDownloadPdf = async () => {
    if (!sheetRef.current || !resume) return;
    const canvas = await html2canvas(sheetRef.current, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${resume.personalInfo?.fullName || "Resume"} - ${resume.resumeTitle}.pdf`);
  };

  if (error) return <div className="text-center py-5">{error}</div>;
  if (!resume) return <div className="text-center py-5">Loading resume...</div>;

  const shareUrl = window.location.href;

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `url(/assets/images/tiles/${resume.background || "tile1.png"})`,
        backgroundAttachment: "fixed",
        paddingBottom: "2rem",
      }}
    >
      <div className="w-100 py-2 bg-dark d-flex justify-content-center gap-3 mb-3 no-print">
        <a
          href={`https://wa.me/?text=${encodeURIComponent(shareUrl)}`}
          target="_blank"
          rel="noreferrer"
          className="btn btn-light btn-sm"
        >
          <i className="bi bi-whatsapp"></i> Share
        </a>
        <button className="btn btn-light btn-sm" onClick={() => window.print()}>
          <i className="bi bi-printer"></i> Print
        </button>
        <button className="btn btn-light btn-sm" onClick={handleDownloadPdf}>
          <i className="bi bi-file-earmark-pdf"></i> Download PDF
        </button>
      </div>

      <A4ResumeSheet resume={resume} sheetRef={sheetRef} />
    </div>
  );
}
