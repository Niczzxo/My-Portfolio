import { useState, useEffect } from "react";
import { FileText, QrCode, Printer, Download } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import html2pdf from "html2pdf.js";

import resumeData from "./data/resumeData";
import ResumeTemplate from "../pages/ResumeTemplate";

export default function Resume() {

  const [open, setOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  /* ================= PRINT ================= */
  const handlePrint = () => {
    window.print();
  };

  /* ================= DOWNLOAD PDF ================= */
  const downloadPDF = () => {
    const element = document.querySelector(".modern-cv");

    const opt = {
      margin: 0,
      filename: "Riyazul_Islam_Resume.pdf",
      image: { type: "jpeg", quality: 1 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "px", format: "a4", orientation: "portrait" }
    };

    html2pdf().set(opt).from(element).save();
  };

  /* ================= ANIMATED COUNTER ================= */
  const useCounter = (end, duration = 1500) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let start = 0;
      const increment = end / (duration / 16);

      const counter = setInterval(() => {
        start += increment;
        if (start >= end) {
          clearInterval(counter);
          setCount(end);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(counter);
    }, [end, duration]);

    return count;
  };

  const years = useCounter(2);
  const projects = useCounter(30);
  const skills = useCounter(9);
  const clients = useCounter(20);

  /* ================= CURSOR GLOW ================= */
  useEffect(() => {
    const cursor = document.createElement("div");
    cursor.className = "glow-cursor";
    document.body.appendChild(cursor);

    const move = (e) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
      document.body.removeChild(cursor);
    };
  }, []);

  return (
    <section className="resume-section">

      {/* ================= HEADER ================= */}
      <h1 className="resume-title">
        My <span>Resume</span>
      </h1>

      <p className="resume-sub">
        View my digital resume to learn more about my experience and skills.
      </p>

      {/* ================= MAIN CARD ================= */}
      <div className="resume-main-card">

        <div className="resume-icon-box">
          <FileText size={36} />
        </div>

        <div className="resume-info">
          <h3>{resumeData.name}</h3>
          <p>{resumeData.role}</p>

          <div className="resume-buttons">
            <button onClick={() => setOpen(true)}>
              <FileText size={14}/> Digital Resume
            </button>

            <button onClick={() => setQrOpen(true)}>
              <QrCode size={14}/> Scan QR Code
            </button>
          </div>
        </div>

      </div>

      {/* ================= QUICK HIGHLIGHTS ================= */}
      <div className="quick-highlight">
        <h3>Quick Highlights</h3>

        <div className="highlight-grid">
          <div>
            <h4>{years}+</h4>
            <span>Years Experience</span>
          </div>

          <div>
            <h4>{projects}+</h4>
            <span>Projects</span>
          </div>

          <div>
            <h4>{skills}+</h4>
            <span>Skills</span>
          </div>

          <div>
            <h4>{clients}+</h4>
            <span>Happy Clients</span>
          </div>
        </div>
      </div>

      {/* ================= DIGITAL RESUME MODAL ================= */}
      {open && (
        <div className="resume-modal">
          <div className="resume-modal-box">

            <div className="modal-header">
              <span>Digital Resume</span>

              <div>
                <button onClick={handlePrint}>
                  <Printer size={14}/> Print
                </button>

                <button onClick={downloadPDF}>
                  <Download size={14}/> Download
                </button>

                <button onClick={() => setOpen(false)}>✕</button>
              </div>
            </div>

            <div className="modal-body">
              <ResumeTemplate data={resumeData} />
            </div>

          </div>
        </div>
      )}

      {/* ================= QR MODAL ================= */}
      {qrOpen && (
        <div className="resume-modal">
          <div className="resume-modal-box" style={{ textAlign: "center" }}>

            <div className="modal-header">
              <span>Scan Resume QR</span>
              <button onClick={() => setQrOpen(false)}>✕</button>
            </div>

            <div style={{ padding: "50px" }}>
              <QRCodeCanvas
                value={window.location.href}
                size={220}
              />

              <p style={{ marginTop: "20px" }}>
                Scan to view my digital resume
              </p>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
