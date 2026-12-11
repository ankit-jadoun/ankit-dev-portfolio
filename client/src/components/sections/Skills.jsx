import { ArrowUpRight as FiArrowUpRight, Monitor as FiMonitor, Server as FiServer, Database as FiDatabase, Wrench as FiTool } from "lucide-react";
import { skills } from "../../data/portfolio.js";
import Reveal from "../common/Reveal.jsx";
import SectionHeading from "../common/SectionHeading.jsx";

const icons = [FiMonitor, FiServer, FiDatabase, FiTool];
export default function Skills() {
  return (
    <section className="section-shell skills-section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <Reveal><SectionHeading id="skills-title" eyebrow="What I work with" title={<>A toolkit for <span>building well.</span></>} copy="The right tool for the problem, and a little curiosity to make it better." /></Reveal>
        <div className="skills-grid">
          {skills.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.07}>
              <article className="skill-card">
                <div className="skill-card-top"><span className={"skill-symbol symbol-" + index}>{(() => { const Icon = icons[index]; return <Icon aria-hidden="true" />; })()}</span><span className="skill-index">0{index + 1}</span></div>
                <h3>{group.category}</h3>
                <div className="skill-tags">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
                <a href="#contact" className="skill-card-link" aria-label={"Discuss " + group.category}><FiArrowUpRight /></a>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal><div className="skills-note"><span className="note-mark">✦</span><p>Always learning. Currently exploring <b>accessibility patterns</b> and <b>better ways to ship.</b></p><a href="#contact">Let’s talk <FiArrowUpRight /></a></div></Reveal>
      </div>
    </section>
  );
}
