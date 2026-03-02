import { Link } from "react-router-dom"
import projectImg from "../assets/image.png"

export default function ProjectPreview() {

  const projects = [
    {
      title: "Portfolio Website",
      desc: "Responsive personal portfolio built using React and Tailwind.",
      tech: ["React", "Tailwind", "Vite"],
      live: "#",
      github: "#"
    },
    {
      title: "Calculator",
      desc: "iOS style calculator built using vanilla JavaScript.",
      tech: ["HTML", "CSS", "JavaScript"],
      live: "#",
      github: "#"
    },
    {
      title: "Landing Page",
      desc: "Modern responsive landing page design.",
      tech: ["HTML", "CSS"],
      live: "#",
      github: "#"
    }
  ]

  return (
    <section id="project">
      <h1 className="t-p">Latest Project</h1>

      <div className="container-p">

        {projects.slice(0,6).map((project, i) => (
          <div className="b-p" key={i}>

            <div className="project-img">
              <img src={projectImg} alt={project.title} />

              <div className="project-overlay">
                <a href={project.live} target="_blank">Live Demo</a>
                <a href={project.github} target="_blank">GitHub</a>
              </div>
            </div>

            <div className="des-p">
              <h3>{project.title}</h3>
              <p className="project-desc">{project.desc}</p>

              <div className="category-p">
                {project.tech.map((item, index) => (
                  <span key={index} className="p">{item}</span>
                ))}
              </div>
            </div>

          </div>
        ))}

      </div>

      {/* Show More Button */}
      <div className="buttons-h" style={{ display: "flex", 
  justifyContent: "center", 
  marginTop: "2rem"  }}>
  <a href="/projects" className="b-1h">
    Show More Projects →
  </a>
</div>

    </section>
  )
}