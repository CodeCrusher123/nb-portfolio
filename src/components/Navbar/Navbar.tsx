import { useState, useEffect } from "react";
import { motion } from "motion/react";
import "../../styles/Navbar.css";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string | null>("hero");

  useEffect(() => {
    const allSections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            console.log("Intersecting section:", entry.target.id);
            setActiveSection(entry.target.id);
          }
        }),
      { threshold: 0.6 },
    );
    allSections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <motion.header
      className="navbar-header"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      initial={{ x: "-50%" }}
      animate={{ x: "-50%" }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 25,
      }}
    >
      <div className="brand">
        <a href="#hero" className="brand-label">
          NB<span className="accent-dot">.</span>
        </a>
      </div>
      <nav className="navlink-container">
        {navLinks.map((link) => {
          const targetId = link.href.replace("#", "");
          const isActive = activeSection === targetId;

          return (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link ${isActive ? "active" : ""}`}
            >
              {link.label}
            </a>
          );
        })}
      </nav>
      <div className="nav-actions">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="resume-btn"
        >
          Resume
        </a>
      </div>
    </motion.header>
  );
}
