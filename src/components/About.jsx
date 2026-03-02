import aboutVideo from "../assets/Ssstik.Io 1767712627698 Preview(1).webm"

export default function About() {
  return (
    <section id="about">

      <div className="about-container">

        {/* LEFT SIDE — VIDEO */}
        <div className="about-left">

          <div className="about-video-card">

            <div className="experience-badge">
              7+ <br /> Months Experience
            </div>

            <video
              src={aboutVideo}
              muted
              loop
              autoPlay
              playsInline
            />

          </div>

        </div>

        {/* RIGHT SIDE — ABOUT + TIMELINE */}
        <div className="about-right">

          <h1 className="about-title">About me</h1>

          <div className="timeline">

            <div className="timeline-item">
              <div className="timeline-dot blue"></div>
              <div className="timeline-text">
                <div className="timeline-head">
                  <h3>Aspiring MERN Stack Developer</h3>
                  <span>2024 - Present</span>
                </div>
                <p>
                  Passionate about building scalable web applications.
                  Built multiple full-stack projects using React,
                  Node.js, Express and MongoDB.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot purple"></div>
              <div className="timeline-text">
                <div className="timeline-head">
                  <h3>Full-Stack Development Journey</h3>
                  <span>2023 - 2024</span>
                </div>
                <p>
                  Dedicated learning and mastering the MERN stack.
                  Completed practical projects to bridge the gap
                  between theory and real-world application.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot pink"></div>
              <div className="timeline-text">
                <div className="timeline-head">
                  <h3>BBA (Honors) in Management</h3>
                  <span>Ongoing</span>
                </div>
                <p>
                  Currently pursuing Bachelor of Business Administration.
                  Developing strong communication and analytical skills.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  )
}
