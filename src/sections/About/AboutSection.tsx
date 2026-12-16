import { motion, type Variants } from "motion/react";
import { about } from "../../data/about";
import "../../styles/AboutSection.css";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="about-section"
      aria-labelledby="about-section-heading"
    >
      <motion.article
        className="about-section-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="about-section-sidebar">
          <header className="about-section-header">
            <motion.p className="about-section-eyebrow" variants={itemVariants}>
              {about.eyebrow}
            </motion.p>
            <motion.h2
              id="about-section-heading"
              className="about-section-title"
              variants={itemVariants}
            >
              {about.title}
            </motion.h2>
          </header>

          {/* NEW — gives the left column something to hold onto */}
          <motion.dl className="about-section-meta" variants={itemVariants}>
            <div className="about-section-meta-row">
              <dt>Focus</dt>
              <dd>Frontend engineering, comfortable across the stack</dd>
            </div>
            <div className="about-section-meta-row">
              <dt>Stack</dt>
              <dd>TypeScript, React, Zustand, Supabase</dd>
            </div>
            <div className="about-section-meta-row">
              <dt>Available</dt>
              <dd>Open to frontend roles</dd>
            </div>
          </motion.dl>

          <motion.aside className="about-section-hobby" variants={itemVariants}>
            <p className="about-section-hobby-text">{about.hobby.text}</p>
            <a
              href={about.hobby.href}
              className="about-section-hobby-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{about.hobby.linkLabel}</span>
              <span aria-hidden="true" className="about-section-hobby-arrow">
                ↗
              </span>
            </a>
          </motion.aside>
        </div>

        <div className="about-section-body">
          {about.paragraphs.map((paragraph, index) => (
            <motion.p
              key={index}
              className="about-section-paragraph"
              variants={itemVariants}
            >
              {paragraph}
            </motion.p>
          ))}

          {/* NEW — pull-quote so the text has a rhythm break */}
          <motion.blockquote
            className="about-section-quote"
            variants={itemVariants}
          >
            <p>I learn without tutorials.</p>
            <p>
              I read documentation, search for what I don't know, and use AI for
              syntax and the occasional hint — never to write the project for
              me.
            </p>
          </motion.blockquote>
        </div>
      </motion.article>
    </section>
  );
}
