import { ArrowUpRight as FiArrowUpRight, Award as FiAward, ExternalLink as FiExternalLink, Medal as FiMedal, Sparkles as FiSparkles } from "lucide-react";
import { certifications } from "../../data/portfolio.js";
import Reveal from "../common/Reveal.jsx";
import SectionHeading from "../common/SectionHeading.jsx";

const icons = [FiSparkles, FiMedal, FiAward];

export default function Certifications() {
  return (
    <section className="section-shell certifications-section" id="certificates" aria-labelledby="certifications-title">
      <div className="container">
        <div className="certifications-heading-row">
          <Reveal><SectionHeading id="certifications-title" eyebrow="Learning in public" title={<>Proof of <span>curiosity.</span></>} copy="A few milestones from hackathons, competitions, and focused learning." /></Reveal>
          <Reveal delay={0.1}><span className="certification-count"><b>03</b> / CREDENTIALS</span></Reveal>
        </div>
        <div className="certifications-grid">
          {certifications.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal key={item.title} delay={index * 0.09}>
                <a className="credential-card" href={item.url} target="_blank" rel="noreferrer" aria-label={`${item.title}, ${item.issuer}, ${item.year}. View certificate`}>
                  <span className="credential-index">0{index + 1}</span>
                  <span className="credential-emblem"><Icon aria-hidden="true" /></span>
                  <span className="credential-copy"><span className="credential-kind">{item.kind} <i /> {item.year}</span><strong>{item.title}</strong><span className="credential-issuer">{item.issuer}</span></span>
                  <span className="credential-link"><span>View certificate</span><FiExternalLink aria-hidden="true" /></span>
                  <FiArrowUpRight className="credential-arrow" aria-hidden="true" />
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
