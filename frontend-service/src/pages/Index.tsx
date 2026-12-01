import { useEffect } from "react";
import api from "../api/axiosInstance";
import Navbar from "../components/Navbar";
import Hero from "../components/public/Hero";
import About from "../About/About";
import Projects from "../components/public/Projects";
import Skills from "../components/public/Skills";
import Experience from "../components/public/Experience";
import Education from "../Education/Education";
import Certifications from "../Experience/Certifications";
import Achievements from "../components/public/Achievements";
import Contact from "../components/public/Contact";
import Footer from "../components/Footer";

const Index = () => {
  useEffect(() => {
    const trackPageView = async () => {
      try {
        await api.get('/content/projects');
      } catch (e) {
        // silently fail tracking
      }
    };
    trackPageView();
  }, []);

  return (
    <div className="min-h-screen bg-[#09090b] text-white selection:bg-indigo-500/30 font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Education />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
