import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import nextjsImage from "../assets/nextjs.png";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8 },
};

const skillCardVariants = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6 },
};

export const Skills = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const technicalSkills = [
    // Languages
    { name: "JavaScript", icon: "fab fa-js", category: "Language" },
    { name: "TypeScript", icon: "fas fa-code", category: "Language" },
    { name: "Java", icon: "fab fa-java", category: "Language" },
    { name: "Python", icon: "fab fa-python", category: "Language" },
    { name: "SQL", icon: "fas fa-database", category: "Language" },
    // Frontend
    { name: "React", icon: "fab fa-react", category: "Frontend" },
    { name: "Next.js", icon: nextjsImage, isImage: true, category: "Frontend" },
    { name: "HTML", icon: "fab fa-html5", category: "Frontend" },
    { name: "CSS", icon: "fab fa-css3-alt", category: "Frontend" },
    // Backend
    { name: "Node.js", icon: "fab fa-node-js", category: "Backend" },
    { name: "Express.js", icon: "fas fa-server", category: "Backend" },
    { name: "Spring Boot", icon: "fas fa-leaf", category: "Backend" },
    { name: "TypeORM", icon: "fas fa-cubes", category: "Backend" },
    { name: "RESTful APIs", icon: "fas fa-plug", category: "Backend" },
    // Mobile
    { name: "Flutter", icon: "fas fa-mobile-alt", category: "Mobile" },
    // Databases & BaaS
    { name: "PostgreSQL", icon: "fas fa-database", category: "Database" },
    { name: "MySQL", icon: "fas fa-database", category: "Database" },
    { name: "Neon", icon: "fas fa-bolt", category: "Database" },
    { name: "Supabase", icon: "fas fa-bolt", category: "Database" },
    { name: "Firebase", icon: "fas fa-fire", category: "Database" },
    // Cloud & DevOps
    { name: "AWS", icon: "fab fa-aws", category: "Cloud & DevOps" },
    { name: "Microsoft Azure", icon: "fab fa-microsoft", category: "Cloud & DevOps" },
    { name: "Docker", icon: "fab fa-docker", category: "Cloud & DevOps" },
    { name: "GitHub Actions", icon: "fab fa-github", category: "Cloud & DevOps" },
    { name: "Vercel", icon: "fas fa-cloud-upload-alt", category: "Cloud & DevOps" },
    { name: "Render", icon: "fas fa-cloud", category: "Cloud & DevOps" },
    // AI & Tools
    { name: "TensorFlow.js", icon: "fas fa-brain", category: "AI & Tools" },
    { name: "n8n", icon: "fas fa-project-diagram", category: "AI & Tools" },
    { name: "Playwright", icon: "fas fa-vial", category: "AI & Tools" },
    { name: "Postman", icon: "fas fa-paper-plane", category: "AI & Tools" },
    { name: "Git / GitHub", icon: "fab fa-git-alt", category: "AI & Tools" },
    { name: "IntelliJ IDEA", icon: "fas fa-terminal", category: "AI & Tools" },
    { name: "Cursor", icon: "fas fa-laptop-code", category: "AI & Tools" },
    { name: "GitHub Copilot", icon: "fas fa-robot", category: "AI & Tools" },
    { name: "Claude Code", icon: "fas fa-microchip", category: "AI & Tools" },
  ];

  const skillCategories = ['All', 'Language', 'Frontend', 'Backend', 'Mobile', 'Database', 'Cloud & DevOps', 'AI & Tools'];

  const filteredSkills = activeFilter === 'All' 
    ? technicalSkills 
    : technicalSkills.filter(skill => skill.category === activeFilter);

  const softSkills = [
    { name: "Problem Solving", icon: "fas fa-puzzle-piece" },
    { name: "Team Collaboration", icon: "fas fa-users" },
    { name: "Leadership", icon: "fas fa-crown" },
    { name: "Adaptability", icon: "fas fa-sync-alt" },
    { name: "Critical Thinking", icon: "fas fa-bullseye" },
    { name: "Time Management", icon: "fas fa-clock" },
    { name: "Communication", icon: "fas fa-comments" },
    { name: "Creativity", icon: "fas fa-lightbulb" }
  ];

  return (
    <motion.section
      id="skills"
      className="skills"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <motion.div className="skills-header" variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
        <h2>Skills & Expertise</h2>
        <p>Combining technical proficiency with essential soft skills for comprehensive development</p>
      </motion.div>

      <div className="skills-container">
        {/* Technical Skills Section */}
        <motion.div
          className="technical-skills"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ width: '100%' }}
        >
          <div className="skills-section-header" style={{ textAlign: 'center' }}>
            <h3>
              <span className="section-icon">💻</span>
              Technical Skills
            </h3>
            <p>Programming languages, frameworks, and tools</p>
          </div>

          {/* Filter Buttons */}
          <div className="skills-filter">
            {skillCategories.map((category) => (
              <motion.button
                key={category}
                className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
                onClick={() => setActiveFilter(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                {category}
              </motion.button>
            ))}
          </div>

          <motion.div className="technical-grid" layout>
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill) => (
                <motion.div
                  key={skill.name}
                  className="tech-skill-card"
                  variants={skillCardVariants}
                  initial="initial"
                  animate="animate"
                  exit={{ opacity: 0, scale: 0.8 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                  layout
                >
                  <div className="skill-icon-wrapper">
                    {skill.isImage ? (
                      <img 
                        src={skill.icon} 
                        alt={skill.name} 
                        style={{ 
                          width: '2.5rem', 
                          height: '2.5rem', 
                          borderRadius: '50%',
                          objectFit: 'contain'
                        }} 
                      />
                    ) : (
                      <i className={skill.icon}></i>
                    )}
                  </div>
                  <h4>{skill.name}</h4>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>

        {/* Soft Skills Section below */}
        <motion.div
          className="soft-skills-simple"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ width: '100%', marginTop: '4rem' }}
        >
          <div className="skills-section-header" style={{ textAlign: 'center' }}>
            <h3>
              <span className="section-icon">💡</span>
              Soft Skills
            </h3>
            <p>Personal qualities and interpersonal strengths</p>
          </div>

          <div className="soft-skills-simple-list">
            {softSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="soft-skill-tag"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ 
                  scale: 1.05,
                  y: -2,
                  boxShadow: "0 5px 15px rgba(0, 0, 0, 0.05)"
                }}
              >
                <i className={skill.icon}></i>
                <span>{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Skills Summary */}
      <motion.div
        className="skills-summary"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <div className="summary-stats">
          <div className="stat-item">
            <span className="stat-number">{technicalSkills.length}+</span>
            <span className="stat-label">Technical Skills</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">8+</span>
            <span className="stat-label">Soft Skills</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">10</span>
            <span className="stat-label">Certifications</span>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
};
