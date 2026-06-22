import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import {
  about,
  coreSkills,
  experiences,
  floatingTech,
  navItems,
  profile,
  projects,
  skillGroups,
} from "./data/portfolio";

const observedSections = ["home", "about", "experience", "projects", "contact"];

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = observedSections
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.45 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-midnight text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid bg-[size:42px_42px] opacity-30" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-[radial-gradient(circle_at_top,_rgba(139,92,246,0.24),_transparent_55%)]" />
      <div className="pointer-events-none absolute left-[-12%] top-[10%] h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
      <div className="pointer-events-none absolute right-[-10%] top-[36%] h-80 w-80 rounded-full bg-violetGlow/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[12%] left-[20%] h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

      <Navbar
        navItems={navItems}
        activeSection={activeSection}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
        <Hero profile={profile} floatingTech={floatingTech} />
        <About about={about} />
        <Skills skillGroups={skillGroups} coreSkills={coreSkills} />
        <Experience experiences={experiences} />
        <Projects projects={projects} />
        <Contact />
      </motion.main>

      <Footer />
    </div>
  );
}
