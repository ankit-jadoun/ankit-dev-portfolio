import { ArrowUpRight as FiArrowUpRight, ExternalLink as FiExternalLink, Github as FiGithub } from "lucide-react";
import { projects } from "../../data/portfolio.js";
import Reveal from "../common/Reveal.jsx";
import SectionHeading from "../common/SectionHeading.jsx";

function ProjectArt({ project }) {
  return (
    <div className={"project-art art-" + project.tone}>
      <img className="project-preview-image" src={project.image} alt={`${project.title} application screenshot`} loading="lazy" decoding="async" />
      <span className="project-image-scrim" aria-hidden="true" />
      <div className="project-image-meta" aria-hidden="true"><span>{project.previewLabel}</span><span>{project.number}</span></div>
    </div>
  );
}

function ProjectAction({ href, label, Icon }) {
  const contents = <><Icon aria-hidden="true" /><span>{label}</span></>;
  if (!href) {
    return <span className="project-link-action is-unavailable" aria-disabled="true" title={`${label} URL not provided`}>{contents}</span>;
  }
  return <a className="project-link-action" href={href} target="_blank" rel="noreferrer">{contents}</a>;
}

export default function Projects() {
  return (
    <section className="section-shell projects-section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="projects-heading-row">
          <Reveal><SectionHeading id="projects-title" eyebrow="Selected projects" title={<>Full-stack work, <span>in practice.</span></>} copy="Three production-minded products built around workforce operations, commerce, and developer connections." /></Reveal>
          <Reveal delay={0.1}><span className="project-count"><b>03</b> / PROJECTS <i className="project-swipe-hint">SWIPE →</i></span></Reveal>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal key={project.number} delay={index % 2 ? 0.1 : 0}>
              <article className="project-card">
                <ProjectArt project={project} />
                <div className="project-info">
                  <div className="project-title-line">
                    <div><span className="project-category">{project.category}</span><h3>{project.title}</h3></div>
                    <span className="project-card-number">{project.number}</span>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <ul className="project-highlights">
                    {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                  <p className="project-engineering">{project.engineering}</p>
                  <div className="project-bottom">
                    <div className="project-tags" aria-label="Technology stack">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <div className="project-links" aria-label={`${project.title} links`}>
                      <ProjectAction href={project.github} label="GitHub" Icon={FiGithub} />
                      <ProjectAction href={project.demo} label="Live Demo" Icon={FiExternalLink} />
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal><div className="projects-footnote"><span>Have a project in mind?</span><a href="#contact">Let’s make it happen <FiArrowUpRight /></a></div></Reveal>
      </div>
    </section>
  );
}
