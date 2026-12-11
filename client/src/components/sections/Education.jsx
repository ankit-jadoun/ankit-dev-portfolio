import { BookOpen as FiBookOpen } from "lucide-react";
import { education } from "../../data/portfolio.js";
import Reveal from "../common/Reveal.jsx";
import SectionHeading from "../common/SectionHeading.jsx";

export default function Education() {
  return (
    <section className="section-shell education-section" id="education" aria-labelledby="education-title">
      <div className="container education-layout">
        <Reveal><SectionHeading id="education-title" eyebrow="A little background" title={<>Curiosity is a <span>good teacher.</span></>} copy="The foundations behind the work, with room for the next chapter." /></Reveal>
        <div className="education-list">
          {education.map((item, index) => (
            <Reveal key={item.degree} delay={index * 0.08}>
              <article className="education-card"><div className="education-icon"><FiBookOpen /></div><div className="education-copy"><span className="education-year">{item.year}</span><h3>{item.degree}</h3>{item.subject && <p>{item.subject}</p>}<span className="education-school">{item.school}</span></div><span className="education-number">0{index + 1}</span></article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
