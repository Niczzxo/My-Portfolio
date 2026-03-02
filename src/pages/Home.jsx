import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import About from "../components/About"
import Service from "../components/Service"
import ProjectPreview from "../components/ProjectPreview"
import Skill from "../components/Skill"
import Contact from "../components/Contact"


export default function Home() {
  return (
    <main>
        <Navbar />
      <Hero />
      <About />
      <Service />
      <ProjectPreview />
      <Skill />
      <Contact />
    </main>
  )
}