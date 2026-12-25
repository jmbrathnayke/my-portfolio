import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
};

const cardVariants = {
  initial: { opacity: 0, y: 24 },
  whileInView: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: index * 0.07,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const renderIcon = (item) => {
  if (item.devicon) {
    return (
      <i
        className={`${item.devicon} ${item.mono ? "devicon-mono" : ""}`}
        aria-hidden="true"
      />
    );
  }
  if (item.letter) {
    return (
      <span className="tile-letter" aria-hidden="true">
        {item.letter}
      </span>
    );
  }
  if (item.fa) {
    return <i className={`${item.fa} tile-fa`} aria-hidden="true" />;
  }
  return null;
};

const skillCategories = [
  {
    id: "languages",
    title: "Languages",
    type: "tiles",
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    items: [
      { name: "JavaScript", devicon: "devicon-javascript-plain colored" },
      { name: "TypeScript", devicon: "devicon-typescript-plain colored" },
      { name: "Java", devicon: "devicon-java-plain colored" },
      { name: "Python", devicon: "devicon-python-plain colored" },
      { name: "SQL", devicon: "devicon-azuresqldatabase-plain colored" },
    ],
  },
  {
    id: "frontend-mobile",
    title: "Frontend & Mobile",
    type: "tiles",
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    items: [
      { name: "React", devicon: "devicon-react-original colored" },
      { name: "Next.js", devicon: "devicon-nextjs-plain", mono: true },
      { name: "HTML", devicon: "devicon-html5-plain colored" },
      { name: "CSS", devicon: "devicon-css3-plain colored" },
      { name: "Flutter", devicon: "devicon-flutter-plain colored" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    type: "tiles",
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    items: [
      { name: "Node.js", devicon: "devicon-nodejs-plain colored" },
      { name: "Express.js", devicon: "devicon-express-original", mono: true },
      { name: "Spring Boot", devicon: "devicon-spring-original colored" },
      { name: "TypeORM", letter: "T" },
      { name: "RESTful APIs", fa: "fas fa-plug" },
    ],
  },
  {
    id: "databases",
    title: "Databases & BaaS",
    type: "tiles",
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.58 4 8 4s8-1.79 8-4M4 7c0-2.21 3.58-4 8-4s8 1.79 8 4m0 5c0 2.21-3.58 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    items: [
      { name: "PostgreSQL", devicon: "devicon-postgresql-plain colored" },
      { name: "MySQL", devicon: "devicon-mysql-plain colored" },
      { name: "Neon", fa: "fas fa-bolt" },
      { name: "Supabase", devicon: "devicon-supabase-plain colored" },
      { name: "Firebase", devicon: "devicon-firebase-plain colored" },
    ],
  },
  {
    id: "cloud-tools",
    title: "Cloud, DevOps & Tools",
    type: "chips",
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
    items: [
      { name: "AWS", devicon: "devicon-amazonwebservices-plain-wordmark colored" },
      { name: "Microsoft Azure", devicon: "devicon-azure-plain colored" },
      { name: "Docker", devicon: "devicon-docker-plain colored" },
      { name: "GitHub Actions", devicon: "devicon-githubactions-plain colored" },
      { name: "Vercel", devicon: "devicon-vercel-original", mono: true },
      { name: "Render", fa: "fas fa-cloud" },
      { name: "Git / GitHub", devicon: "devicon-git-plain colored" },
      { name: "Postman", devicon: "devicon-postman-plain colored" },
      { name: "Playwright", devicon: "devicon-playwright-plain colored" },
      { name: "IntelliJ IDEA", devicon: "devicon-intellij-plain colored" },
    ],
  },
  {
    id: "ai-soft",
    title: "AI & Soft Skills",
    type: "chips",
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.1v5.7a2 2 0 01-.59 1.42L4.5 14.9M9.75 3.1h4.5m-4.5 0H8.5m5.75 0v5.7a2 2 0 00.59 1.42l4.66 4.68M14.25 3.1h1.25M4.5 14.9l-.9.9A2 2 0 005 19.2h14a2 2 0 001.4-3.4l-.9-.9M4.5 14.9h15" />
      </svg>
    ),
    items: [
      { name: "TensorFlow.js", devicon: "devicon-tensorflow-original colored" },
      { name: "n8n", fa: "fas fa-project-diagram" },
      { name: "Cursor", fa: "fas fa-laptop-code" },
      { name: "GitHub Copilot", devicon: "devicon-github-original", mono: true },
      { name: "Claude Code", fa: "fas fa-microchip" },
    ],
    softLabel: "Soft Skills",
    softItems: [
      "Problem Solving",
      "Team Collaboration",
      "Leadership",
      "Adaptability",
      "Critical Thinking",
      "Time Management",
      "Communication",
      "Creativity",
    ],
  },
];

const totalTechnicalSkills = skillCategories.reduce(
  (sum, category) => sum + category.items.length,
  0
);

const totalSoftSkills = skillCategories.reduce(
  (sum, category) => sum + (category.softItems ? category.softItems.length : 0),
  0
);

export const Skills = () => {
  return (
    <motion.section
      id="skills"
      className="skills"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <motion.div className="skills-header" {...fadeInUp}>
        <span className="skills-eyebrow">Tech Stack &amp; Skills</span>
        <h2>Skills &amp; Expertise</h2>
        <p>Combining full-stack proficiency, cloud tooling, and essential soft skills</p>
      </motion.div>

      <div className="skills-container">
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.id}
              className="skills-card"
              custom={index}
              variants={cardVariants}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true, amount: 0.15 }}
            >
              <div className="skills-card-title">
                <span className="skills-card-ico">{category.icon}</span>
                <h3>{category.title}</h3>
              </div>

              {category.type === "tiles" ? (
                <div className="skill-tiles">
                  {category.items.map((item) => (
                    <div key={item.name} className="skill-tile">
                      <span className="skill-tile-icon">{renderIcon(item)}</span>
                      <span className="skill-tile-name">{item.name}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <div className="skill-chips">
                    {category.items.map((item) => (
                      <span key={item.name} className="skill-chip">
                        {renderIcon(item)}
                        <span>{item.name}</span>
                      </span>
                    ))}
                  </div>

                  {category.softItems && (
                    <>
                      <div className="skills-sub-label">{category.softLabel}</div>
                      <div className="skill-chips">
                        {category.softItems.map((softSkill) => (
                          <span key={softSkill} className="skill-chip soft">
                            {softSkill}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Skills Summary */}
      <motion.div
        className="skills-summary"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, delay: 0.15 }}
      >
        <div className="summary-stats">
          <div className="stat-item">
            <span className="stat-number">{totalTechnicalSkills}+</span>
            <span className="stat-label">Technical Skills</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{totalSoftSkills}+</span>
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
