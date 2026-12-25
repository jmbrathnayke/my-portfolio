import "./App.css";
import { Navbar } from "./components/Navbar";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Project";
import { Achievements } from "./components/Achievements";
import { Education } from "./components/Education";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Loader } from "./components/Loader";
import { Snowfall } from "./components/Snowfall";

const getInitialTheme = () => {
  if (typeof window === "undefined") return "light";
  try {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // Ignore storage access restrictions
  }
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "dark" || attr === "light") return attr;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        "content",
        theme === "dark" ? "#0A0A0B" : "#FFFFFF"
      );
    }
  }, [theme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mediaQuery) return;

    const handleSystemThemeChange = (e) => {
      try {
        const saved = localStorage.getItem("portfolio-theme");
        if (saved === "dark" || saved === "light") return;
      } catch {
        // Ignore storage errors
      }
      setTheme(e.matches ? "dark" : "light");
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);
    return () =>
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleLoaderRevealStart = () => {
    setIsLoaded(true);
  };

  const handleLoaderFinish = () => {
    setIsLoading(false);
    setIsLoaded(true);
  };

  return (
    <>
      {isLoading && (
        <Loader
          onRevealStart={handleLoaderRevealStart}
          onFinish={handleLoaderFinish}
        />
      )}

      <Snowfall theme={theme} />

      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <div className={`app ${isLoaded ? "loaded" : ""}`}>
        <About />
        <Experience />
        <Projects />
        <Achievements />
        <Education />
        <Skills />
        <Contact />

        <motion.footer
          className="footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p> &copy; 2026 Manujaya Rathnayake. All rights reserved.</p>
        </motion.footer>
      </div>
    </>
  );
}

export default App;
