import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8 },
};

const slideInLeft = {
  initial: { opacity: 0, x: -50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 },
};

const slideInRight = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 },
};

export const Education = () => {
  const educationData = [
    {
      id: 1,
      degree: "BSc (Hons) in Management Information Systems (Special)",
      institution: "NSBM Green University — Colombo, Sri Lanka",
      period: "2022 — 2026",
      status: "Graduated • GPA 3.14",
      description:
        "Graduated with Second Class (Lower Division) Honours (GPA: 3.14 / 4.00). Focused on full-stack software engineering, system architectures, cloud solutions, and applied AI research.",
      direction: "left"
    },
    {
      id: 2,
      degree: "G.C.E. Advanced Level",
      institution: "St. Anthony's College — Kandy, Sri Lanka",
      period: "2020",
      status: "Physical Science Stream",
      description:
        "Completed G.C.E. Advanced Level education in the Physical Science stream.",
      direction: "right"
    }
  ];

  const certificationsData = [
    {
      id: 1,
      title: "N8n N8N101: Workflow Essentials",
      issuer: "n8n",
      date: "Oct 2026",
      icon: "fas fa-project-diagram"
    },
    {
      id: 2,
      title: "AI Fluency Framework & Foundations",
      issuer: "Anthropic",
      date: "Jul 2026",
      credentialId: "b6ojpy46dom9",
      icon: "fas fa-brain"
    },
    {
      id: 3,
      title: "Claude 101",
      issuer: "Anthropic",
      date: "Jul 2026",
      credentialId: "7gfi4dvts3yb",
      icon: "fas fa-robot"
    },
    {
      id: 4,
      title: "AI Skills Fest 2026",
      issuer: "Microsoft",
      date: "Jun 2026",
      icon: "fab fa-microsoft"
    },
    {
      id: 5,
      title: "AZ-900: Microsoft Azure Fundamentals",
      issuer: "KodeKloud",
      date: "Sep 2025",
      credentialId: "69ecbfeb-507b-4288-a917-c8729cea34c9",
      icon: "fas fa-cloud"
    },
    {
      id: 6,
      title: "Postman API Fundamentals",
      issuer: "Postman",
      date: "Jun 2025",
      icon: "fas fa-paper-plane"
    },
    {
      id: 7,
      title: "AWS Software Development Fundamentals",
      issuer: "Coursera",
      date: "Feb 2025",
      icon: "fab fa-aws"
    },
    {
      id: 8,
      title: "GitHub Foundations",
      issuer: "GitHub",
      date: "Jan 2025 • Valid to Jan 2028",
      icon: "fab fa-github"
    },
    {
      id: 9,
      title: "MERN Essential Training",
      issuer: "LinkedIn Learning",
      date: "Dec 2024",
      icon: "fas fa-layer-group"
    },
    {
      id: 10,
      title: "Docker for Java Developers",
      issuer: "Udemy",
      icon: "fab fa-docker"
    }
  ];

  return (
    <motion.section
      id="education"
      className="education"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <motion.div className="education-header" variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
        <h2>Education & Certifications</h2>
        <p>Academic foundation in Management Information Systems backed by industry certifications</p>
      </motion.div>

      <div className="education-timeline">
        <div className="timeline-line"></div>
        
        {educationData.map((education, index) => (
          <motion.div
            key={education.id}
            className={`timeline-item ${education.direction}`}
            variants={education.direction === "left" ? slideInLeft : slideInRight}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            transition={{ delay: index * 0.3 }}
          >
            <div className="timeline-dot">
              <div className="dot-inner"></div>
            </div>
            
            <motion.div
              className="education-content"
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.08)",
                transition: { duration: 0.3 }
              }}
            >
              <div className="education-header-content">
                <h3>{education.degree}</h3>
                <span className="education-status">{education.status}</span>
              </div>
              
              <div className="education-meta">
                <h4>{education.institution}</h4>
                <span className="education-period">{education.period}</span>
              </div>
              
              <p className="education-description">{education.description}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="certifications-section"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="certifications-header">
          <h3>Certifications</h3>
        </div>
        <div className="certifications-grid">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={cert.id}
              className="certification-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className="certification-icon">
                <i className={cert.icon}></i>
              </div>
              <div className="certification-info">
                <h4>{cert.title}</h4>
                <div className="certification-meta">
                  <span className="certification-issuer">{cert.issuer}</span>
                  {cert.date && (
                    <span className="certification-date">{cert.date}</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
};
