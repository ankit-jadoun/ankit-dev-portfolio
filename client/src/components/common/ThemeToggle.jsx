import { Moon as FiMoon, Sun as FiSun } from "lucide-react";

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";
  return (
    <button className="theme-toggle" type="button" onClick={onToggle} role="switch" aria-checked={isDark} aria-label={"Switch to " + (isDark ? "light" : "dark") + " theme"}>
      <FiSun aria-hidden="true" /><span className="theme-toggle-track"><span className="theme-toggle-thumb" /></span><FiMoon aria-hidden="true" />
    </button>
  );
}
