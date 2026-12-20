import Reveal from "./Reveal";
import { education } from "../data";

export default function Education() {
  return (
    <section id="education" className="section">
      <Reveal><h2>Education</h2></Reveal>
      <div className="timeline">
        {education.map((e, i) => (
          <Reveal key={e.title} delay={i * 0.08}>
            <div className="t-item">
              <h3>{e.title}</h3>
              <p>{e.place}</p>
              <span>{e.when}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
