import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8 },
};

export const Experience = () => {
  const experienceData = [
    {
      id: 1,
      role: "Intern Software Engineer",
      company: "Itexphere Solutions Pvt Ltd, Colombo",
      period: "Dec 2025 — Sep 2026",
      description:
        "Engineered and delivered scalable full-stack web features across the full SDLC in a fast-paced Agile/Scrum team. Contributed to multi-tenant SaaS products—owning an end-to-end invoicing module and route-sales vendor platform features (Next.js, TypeScript, Node.js, Express.js, PostgreSQL, TypeORM, AWS)—while supporting production debugging, sprint planning, and peer code reviews.",
    },
    {
      id: 2,
      role: "Technical Writer",
      company: "Medium",
      period: "2024 — Present",
      description:
        "Publishing articles on programming and software engineering concepts, explaining technical topics clearly for developer audiences.",
      isCurrent: true,
    },
    {
      id: 3,
      role: "Volunteer",
      company: "CSSL GenZ Chapter, NSBM Green University",
      period: "2024 — 2025",
      description:
        "Supported chapter events and tech community initiatives with the Computer Society of Sri Lanka's GenZ Chapter at NSBM Green University.",
    },
  ];

  return (
    <motion.section
      id="experience"
      className="experience"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="experience-header"
        variants={fadeInUp}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <span className="experience-eyebrow">Explore My</span>
        <h2>Professional Experience</h2>
      </motion.div>

      <div className="experience-timeline">
        <div className="experience-line"></div>

        {experienceData.map((exp, index) => (
          <motion.div
            key={exp.id}
            className="experience-item"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            <div className="experience-dot">
              {exp.isCurrent && <span className="experience-pulse"></span>}
            </div>

            <motion.div
              className="experience-content"
              whileHover={{
                scale: 1.01,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.08)",
                transition: { duration: 0.3 },
              }}
            >
              <div className="experience-content-header">
                <div>
                  <h3>{exp.role}</h3>
                  <h4>{exp.company}</h4>
                </div>
                <span className={`experience-period ${exp.isCurrent ? "current" : ""}`}>
                  {exp.isCurrent && <span className="dot-blink"></span>}
                  {exp.period}
                </span>
              </div>
              <p>{exp.description}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};
