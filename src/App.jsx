import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { profile } from "./data";
import { trackVisit } from "./api";

export default function App() {
  const [pos, setPos] = useState({ x: -500, y: -500 });
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  useEffect(() => {
    trackVisit(); // saves every visit in MongoDB
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <>
      <motion.div className="progress" style={{ scaleX: bar }} />
      <div className="spotlight" style={{ background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(255,134,200,.13), transparent 70%)` }} />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Contact />
      </main>
      <footer className="footer">© {new Date().getFullYear()} {profile.name}. Built with React, Express and MongoDB.</footer>
    </>
  );
}
