import heroVideo from "../assets/Ssstik.Io 1767712627698 Preview(1).webm";
import { ReactTyped } from "react-typed";

export default function Hero() {
  return (
    <section id="container-hero">
      <div className="hero">
        <div className="content">
          <div className="hero-profile">
            <div className="teks-hero">
              <h4>Welcome</h4>
              <h1 className="gelombang">Hello Everyone I'm Riyazul Islam</h1>
              {/* আপনার বাকি কোডগুলো এখানে আগের মতোই থাকবে... */}
              <div className="subheading-hero">
                  <h2>
                    <ReactTyped
                      strings={["Web Developer", "Front-end Developer", "Freelancer"]}
                      typeSpeed={50}
                      backSpeed={30}
                      loop
                    />
                  </h2>
                  <p className="p-h">I am a web developer focused on building modern, responsive, and efficient websites.</p>
              </div>
              {/* বাকি বাটন এবং আইকনগুলো আগের মতোই রাখুন */}
              <div className="b-keren">
                  <div className="b-hero"><h1>40+</h1><p>Project Completed</p></div>
                  <div className="b-hero"><h1>7+</h1><p>Months Experience</p></div>
                  <div className="b-hero"><h1>2+</h1><p>Happy Clients</p></div>
              </div>
              <div className="buttons-h">
                <button className="b-1h" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                  Hire Me <i className="fas fa-arrow-right"></i>
                </button>
                <a href="/cv.pdf" download className="b-2h">Download CV <i className="fas fa-download"></i></a>
              </div>
            </div>

            <div className="image-hero">
                <video src={heroVideo} muted loop autoPlay playsInline />
                <div className="mengambang1"><h4>Responsive</h4></div>
                <div className="mengambang3"><h4>Clean code</h4></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}