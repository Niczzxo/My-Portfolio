export default function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Message Sent Successfully 🚀")
  }

  return (
    <section id="contact" className="contact-section">

      <div className="margin">
        <div className="content-c">

          {/* SECTION HEADER */}
          <div className="contact-header">
            <h1 className="main-title">
              Get <span>In Touch</span>
            </h1>
            <div className="contact-underline"></div>
          </div>

          <div className="container-c">

            {/* LEFT SIDE */}
            <div className="teks-c glass-card">

              <h2 className="left-heading">Let's Talk</h2>

              <p className="left-description">
                Have a project in mind or just want to say hi?
                I'm always open to discussing new projects,
                creative ideas or opportunities.
              </p>

              <div className="box-more">

                {/* LinkedIn */}
                <div className="box-c">
                  <i className="fab fa-linkedin-in"></i>
                  <div className="t">
                    <h4>LinkedIn</h4>
                    <span>linkedin.com/in/riyazul</span>
                  </div>
                </div>

                {/* Email */}
                <div className="box-c">
                  <i className="fas fa-envelope"></i>
                  <div className="t">
                    <h4>Email</h4>
                    <span>yourmail@gmail.com</span>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="box-c">
                  <i className="fab fa-whatsapp"></i>
                  <div className="t">
                    <h4>WhatsApp</h4>
                    <span>+880 1628 809794</span>
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="c-i glass-card">

              <form onSubmit={handleSubmit} className="contact-form">

                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                />

                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  required
                />

                <label>Message</label>
                <textarea
                  name="message"
                  placeholder="Write your message..."
                  required
                />

                <button type="submit" className="submit-btn">
                  Send Message
                </button>

              </form>

            </div>

          </div>
        </div>
      </div>

    </section>
  )
}
