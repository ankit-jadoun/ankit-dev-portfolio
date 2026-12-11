import { ArrowUpRight as FiArrowUpRight, ArrowUp as FiArrowUp } from "lucide-react";
import { profile, socials } from "../../data/portfolio.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand footer-brand" href="#top"><span className="brand-mark">a</span><span>ankit<span className="brand-muted">.dev</span></span></a>
        <p>Designed with care. Built with curiosity.</p>
        <span className="footer-copy">© 2026 {profile.name}</span>
        <div className="footer-links">
          <a href={socials.github} target="_blank" rel="noreferrer">GitHub <FiArrowUpRight /></a>
          <a href={socials.linkedin} target="_blank" rel="noreferrer">LinkedIn <FiArrowUpRight /></a>
          <a className="back-top" href="#top" aria-label="Back to top"><FiArrowUp /></a>
        </div>
      </div>
    </footer>
  );
}
