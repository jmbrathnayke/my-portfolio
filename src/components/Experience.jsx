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
      role: "Software Engineering Intern",
      company: "Itexphere Solutions Pvt Ltd",
      period: "Nov 2025 — Present",
      description:
        "Working on scalable software development within a professional engineering team, contributing to real-world products and proposing smart, maintainable solutions. Project details are confidential under NDA.",
      isCurrent: true,
    },
    {
      id: 2,
      role: "Technical Writer",
      company: "Medium",
      period: "2025 — Present",
      description:
        "Publishing articles that translate programming and software development concepts into clear, accessible content for developers.",
      isCurrent: true,
    },
    {
      id: 3,
      role: "Volunteer",
      company: "CSSL Genz Chapter, NSBM Green University",
      period: "2024 — 2025",
      description:
        "Volunteered with the Computer Society of Sri Lanka's Genz Chapter, supporting student community initiatives and tech outreach events.",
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
