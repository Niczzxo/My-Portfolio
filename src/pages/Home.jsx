import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import About from "../components/About"
import Service from "../components/Service"
import ProjectPreview from "../components/ProjectPreview"
import Skill from "../components/Skill"
import Contact from "../components/Contact"
import Resume from "../components/Resume"

export default function Home({ loading }) {
  return (
    <main className={loading ? "" : "hero-content-delay"}>
      <Hero />
      {!loading && (
        <>
          <About />
          <Service />
          <ProjectPreview />
          <Skill />
          <Resume />
          <Contact />
        </>
      )}
    </main>
  );
}
