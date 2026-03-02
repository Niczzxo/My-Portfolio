import { useState, useEffect, useRef } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import {
  Home,
  User,
  Briefcase,
  Folder,
  Code,
  Mail
} from "lucide-react"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [isHero, setIsHero] = useState(true)

  const navRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()

  /* Click Outside */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpen(false)
      }
    }

    window.addEventListener("click", handleClickOutside)
    return () => window.removeEventListener("click", handleClickOutside)
  }, [])

  /* Hero Section Detection (only if home page) */
  useEffect(() => {
    if (location.pathname !== "/") {
      setIsHero(false)
      return
    }

    const heroSection = document.getElementById("container-hero")
    if (!heroSection) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHero(entry.isIntersecting)
      },
      { threshold: 0.4 }
    )

    observer.observe(heroSection)

    return () => observer.disconnect()
  }, [location.pathname])

  /* Navigation Handler */
  const handleNavClick = (sectionId) => {
    setOpen(false)

    if (location.pathname !== "/") {
      navigate("/")
      setTimeout(() => {
        const section = document.getElementById(sectionId)
        section?.scrollIntoView({ behavior: "smooth" })
      }, 300)
    } else {
      const section = document.getElementById(sectionId)
      section?.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header className="nav-wrapper">
      <nav
        ref={navRef}
        className={`nav-pill ${!isHero ? "scrolled" : ""}`}
      >
        <h1
          className="nav-logo"
          onClick={() => handleNavClick("container-hero")}
          style={{ cursor: "pointer" }}
        >
          Riyazul
        </h1>

        <div className={`nav-links ${open ? "active" : ""}`}>
          <button onClick={() => handleNavClick("container-hero")}>
            <Home size={18} /> Home
          </button>

          <button onClick={() => handleNavClick("about")}>
            <User size={18} /> About
          </button>

          <button onClick={() => handleNavClick("service")}>
            <Briefcase size={18} /> Service
          </button>

          <button onClick={() => handleNavClick("project")}>
            <Folder size={18} /> Project
          </button>

          <button onClick={() => handleNavClick("skill")}>
            <Code size={18} /> Skill
          </button>

          <button onClick={() => handleNavClick("contact")}>
            <Mail size={18} /> Contact
          </button>
        </div>

        <div
          className="menu-btn"
          onClick={(e) => {
            e.stopPropagation()
            setOpen(!open)
          }}
        >
          ☰
        </div>
      </nav>
    </header>
  )
}