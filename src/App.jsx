import { Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

import Home from "./pages/Home"
import AllProjects from "./pages/AllProjects"

function App() {
  return (
    <>
      <div className="back"></div>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<AllProjects />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App