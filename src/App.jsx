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
import { ThreeArchitecture } from "./components/ThreeArchitecture";
import { Loader } from "./components/Loader";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  }, []);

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

      <Navbar />

      <div className={`app ${isLoaded ? "loaded" : ""}`}>
        <ThreeArchitecture />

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
