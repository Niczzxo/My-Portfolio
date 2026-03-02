export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <h1 className="footer-logo">
            Riyazul <span>Islam</span>
          </h1>
          <p>
            Building modern and high-performance web experiences.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#about">About</a>
          <a href="#service">Service</a>
          <a href="#project">Project</a>
          <a href="#contact">Contact</a>
        </div>

        {/* SOCIAL */}
        <div className="footer-social">
          <h3>Connect</h3>
          <div className="social-icons">
            <a href="#"><i className="fab fa-github"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-linkedin"></i></a>
            <a href="#"><i className="fab fa-facebook"></i></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Riyazul Islam. All Rights Reserved.
      </div>

    </footer>
  );
}
