import { motion } from "motion/react";
import "../../styles/HeroSection.css";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1] as const, //Smooth cubic-bezier curve
    },
  },
};

export function HeroSection() {
  return (
    <section id="hero" className="hero-section">
      <motion.div
        className="hero-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* 1. Status / Role Badge */}
        <motion.div className="hero-badge" variants={itemVariants}>
          <span className="badge-dot"></span>
          Frontend Developer • React & TypeScript
        </motion.div>

        {/* 2. Main Editorial Headline */}
        <motion.h1 className="hero-title" variants={itemVariants}>
          I build digital experiences that{" "}
          <span className="accent-text">solve real problems.</span>
        </motion.h1>

        {/* 3. Sub-heading / Value Proposition */}
        <motion.p className="hero-description" variants={itemVariants}>
          Focused on building responsive, performant web applications with clean
          architecture and crisp user interfaces.
        </motion.p>

        {/* 4. Call-to-Action Group */}
        <motion.div className="hero-actions" variants={itemVariants}>
          <a href="#work" className="btn btn-primary">
            View Work
          </a>
          <a href="#contact" className="btn btn-secondary">
            Get in Touch
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
