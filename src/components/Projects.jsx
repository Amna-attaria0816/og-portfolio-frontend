import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import Reveal from "./Reveal";
import { getProjects, countProjectClick } from "../api";
import { fallbackProjects } from "../data";

// makes "mysite.vercel.app" work as a real link
const fix = (u) => (u ? (/^https?:\/\//i.test(u) ? u : `https://${u}`) : "");

function Card({ p }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const live = fix(p.live);
  const code = fix(p.github);
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -8, y: ((e.clientX - r.left) / r.width - 0.5) * 8 });
  };
  return (
    <motion.article className="card" onMouseMove={onMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }} transition={{ type: "spring", stiffness: 200, damping: 18 }}
      style={{ transformPerspective: 800 }}>
      {p.badge && <span className="badge">{p.badge}</span>}
      {p.image && <img src={p.image} alt={p.title} loading="lazy" />}
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <ul className="tags">{(p.tags || []).map((t) => <li key={t}>{t}</li>)}</ul>
      <div className="links">
        {live ? (
          // the whole card is clickable through this link (see .stretch in CSS)
          <a className="stretch" href={live} target="_blank" rel="noopener noreferrer" onClick={() => countProjectClick(p._id)}>
            <FiExternalLink /> Open live project
          </a>
        ) : <span className="soon">Live link coming soon</span>}
        {code && (
          <a className="code" href={code} target="_blank" rel="noopener noreferrer" onClick={() => countProjectClick(p._id)}>
            <FiGithub /> Code
          </a>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState(fallbackProjects);
  useEffect(() => {
    getProjects().then((d) => d.length && setProjects(d)).catch(() => {});
  }, []);
  return (
    <section id="projects" className="section">
      <Reveal><h2>Technical projects</h2></Reveal>
      <div className="cards">
        {projects.map((p, i) => (
          <Reveal key={p._id} delay={i * 0.08}><Card p={p} /></Reveal>
        ))}
      </div>
    </section>
  );
}
