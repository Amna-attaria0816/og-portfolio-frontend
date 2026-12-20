import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiDownload } from "react-icons/fi";
import { profile } from "../data";

function useTyping(words) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    const t = setTimeout(() => {
      if (!del) {
        setText(word.slice(0, text.length + 1));
        if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1200);
      } else {
        setText(word.slice(0, text.length - 1));
        if (text.length === 0) { setDel(false); setI(i + 1); }
      }
    }, del ? 40 : 80);
    return () => clearTimeout(t);
  }, [text, del, i, words]);
  return text;
}

function Avatar() {
  const [ok, setOk] = useState(true);
  return (
    <motion.div className="avatar" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
      transition={{ opacity: { duration: 0.8 }, scale: { duration: 0.8 }, y: { repeat: Infinity, duration: 5, ease: "easeInOut" } }}>
      <div className="ring">
        {ok ? <img src={profile.photo} alt={profile.name} onError={() => setOk(false)} /> : <span>AA</span>}
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const typed = useTyping(profile.roles);
  const letters = profile.name.toUpperCase().split("");
  return (
    <section id="home" className="hero">
      <div className="blob b1" /><div className="blob b2" />
      <div className="hero-text">
        <p className="hello">Hi, I'm</p>
        <h1 className="big-name" aria-label={profile.name}>
          {letters.map((ch, idx) => (
            <motion.span key={idx} className="letter"
              initial={{ y: 90, opacity: 0, rotate: 8 }} animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{ delay: 0.15 + idx * 0.05, type: "spring", stiffness: 140, damping: 14 }}
              whileHover={{ y: -14, color: "#ff86c8" }}>
              {ch === " " ? "\u00A0" : ch}
            </motion.span>
          ))}
        </h1>
        <p className="typed">{typed}<i className="caret" /></p>
        <motion.p className="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>{profile.intro}</motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }}>
          <div className="cta">
            <a className="btn primary" href={profile.cv} download="Amna_Asif_CV.pdf"><FiDownload /> Download CV</a>
            <a className="btn ghost" href="#projects">See my work</a>
          </div>
          <div className="pills">
            <a href={profile.github} target="_blank" rel="noopener noreferrer"><FiGithub /> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin /> LinkedIn</a>
            <a href={`mailto:${profile.email}`}><FiMail /> Email me</a>
          </div>
        </motion.div>
      </div>
      <Avatar />
    </section>
  );
}
