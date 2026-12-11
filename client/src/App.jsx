import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import Loader from "./components/common/Loader.jsx";
import ScrollProgress from "./components/common/ScrollProgress.jsx";
import Hero from "./components/sections/Hero.jsx";
import Skills from "./components/sections/Skills.jsx";
import Experience from "./components/sections/Experience.jsx";
import Projects from "./components/sections/Projects.jsx";
import Education from "./components/sections/Education.jsx";
import Certifications from "./components/sections/Certifications.jsx";
import Contact from "./components/sections/Contact.jsx";
import MobileDock from "./components/layout/MobileDock.jsx";
import { useTheme } from "./hooks/useTheme.js";

export default function App() {
  const [showLoader, setShowLoader] = useState(() => !sessionStorage.getItem("ankit-visited"));
  const { theme, toggleTheme } = useTheme();
  const finishLoading = useCallback(() => {
    sessionStorage.setItem("ankit-visited", "true");
    setShowLoader(false);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("is-loading", showLoader);
    return () => document.body.classList.remove("is-loading");
  }, [showLoader]);
  return (
    <>
      <ScrollProgress /><Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="top"><Hero /><Skills /><Experience /><Projects /><Education /><Certifications /><Contact /></main>
      <Footer />
      <MobileDock />
      <AnimatePresence>{showLoader && <Loader key="loader" onComplete={finishLoading} />}</AnimatePresence>
      {!showLoader && <motion.a className="back-top-floating" href="#top" aria-label="Back to top" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><span>↑</span></motion.a>}
    </>
  );
}
