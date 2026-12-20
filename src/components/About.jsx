import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import Reveal from "./Reveal";
import { profile, strengths, interests } from "../data";

function Counter({ to }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let cur = 0;
    const id = setInterval(() => {
      cur += 1;
      setN(cur);
      if (cur >= to) clearInterval(id);
    }, 140);
    return () => clearInterval(id);
  }, [inView, to]);
  return <span ref={ref}>{n}</span>;
}

export default function About() {
  return (
    <section id="about" className="section">
      <Reveal><h2>About me</h2></Reveal>
      <div className="about-grid">
        <Reveal>
          <p className="about-text">{profile.about}</p>
          <p className="langs">Languages: {profile.languages.join(", ")}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="stats2">
            {profile.stats.map((s) => (
              <div key={s.label} className="stat2">
                <strong>{s.count ? <Counter to={s.count} /> : s.text}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <div className="two-col">
        <Reveal>
          <h3 className="h3">Key strengths</h3>
          <ul className="plain">
            {strengths.map(([t, d]) => <li key={t}><b>{t}:</b> {d}</li>)}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="h3">Interests</h3>
          <ul className="plain">{interests.map((i) => <li key={i}>{i}</li>)}</ul>
        </Reveal>
      </div>
    </section>
  );
}
