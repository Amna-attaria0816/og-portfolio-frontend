import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { skillGroups } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal><h2>Technical toolset</h2></Reveal>
      <div className="groups">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.07}>
            <div className="group">
              <h3>{g.title}</h3>
              <div className="chips">
                {g.items.map((s) => (
                  <motion.span key={s} className="chip" whileHover={{ y: -4, scale: 1.06 }}>{s}</motion.span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
