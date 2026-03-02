import projectImg from "../assets/image.png"

export default function Project() {

  const projects = [
    {
      title: "Calculator",
      desc: "Calculator that has a display like on ios, this project is very simple",
      tech: ["HTML", "CSS", "JavaScript"],
      live: "https://your-live-link.com",
      github: "https://github.com/yourusername/calculator"
    },
    {
      title: "Portfolio Website",
      desc: "Responsive personal portfolio built using React and Tailwind",
      tech: ["React", "Tailwind", "Vite"],
      live: "https://your-portfolio-link.com",
      github: "https://github.com/yourusername/portfolio"
    },
    {
      title: "Portfolio Website",
      desc: "Responsive personal portfolio built using React and Tailwind",
      tech: ["React", "Tailwind", "Vite"],
      live: "https://your-portfolio-link.com",
      github: "https://github.com/yourusername/portfolio"
    },
    {
      title: "Portfolio Website",
      desc: "Responsive personal portfolio built using React and Tailwind",
      tech: ["React", "Tailwind", "Vite"],
      live: "https://your-portfolio-link.com",
      github: "https://github.com/yourusername/portfolio"
    },
        {
      title: "Portfolio Website",
      desc: "Responsive personal portfolio built using React and Tailwind",
      tech: ["React", "Tailwind", "Vite"],
      live: "https://your-portfolio-link.com",
      github: "https://github.com/yourusername/portfolio"
    },
        {
      title: "Portfolio Website",
      desc: "Responsive personal portfolio built using React and Tailwind",
      tech: ["React", "Tailwind", "Vite"],
      live: "https://your-portfolio-link.com",
      github: "https://github.com/yourusername/portfolio"
    }
  ]

  return (
    <section id="project">
      <div className="content-p">
        <h1 className="t-p">All Projects</h1>

        <div className="container-p">

          {projects.map((project, index) => (
            <div className="b-p" key={index}>

              {/* Image + Overlay */}
              <div className="project-img">
                <img src={projectImg} alt={project.title} />

                <div className="project-overlay">
                  <a href={project.live} target="_blank" rel="noopener noreferrer">
                    Live Demo
                  </a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </div>
              </div>

              {/* Description */}
              <div className="des-p">
                <h1>{project.title}</h1>
                <p>{project.desc}</p>

                <div className="category-p">
                  {project.tech.map((item, i) => (
                    <div className="p" key={i}>{item}</div>
                  ))}
                </div>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}