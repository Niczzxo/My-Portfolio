import heroVideo from "../assets/Ssstik.Io 1767712627698 Preview(1).webm"
import { ReactTyped } from "react-typed"

export default function Hero() {
  return (
    <section id="container-hero">
      <div className="hero">
        <div className="content">
          <div className="hero-profile">

            <div className="teks-hero">
              <h4>Welcome</h4>

              <h1 className="gelombang">
                Hello Everyone I'm Riyazul Islam
              </h1>

              <div className="subheading-hero">

                <h2>
                  <ReactTyped
                    strings={[
                      "Web Developer",
                      "UI/UX Designer",
                      "Freelancer"
                    ]}
                    typeSpeed={50}
                    backSpeed={30}
                    loop
                  />
                </h2>

                <p className="p-h">
                  I am a web developer focused on building modern,
                  responsive, and efficient websites.
                </p>

              </div>

              <div className="b-keren">
                <div className="b-hero">
                  <h1>40+</h1>
                  <p>Project Completed</p>
                </div>

                <div className="b-hero">
                  <h1>7+</h1>
                  <p>Months Experience</p>
                </div>

                <div className="b-hero">
                  <h1>2+</h1>
                  <p>Happy Clients</p>
                </div>
              </div>

              <div className="buttons-h">

                {/* Hire Me Button */}
                <button
                  className="b-1h"
                  onClick={() =>
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Hire Me <i className="fas fa-arrow-right"></i>
                </button>

                {/* Download CV */}
                <a
                  href="/cv.pdf"
                  download
                  className="b-2h"
                >
                  Download CV <i className="fas fa-download"></i>
                </a>

              </div>

              <div className="icons-h">
                <a href="#"><i className="fab fa-github"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
                <a href="#"><i className="fab fa-youtube"></i></a>
                <a href="#"><i className="fab fa-tiktok"></i></a>
              </div>
            </div>

            <div className="image-hero">
              <video
                src={heroVideo}
                muted
                loop
                autoPlay
                playsInline
                preload="metadata"
              />

              <div className="mengambang1">
                <i className="fas fa-mobile-screen-button"></i>
                <h4>Responsive</h4>
              </div>

              <div className="mengambang3">
                <i className="fas fa-code"></i>
                <h4>Clean code</h4>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}