import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown as FiArrowDown, ArrowUpRight as FiArrowUpRight, Download as FiDownload, Github as FiGithub, Linkedin as FiLinkedin } from "lucide-react";
import { profile, socials } from "../../data/portfolio.js";
import HeroTechScene from "./HeroTechScene.jsx";

export default function Hero() {
  const reduced = useReducedMotion();
  const roles = ["Full Stack Developer", "MERN Stack Developer", "Next.js Developer"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [characters, setCharacters] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    if (reduced) return undefined;
    const current = roles[roleIndex];
    const complete = characters === current.length;
    const timer = window.setTimeout(() => {
      if (!deleting && complete) setDeleting(true);
      else if (deleting && characters === 0) {
        setDeleting(false);
        setRoleIndex((index) => (index + 1) % roles.length);
      } else setCharacters((count) => count + (deleting ? -1 : 1));
    }, deleting ? 38 : complete ? 1100 : 78);
    return () => window.clearTimeout(timer);
  }, [characters, deleting, reduced, roleIndex]);
  const roleText = reduced ? roles[0] : roles[roleIndex].slice(0, characters);
  return (
    <section className="hero-section section-shell" id="about" aria-labelledby="hero-title">
      <div className="hero-grid container">
        <div className="hero-copy">
          <motion.div className="availability-pill" initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
            <span className="status-dot" />{profile.availability}
          </motion.div>
          <motion.p className="hero-greeting" initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>Hey there, I’m</motion.p>
          <motion.h1 id="hero-title" initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.7 }}>
            {profile.firstName}<span className="title-period">.</span><br /><span className="hero-title-outline">I build for<br className="small-title-break" /> the web.</span>
          </motion.h1>
          <motion.div className="hero-role" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.42 }}>
            <span className="role-rule" /><span className="role-typewriter">{roleText}<span className="typing-cursor" aria-hidden="true" /></span>
          </motion.div>
          <motion.p className="hero-bio" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.52 }}>{profile.bio}</motion.p>
          <motion.div className="hero-actions" initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.62 }}>
            <a className="button button-primary" href={profile.resumePath}><FiDownload />Download Resume</a>
            <a className="button button-secondary" href="#projects">View Projects <FiArrowDown /></a>
          </motion.div>
          <motion.div className="hero-socials" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }}>
            <span className="social-caption">FIND ME ON</span>
            <a href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><FiGithub /></a>
            <a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><FiLinkedin /></a>
            <a className="text-social" href={socials.email}>Email <FiArrowUpRight /></a>
          </motion.div>
        </div>
        <motion.div className="hero-visual" initial={reduced ? false : { opacity: 0, scale: 0.97, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.85 }}>
          <HeroTechScene />
        </motion.div>
      </div>
      <a className="scroll-cue container" href="#skills"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></a>
      <div className="hero-glow hero-glow-a" /><div className="hero-glow hero-glow-b" />
    </section>
  );
}
