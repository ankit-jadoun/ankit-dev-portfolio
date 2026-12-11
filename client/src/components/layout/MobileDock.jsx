import { motion, useReducedMotion } from "framer-motion";
import { House as FiHome, Layers3 as FiLayers, Mail as FiMail, PanelsTopLeft as FiPanels } from "lucide-react";
import { useScrollSpy } from "../../hooks/useScrollSpy.js";

const items = [
  { label: "Home", href: "#about", icon: FiHome },
  { label: "Stack", href: "#skills", icon: FiLayers },
  { label: "Work", href: "#projects", icon: FiPanels },
  { label: "Contact", href: "#contact", icon: FiMail }
];

export default function MobileDock() {
  const active = useScrollSpy(items.map((item) => item.href.slice(1)));
  const reduced = useReducedMotion();
  return (
    <motion.nav className="mobile-dock" aria-label="Quick navigation" initial={reduced ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.55, type: "spring", stiffness: 170, damping: 20 }}>
      {items.map(({ label, href, icon: Icon }) => {
        const selected = active === href.slice(1);
        return <a key={href} className={selected ? "active" : ""} href={href} aria-current={selected ? "location" : undefined}><Icon aria-hidden="true" /><span>{label}</span></a>;
      })}
    </motion.nav>
  );
}
