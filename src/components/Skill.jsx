import { useEffect, useRef, useState } from "react"

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaFigma
} from "react-icons/fa"

import {
  SiTailwindcss,
  SiTypescript,
  SiNextdotjs,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiGraphql,
  SiFirebase,
  SiNetlify,
  SiPostman,
  SiExpress,
  SiVercel
} from "react-icons/si"

export default function Skill() {

  const sectionRef = useRef(null)
  const [animate, setAnimate] = useState(false)

  // Intersection Animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.25 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const frontend = [
    { name: "HTML5", icon: <FaHtml5 color="#E44D26" />, level: 95 },
    { name: "CSS3", icon: <FaCss3Alt color="#1572B6" />, level: 90 },
    { name: "JavaScript", icon: <FaJs color="#F7DF1E" />, level: 85 },
    { name: "React", icon: <FaReact color="#61DAFB" />, level: 85 },
    { name: "Tailwind", icon: <SiTailwindcss color="#38BDF8" />, level: 80 },
    { name: "TypeScript", icon: <SiTypescript color="#3178C6" />, level: 75 },
    { name: "Next.JS", icon: <SiNextdotjs color="#ffffff" />, level: 75 },
  ]

  const backend = [
    { name: "Node.js", icon: <FaNodeJs color="#339933" />, level: 85 },
    { name: "Express", icon: <SiExpress color="#ffffff" />, level: 80 },
    { name: "MongoDB", icon: <SiMongodb color="#47A248" />, level: 75 },
    { name: "MySQL", icon: <SiMysql color="#4479A1" />, level: 70 },
    { name: "PostgreSQL", icon: <SiPostgresql color="#336791" />, level: 70 },
    { name: "GraphQL APIs", icon: <SiGraphql color="#E10098" />, level: 70 },
    { name: "REST APIs", icon: <SiExpress color="#ffffff" />, level: 75 },
  ]

  const tools = [
    { name: "Git", icon: <FaGitAlt color="#F05032" />, level: 90 },
    { name: "GitHub", icon: <FaGithub color="#ffffff" />, level: 85 },
    { name: "Postman", icon: <SiPostman color="#FF6C37" />, level: 80 },
    { name: "Vercel", icon: <SiVercel color="#ffffff" />, level: 85 },
    { name: "Firebase", icon: <SiFirebase color="#FFCA28" />, level: 75 },
    { name: "Netlify", icon: <SiNetlify color="#00C7B7" />, level: 75 },
    { name: "Figma", icon: <FaFigma color="#F24E1E" />, level: 80 },
  ]

  const renderSkills = (skills) =>
    skills.map((skill, index) => (
      <div
        className="skill-item"
        key={skill.name}
        style={{
          animationDelay: `${index * 0.1}s`
        }}
      >
        <div className="skill-left">
          <div className="icon">{skill.icon}</div>
          <span>{skill.name}</span>
          <span className="percent">{skill.level}%</span>
        </div>

        <div className="progress">
          <div
            className="progress-bar"
            style={{
              width: animate ? `${skill.level}%` : "0%"
            }}
          />
        </div>
      </div>
    ))

  return (
    <section id="skill" className="skill-section" ref={sectionRef}>

      <h2 className="skill-title">
        Skills <span>Overview</span>
      </h2>

      <p className="skill-subtitle">
        The technologies that power my development
      </p>

      <div className="skill-underline"></div>

      <div className="skill-grid">

        <div className="skill-card">
          <h3>Frontend Development</h3>
          {renderSkills(frontend)}
        </div>

        <div className="skill-card">
          <h3>Backend Development</h3>
          {renderSkills(backend)}
        </div>

        <div className="skill-card">
          <h3>Tools & Technologies</h3>
          {renderSkills(tools)}
        </div>

      </div>

    </section>
  )
}
