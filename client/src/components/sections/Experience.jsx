import { ArrowUpRight as FiArrowUpRight } from "lucide-react";
import { experience } from "../../data/portfolio.js";
import Reveal from "../common/Reveal.jsx";
import SectionHeading from "../common/SectionHeading.jsx";

export default function Experience() {
  return (
    <section className="section-shell experience-section" id="experience" aria-labelledby="experience-title">
      <div className="container experience-layout">
        <Reveal><SectionHeading id="experience-title" eyebrow="The journey so far" title={<>Learning by <span>making.</span></>} copy="A growing practice shaped by people, products, and problems worth solving." /></Reveal>
        <div className="timeline">
          {experience.map((item, index) => (
            <Reveal key={item.role} delay={index * 0.1}>
              <article className="timeline-card">
                <div className="timeline-marker"><span /></div>
                <div className="timeline-head"><div><div className="timeline-meta"><span className="timeline-period">{item.period}</span>{item.duration && <span className="timeline-duration">{item.duration}</span>}</div><h3>{item.role}</h3><p className="timeline-company">{item.company}</p></div><FiArrowUpRight aria-hidden="true" /></div>
                <p className="timeline-description">{item.description}</p>
                <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              </article>
            </Reveal>
          ))}
          <div className="timeline-future"><span>AND STILL GROWING</span><span className="future-line" /></div>
        </div>
      </div>
    </section>
  );
}
