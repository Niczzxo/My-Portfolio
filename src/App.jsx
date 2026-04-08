import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AllProjects from "./pages/AllProjects";
import Resume from "./components/Resume";
import IntroAnimation from "./components/IntroAnimation";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 4.5 second por loading false hobe
    const timer = setTimeout(() => {
      setLoading(false);
    }, 4500); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app-main">
      {loading ? (
        <IntroAnimation />
      ) : (
        <div className="site-content-show">
          <div className="back"></div>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<AllProjects />} />
            <Route path="/resume" element={<Resume />} />
          </Routes>
          <Footer />
        </div>
      )}
    </div>
  );
}

export default App;