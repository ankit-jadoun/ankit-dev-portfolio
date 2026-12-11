import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    const started = Date.now();
    const duration = reduced ? 450 : 2400;
    const timer = window.setInterval(() => {
      const next = Math.min(100, Math.round(((Date.now() - started) / duration) * 100));
      setProgress(next);
      if (next >= 100) {
        window.clearInterval(timer);
        window.setTimeout(onComplete, 240);
      }
    }, 35);
    return () => window.clearInterval(timer);
  }, [onComplete, reduced]);
  return (
    <motion.div className="loader-screen" initial={{ opacity: 1 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.55 }}>
      <div className="loader-content">
        <span className="loader-kicker">PORTFOLIO / 2026</span>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>Ankit <span>Jadoun</span></motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.6 }}>Full Stack Developer | MERN Stack</motion.p>
        <div className="loader-track"><motion.span animate={{ width: progress + "%" }} transition={{ ease: "linear", duration: 0.1 }} /></div>
        <div className="loader-meta"><span>LOADING EXPERIENCE</span><span>{String(progress).padStart(2, "0")}%</span></div>
      </div>
      <span className="loader-orbit orbit-one" /><span className="loader-orbit orbit-two" />
    </motion.div>
  );
}
