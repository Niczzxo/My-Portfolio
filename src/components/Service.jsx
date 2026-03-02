export default function Service() {

  const services = [
    {
      icon: "fa-code",
      title: "Web Development",
      desc: "Crafting high-performance, responsive, and SEO-friendly websites using the latest frameworks.",
      tags: ["React", "Next.js", "Deployment"]
    },
    {
      icon: "fa-pen-nib",
      title: "UI/UX Designer",
      desc: "Designing intuitive and visually stunning user interfaces for web and mobile apps.",
      tags: ["Figma", "Canva", "Elementor"]
    },
    {
      icon: "fa-laptop",
      title: "IT Support",
      desc: "Providing expert technical support and hardware troubleshooting.",
      tags: ["Repair", "Upgrade", "Hardware"]
    },
    {
      icon: "fa-shield-alt",
      title: "Cyber Security",
      desc: "Protecting digital assets with advanced security solutions.",
      tags: ["Protect", "Network", "Security"]
    }
  ]

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    e.currentTarget.style.setProperty("--x", `${x}px`)
    e.currentTarget.style.setProperty("--y", `${y}px`)
  }

  return (
    <section id="service">
      <div className="content-s">
        <h1 className="t-s">My Services</h1>

        <div className="container-s">
          {services.map((service, index) => (
            <div
              key={index}
              className="b-s"
              onMouseMove={handleMouseMove}
            >
              <div className="i-s">
                <i className={`fas ${service.icon}`}></i>
              </div>

              <h1>{service.title}</h1>
              <p>{service.desc}</p>

              <div className="category-s">
                {service.tags.map((tag, i) => (
                  <div key={i} className="c">{tag}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}