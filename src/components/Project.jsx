import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import pollingAppImage from "../assets/polling-app.png";
import wasteManagementImage from "../assets/Waste-management.png";
import inventoryManagementImage from "../assets/Inventry-management.png";
import travelPlanImage from "../assets/travel-plan.png";
import hecaiPlatformImage from "../assets/hecai-platform.png";
import musicaSolutionImage from "../assets/musica-solution.jpg";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const handleGitHubClick = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const confidentialNote =
    "Confidential project delivered during my Software Engineering Internship at Itexphere Solutions Pvt Ltd. Implementation details and tech stack are protected under NDA — happy to discuss specifics during an interview.";

  const projectsData = [
    {
      id: 7,
      title: "Super Vendor — Vendor Management SaaS",
      description:
        "Multi-tenant route-sales SaaS platform with role-based access, a transactional order flow, and stock tracking for both the warehouse and each salesperson's van. Built PDF invoice generation for portable receipt printers, group-based pricing, Firebase push notifications, and a Next.js analytics dashboard.",
      tech: ["Node.js", "Express.js", "PostgreSQL", "Next.js", "TypeScript", "TypeORM", "AWS"],
      category: "worked",
      badge: "SaaS",
      companyProject: true,
      year: "2025–26",
    },
    {
      id: 10,
      title: "SaaS Inventory Management System",
      description:
        "Multi-tenant SaaS platform helping client businesses manage inventory and billing. Owned and built the invoicing module end-to-end across the frontend, REST APIs, and database integration, deployed to production.",
      tech: ["Next.js", "Node.js", "Express.js", "PostgreSQL (Neon)", "TypeORM", "Vercel"],
      category: "worked",
      badge: "SaaS",
      companyProject: true,
      year: "2025–26",
    },
    {
      id: 8,
      title: "Jenko Coffee Project",
      description: confidentialNote,
      tech: [],
      category: "worked",
      badge: "Confidential",
      confidential: true,
      year: "2025–26",
    },
    {
      id: 9,
      title: "Modern LMS",
      description: confidentialNote,
      tech: [],
      category: "worked",
      badge: "Confidential",
      confidential: true,
      year: "2025–26",
    },
    {
      id: 11,
      title: "Thrive Food Management System",
      description: confidentialNote,
      tech: [],
      category: "worked",
      badge: "Confidential",
      confidential: true,
      year: "2025–26",
    },
    {
      id: 12,
      title: "Pets Tracking System",
      description: confidentialNote,
      tech: [],
      category: "worked",
      badge: "Confidential",
      confidential: true,
      year: "2025–26",
    },
    {
      id: 1,
      title: "Travel Plan Platform",
      description:
        "AI-powered travel planning platform for Sri Lanka tourism with a provider marketplace. Implemented asynchronous message processing using Amazon SQS for booking confirmations and designed RESTful microservices endpoints.",
      tech: ["Java 21", "Spring Boot", "Next.js", "PostgreSQL", "Supabase", "Amazon SQS", "Docker", "AWS ECS"],
      category: "personal",
      badge: "AI",
      year: "2025",
      github: "https://github.com/jmbrathnayke/travel-plan-platform",
      live: "https://travel-plan.live/",
      image: travelPlanImage
    },
    {
      id: 13,
      title: "HEC AI E-Governance Platform",
      description:
        "Final-year research project automating and decision-supporting Sri Lanka's Department of Wildlife Conservation (DWC) human-elephant conflict damage assessment and compensation workflow. Built as an offline-first, trilingual Next.js PWA with in-browser TensorFlow.js (MobileNetV2) damage-photo classification.",
      tech: ["Next.js 15", "TypeScript", "Python", "Flask", "TensorFlow.js", "Neon", "Supabase", "AWS"],
      category: "personal",
      badge: "AI Research",
      year: "2026",
      live: "https://hec-ai-platform.vercel.app",
      image: hecaiPlatformImage
    },
    {
      id: 14,
      title: "Musica Solution — Harmonica",
      description: "Ongoing intelligent DJ harmonic mix planner and audio analysis platform built on a three-service architecture. Automates BPM, Camelot key, waveform, and energy-arc analysis with hot cue editing, harmonic set generation, and Rekordbox/Serato-ready exports.",
      tech: ["Next.js 16", "TypeScript", "Express.js", "FastAPI", "Librosa", "Neon PostgreSQL"],
      category: "personal",
      badge: "Full-Stack",
      ongoing: true,
      year: "2026",
      github: "https://github.com/jmbrathnayke/musica-solution",
      live: "https://musica-solution.vercel.app",
      image: musicaSolutionImage
    },
    {
      id: 2,
      title: "Inventory Management system",
      description: "Using Flask API and React frontend, a complete inventory management system was created that includes low stock alerts, purchase/sales management, real-time stock tracking, a business intelligence dashboard, and a modular architecture that supports a fully responsive user interface.",
      tech: ["React", "Flask", "TailwindCSS", "Sql Server", "Chart.js"],
      category: "personal",
      badge: "Web",
      year: "2025",
      github: "https://github.com/jmbrathnayke/InventryManagementSystem",
      image: inventoryManagementImage
    },
    {
      id: 3,
      title: "Polling App Frontend",
      description: "Developed a responsive polling app frontend using React and Tailwind CSS with dynamic UI for poll creation and option selection.",
      tech: ["React.js", "OpenAI", "TailwindCSS", "MaterialUI"],
      category: "personal",
      badge: "Web",
      year: "2025",
      github: "https://github.com/jmbrathnayke/Polling-app",
      image: pollingAppImage
    },
    {
      id: 4,
      title: "Waste Management System",
      description: "Developed a comprehensive Flutter mobile platform connecting residents, drivers, and city management through real-time location-aware waste collection services, featuring issue reporting, route management, vehicle tracking, special pickup requests, and administrative analytics dashboard.",
      tech: ["Flutter(dart)", "Firebase", "Google Map SDK", "Geolocator", "Provider Management"],
      category: "personal",
      badge: "Mobile",
      year: "2025",
      github: "https://github.com/jmbrathnayke/Waste-Management-System",
      image: wasteManagementImage
    }
  ];

  const filteredProjects = activeFilter === "all" 
    ? projectsData 
    : projectsData.filter(p => p.category === activeFilter);

  return (
    <motion.section
      id="projects"
      className="projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="projects-header"
        variants={fadeInUp}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <span className="projects-eyebrow">Explore My Recent</span>
        <h2>Project Highlights</h2>
      </motion.div>

      {/* Filter Tabs */}
      <div className="skills-filter" style={{ marginBottom: '3rem', justifyContent: 'center', display: 'flex' }}>
        <button 
          className={`filter-btn ${activeFilter === "all" ? "active" : ""}`}
          onClick={() => setActiveFilter("all")}
        >
          All
        </button>
        <button 
          className={`filter-btn ${activeFilter === "worked" ? "active" : ""}`}
          onClick={() => setActiveFilter("worked")}
        >
          Worked/Office Projects
        </button>
        <button 
          className={`filter-btn ${activeFilter === "personal" ? "active" : ""}`}
          onClick={() => setActiveFilter("personal")}
        >
          Personal Projects
        </button>
      </div>

      <motion.div
        className="project-grid"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        layout
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                className="project-card"
                variants={fadeInUp}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                onClick={project.github ? () => handleGitHubClick(project.github) : undefined}
                style={{ cursor: project.github ? 'pointer' : 'default' }}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="project-image"
                  style={
                    project.image ? { backgroundImage: `url(${project.image})` } : undefined
                  }
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  {project.confidential && (
                    <div className="project-confidential-visual">
                      <i className="fas fa-lock"></i>
                    </div>
                  )}
                  {project.companyProject && !project.image && (
                    <div className="project-confidential-visual">
                      <i className="fas fa-layer-group"></i>
                    </div>
                  )}
                  <span className="project-badge-category">{project.badge}</span>
                  <span className="project-badge-year">{project.year}</span>
                  {project.ongoing && (
                    <span className="project-badge-ongoing">
                      <span className="ongoing-dot"></span>
                      Ongoing
                    </span>
                  )}
                </motion.div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.tech.length > 0 && (
                  <div className="project-tech">
                    {project.tech.map((t, idx) => (
                      <span key={idx}>{t}</span>
                    ))}
                  </div>
                )}
                <div className="project-links">
                  {project.live && (
                    <button
                      className="github-link"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleGitHubClick(project.live);
                      }}
                      style={{
                        background: 'none',
                        cursor: 'pointer',
                        color: 'inherit',
                        padding: '0.5rem 1rem',
                        borderRadius: '25px',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        transition: 'all 0.3s ease',
                        marginRight: '10px'
                      }}
                    >
                      <i className="fas fa-external-link-alt" style={{ marginRight: '8px' }}></i>
                      <span>Live Site</span>
                    </button>
                  )}
                  {project.github && (
                    <button
                      className="github-link"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleGitHubClick(project.github);
                      }}
                      style={{
                        background: 'none',
                        cursor: 'pointer',
                        color: 'inherit',
                        padding: '0.5rem 1rem',
                        borderRadius: '25px',
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <svg className="github-icon" viewBox="0 0 24 24" fill="currentColor" style={{ width: '20px', height: '20px', marginRight: '8px' }}>
                        <path d="M12 0C5.374 0 0 5.373 0 12 0 17.302 3.438 21.8 8.207 23.387c.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                      </svg>
                      <span>View Code</span>
                    </button>
                  )}
                  {project.confidential && (
                    <span className="confidential-badge">
                      <i className="fas fa-lock"></i>
                      Confidential — NDA Protected
                    </span>
                  )}
                  {project.companyProject && (
                    <span className="confidential-badge">
                      <i className="fas fa-building"></i>
                      Company Production SaaS
                    </span>
                  )}
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div 
              className="no-projects-placeholder"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{
                gridColumn: '1 / -1',
                textAlign: 'center',
                padding: '3rem 2rem',
                background: 'var(--card-bg)',
                borderRadius: '1rem',
                border: '1px solid var(--card-border)',
                color: 'var(--light-text)',
                maxWidth: '600px',
                margin: '2rem auto'
              }}
            >
              <i className="fas fa-lock" style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--text-color)', display: 'block' }}></i>
              <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-color)' }}>Confidential Projects</h3>
              <p>
                My professional and office work projects at Itexphere Solutions Pvt Ltd are confidential under NDA (Non-Disclosure Agreement). Details about my roles, responsibilities, and technical contributions can be discussed during an interview or provided upon request.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
};
