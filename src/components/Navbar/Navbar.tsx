import { useState, useEffect } from "react";
import "../../styles/Navbar.css";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Tech Stack", href: "#tech-stack" },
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
    <header className="navbar-header">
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
    </header>
  );
}
