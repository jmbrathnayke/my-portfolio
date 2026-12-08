import { motion } from "framer-motion";
import pandoraImage from "../assets/1786508788843.jpg";

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const achievementsData = [
  {
    id: 1,
    badge: "2nd Place • 1st Runner-Up",
    badgeIcon: "fas fa-trophy",
    year: "2026",
    title: "Pandora '26 — RAG Builderthon",
    organization:
      "Team Zeylix • Association of Software Engineering (ASE) & Faculty of Computing, NSBM",
    description:
      "Secured 2nd Place (1st Runner-Up, Rs. 20,000 Prize) with Team Zeylix by building a working Retrieval-Augmented Generation (RAG) solution from scratch under a tight deadline—packing architecture thinking, testing, and iteration into a short window.",
    metaLabel: "Team Zeylix — Teammates",
    metaValue: "Lakshitha Wijerathne • Malindu Duwage • Nipuna Gunasingha",
    footnote:
      "Organized by the Association of Software Engineering (ASE) & Faculty of Computing, NSBM Green University.",
    tags: ["#Pandora26", "#RAG", "#NSBM", "#AIEngineering"],
    image: pandoraImage,
    imageAlt:
      "Team Zeylix receiving the 1st Runner-Up (2nd Place) award at Pandora '26 RAG Builderthon at NSBM Green University",
  },
  {
    id: 2,
    badge: "Graduated",
    badgeIcon: "fas fa-graduation-cap",
    year: "2026",
    title: "BSc (Hons) in Management Information Systems (Special)",
    organization: "NSBM Green University — Colombo, Sri Lanka",
    description:
      "Successfully graduated with Second Class (Lower Division) Honours (GPA: 3.14 / 4.00), completing a four-year special honours degree focused on full-stack software engineering, cloud architectures, and a final-year AI research project (HEC AI E-Governance Platform) for Sri Lanka's Department of Wildlife Conservation.",
    metaLabel: "Academic Standing",
    metaValue: "Second Class (Lower Division) • GPA 3.14 / 4.00 • 2022 — 2026",
    footnote:
      "Final-year research built an offline-first, trilingual AI PWA with in-browser TensorFlow.js classification.",
    tags: ["#BScHons", "#MISGraduate", "#NSBM", "#FinalYearResearch"],
    graduationVisual: true,
  },
];

export const Achievements = () => {
  return (
    <motion.section
      id="achievements"
      className="achievements-section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="achievements-header"
        variants={fadeInUp}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <span className="achievements-eyebrow">Milestones &amp; Recognition</span>
        <h2>Achievements</h2>
        <p>Key academic milestones and competitive engineering highlights</p>
      </motion.div>

      <div className="achievements-grid">
        {achievementsData.map((item, index) => (
          <motion.article
            key={item.id}
            className="achievement-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: index * 0.12 }}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
          >
            <div className="achievement-media">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="achievement-image"
                  loading="lazy"
                />
              ) : (
                <div className="achievement-graduation-visual">
                  <div className="achievement-grad-emblem">
                    <i className="fas fa-graduation-cap"></i>
                  </div>
                  <span className="achievement-grad-eyebrow">CLASS OF 2026</span>
                  <span className="achievement-grad-degree">BSc (Hons) MIS</span>
                  <span className="achievement-grad-pill">
                    Second Class (Lower Division) • GPA 3.14 / 4.00
                  </span>
                </div>
              )}

              <span className="achievement-badge-rank">
                <i className={item.badgeIcon}></i>
                {item.badge}
              </span>
              <span className="achievement-badge-year">{item.year}</span>
            </div>

            <div className="achievement-body">
              <span className="achievement-org">{item.organization}</span>
              <h3>{item.title}</h3>
              <p className="achievement-description">{item.description}</p>

              <div className="achievement-meta-box">
                <span className="achievement-meta-label">{item.metaLabel}</span>
                <span className="achievement-meta-value">{item.metaValue}</span>
              </div>

              {item.footnote && (
                <p className="achievement-footnote">{item.footnote}</p>
              )}

              <div className="achievement-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
};
