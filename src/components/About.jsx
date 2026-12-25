import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import myImage from "../assets/profile-image.jpg";
import fullStackImage from "../assets/full-stack-dev.png";
import resumePDF from "../assets/Manujaya_Rathnayake_Resume.pdf";

const slides = [
  {
    badge: "👋 Hello, I'm",
    headline: "Manujaya Rathnayake",
    subtitle: "Associate Software Engineer",
    description:
      "BSc (Hons) Management Information Systems graduate from NSBM Green University with nearly a year of full-stack internship experience at Itexphere Solutions Pvt Ltd. Passionate about shipping scalable web applications, backend APIs, and practical AI-powered solutions.",
    image: myImage,
    isProfile: true,
  },
  {
    badge: "💻 Full-Stack & AI Engineering",
    headline: "Full-Stack & AI Developer",
    subtitle: "Building Scalable Web, Cloud & AI Solutions",
    description:
      "Experienced in shipping multi-tenant SaaS products with Next.js, TypeScript, Node.js, Spring Boot, and PostgreSQL, deploying on AWS & Azure, and expanding practical AI engineering skills across TensorFlow.js, RAG, MCP, and n8n.",
    image: fullStackImage,
    isProfile: false,
  },
  {
    badge: "⭐ LinkedIn Recommendation",
    headline: "What Leaders Say",
    subtitle: "Chathura Ranasingha",
    description:
      "Technical Lead at Techorin — managed Manujaya directly (September 2026). Recognised for code ownership, fast adaptability, clear communication, and consistently delivering high-quality work.",
    isRecommendation: true,
    recommendation: {
      quote:
        "Manujaya is a fantastic software engineer with an outstanding can-do attitude. He approaches every technical challenge with impressive energy, quick adaptability, and strong problem-solving skills. He takes ownership of his code, communicates clearly, and consistently delivers high quality work. I highly recommend Manujaya to any team looking for a proactive, reliable, and fast-learning engineer!",
      author: "Chathura Ranasingha",
      initials: "CR",
      role: "Technical Lead at Techorin",
      stack: "JavaScript • Node.js • React.js • Full-stack",
      relation: "Managed Manujaya directly • Sep 2026",
      linkedinUrl: "https://www.linkedin.com/in/manujaya-rathnayake-9549a727a/",
    },
  },
];

export const About = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleDownloadCV = async () => {
    try {
      const cacheBuster = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      const downloadUrl = `${resumePDF}?v=${cacheBuster}&nocache=true&_=${Date.now()}`;

      const response = await fetch(downloadUrl, { method: 'HEAD' });
      if (!response.ok) {
        throw new Error('Resume file not found');
      }

      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = 'Manujaya_Rathnayake_Resume.pdf';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      console.log('Resume download initiated successfully');
    } catch (error) {
      console.error('Error downloading resume:', error);
      window.open(resumePDF, '_blank');
    }
  };

  return (
    <motion.section
      id="home"
      className="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div
        className="hero-container"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Left Side: Animated Text Slide */}
        <div className="hero-content hero-content-stage">
          <div className="hero-slide-body">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <div className="hero-badge">
                  <span>{slides[currentSlide].badge}</span>
                </div>
                <h1 className="glitch">{slides[currentSlide].headline}</h1>
                <h2 className="hero-subtitle">{slides[currentSlide].subtitle}</h2>
                <p className="hero-description">{slides[currentSlide].description}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="cta-buttons">
            <a href="#projects" className="cta-primary">
              View My Work
            </a>
            <button className="cta-secondary" onClick={handleDownloadCV}>
              Download CV
            </button>
          </div>

          <div className="social-links">
            <a href="https://github.com/jmbrathnayke" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/manujaya-rathnayake-9549a727a/" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://www.facebook.com/share/19uJjGsgX5/" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="https://medium.com/@janithrathnayake01" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-medium"></i>
            </a>
          </div>

          {/* Slider Navigation Controls */}
          <div className="slider-controls">
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
              className="slider-arrow prev-arrow"
              aria-label="Previous slide"
            >
              <i className="fas fa-chevron-left"></i>
            </button>

            <div className="slider-dots" style={{ display: 'flex', gap: '0.6rem' }}>
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  className={`slider-dot ${currentSlide === idx ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(idx)}
                  style={{
                    width: currentSlide === idx ? '20px' : '8px',
                    height: '8px',
                    borderRadius: '50px',
                    background: currentSlide === idx ? 'var(--accent-color)' : 'var(--dot-inactive)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
              className="slider-arrow next-arrow"
              aria-label="Next slide"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>

        {/* Right Side: Animated Image Slide */}
        <div className={`hero-image-container ${!slides[currentSlide].isRecommendation ? "has-floating-card" : ""}`}>
          <div className="hero-visual-stage">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
              >
                {slides[currentSlide].isRecommendation ? (
                  <div className="hero-recommendation-card">
                    <div className="hero-rec-top">
                      <span className="hero-rec-quote-icon">
                        <i className="fas fa-quote-left"></i>
                      </span>
                      <a
                        href={slides[currentSlide].recommendation.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hero-rec-linkedin-pill"
                      >
                        <i className="fab fa-linkedin"></i>
                        <span>LinkedIn Recommendation</span>
                      </a>
                    </div>

                    <blockquote className="hero-rec-quote">
                      &ldquo;{slides[currentSlide].recommendation.quote}&rdquo;
                    </blockquote>

                    <div className="hero-rec-author">
                      <div className="hero-rec-avatar">
                        {slides[currentSlide].recommendation.initials}
                      </div>
                      <div className="hero-rec-author-info">
                        <h4>{slides[currentSlide].recommendation.author}</h4>
                        <p className="hero-rec-role">
                          {slides[currentSlide].recommendation.role}
                        </p>
                        <span className="hero-rec-relation">
                          {slides[currentSlide].recommendation.relation}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : slides[currentSlide].isProfile ? (
                  <div className="profile-image-wrapper">
                    <div className="image-glow" />
                    <img
                      src={slides[currentSlide].image}
                      alt={slides[currentSlide].headline}
                      className="profile-image"
                    />
                    <div className="image-border" />
                  </div>
                ) : (
                  <div className="slider-graphic-wrapper">
                    <img
                      src={slides[currentSlide].image}
                      alt={slides[currentSlide].headline}
                      className="slider-graphic"
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {!slides[currentSlide].isRecommendation && (
              <motion.div
                className="floating-card"
                animate={{ y: [0, -8, 0], rotate: [0, 1.5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="card-content">
                  <span className="card-icon">💻</span>
                  <span className="card-text">
                    Currently working on something awesome!
                  </span>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
};
