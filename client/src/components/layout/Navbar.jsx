import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight as FiArrowUpRight, Menu as FiMenu, X as FiX } from "lucide-react";
import { navItems } from "../../data/portfolio.js";
import { useScrollSpy } from "../../hooks/useScrollSpy.js";
import ThemeToggle from "../common/ThemeToggle.jsx";

const sectionIds = navItems.map((item) => item.href.slice(1));

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(sectionIds);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 18);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className={"site-header" + (scrolled ? " is-scrolled" : "")}>
      <nav className="navbar container" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="ankit.dev home"><span className="brand-mark">a</span><span>ankit<span className="brand-muted">.dev</span></span></a>
        <div className="nav-links">
          {navItems.map((item) => <a key={item.href} href={item.href} className={active === item.href.slice(1) ? "active" : ""}>{item.label}</a>)}
        </div>
        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a className="hire-button" href="#contact">
            <span className="hire-label-default">Hire Me</span>
            <span className="hire-label-hover">Let’s Build Together!</span><FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
            {navItems.map((item, index) => (
              <motion.a key={item.href} href={item.href} onClick={closeMenu} className={active === item.href.slice(1) ? "active" : ""} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.035 }}>
                <span>{item.label}</span><FiArrowUpRight aria-hidden="true" />
              </motion.a>
            ))}
            <a className="mobile-hire" href="#contact" onClick={closeMenu}>
              <span className="hire-label-default">Hire Me</span><span className="hire-label-hover">Let’s Build Together!</span><FiArrowUpRight />
            </a>
            <div className="mobile-theme"><span>Appearance</span><ThemeToggle theme={theme} onToggle={onToggleTheme} /></div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
