import { useState, useEffect, useSyncExternalStore } from "react";
import { PROJECTS, type Project } from "../../data/projectData";
import { Minimize2 } from "lucide-react";
import "../../styles/ProjectSection.css";
import {
  subscribeToDesktop,
  getDesktopSnapshot,
  getServerDesktopSnapshot,
} from "../../App";
import { motion, AnimatePresence } from "motion/react";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeId, setActiveId] = useState<Project["id"] | null>(null);

  const isDesktop = useSyncExternalStore(
    subscribeToDesktop,
    getDesktopSnapshot,
    getServerDesktopSnapshot,
  );

  useEffect(() => {
    if (!isDesktop) {
      setSelectedProject(null);
    }
  }, [isDesktop]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    if (selectedProject) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="projects-section"
      aria-labelledby="projects-heading"
    >
      <div className="projects-section__container">
        <header className="projects-section__header">
          <span className="projects-section__eyebrow">Selected Work</span>
          <h2 id="projects-heading" className="projects-section__title">
            Projects
          </h2>
        </header>

        <div className="bento-grid">
          {PROJECTS.map((project: Project) => (
            <motion.article
              key={project.id}
              className={`bento-card bento-card--${project.span}`}
              onClick={() => {
                if (isDesktop) setSelectedProject(project);
                setActiveId(project.id);
              }}
              layoutId={`project-${project.id}`}
              transition={{
                layout: { type: "spring", bounce: 0.15, visualDuration: 0.3 },
              }}
              whileHover={{ y: -4 }}
              style={project.id === activeId ? { zIndex: 1 } : { zIndex: 0 }}
            >
              <div className="bento-card__media">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.imageAlt ?? `${project.title} preview`}
                    loading="lazy"
                  />
                ) : (
                  <div className="bento-card__placeholder" aria-hidden="true">
                    <span>{project.title}</span>
                  </div>
                )}
              </div>

              <div className="bento-card__body">
                <div className="bento-card__top">
                  <h3 className="bento-card__title">{project.title}</h3>
                  <p className="bento-card__tagline">{project.tagline}</p>
                </div>

                <p className="bento-card__description">{project.description}</p>

                {project.highlights && project.highlights.length > 0 && (
                  <ul className="bento-card__highlights">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                <ul className="bento-card__tags" aria-label="Technologies used">
                  {project.techStack.map((tech) => (
                    <li key={tech} className="bento-card__tag">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="bento-card__links">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bento-card__link"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Source Code
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bento-card__link bento-card__link--primary"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <AnimatePresence>
          {isDesktop && selectedProject && (
            <motion.div
              key="backdrop"
              className="project-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            ></motion.div>
          )}
        </AnimatePresence>

        {isDesktop && selectedProject && (
          <>
            <div
              className="project-wrapper"
              onClick={() => setSelectedProject(null)}
            >
              <motion.article
                className="project-expanded"
                onClick={(e) => e.stopPropagation()}
                layoutId={`project-${selectedProject.id}`}
                transition={{
                  layout: { type: "spring", bounce: 0.15, visualDuration: 0.3 },
                }}
              >
                <button
                  type="button"
                  className="project-expanded__close"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  title="Close project"
                >
                  <span aria-hidden="true">
                    <Minimize2 strokeWidth={2.25} size={18} />
                  </span>
                </button>

                {selectedProject.imageUrl && (
                  <div className="project-expanded__media">
                    <img
                      src={selectedProject.imageUrl}
                      alt={
                        selectedProject.imageAlt ??
                        `${selectedProject.title} preview`
                      }
                    />
                  </div>
                )}

                <div className="project-expanded__content">
                  <div className="project-expanded__top bento-card__top">
                    <h2 className="project-expanded__title bento-card__title">
                      {selectedProject.title}
                    </h2>
                    <p className="project-expanded__tagline bento-card__tagline">
                      {selectedProject.tagline}
                    </p>
                  </div>

                  <p className="project-expanded__description bento-card__description">
                    {selectedProject.description}
                  </p>

                  {selectedProject.highlights &&
                    selectedProject.highlights.length > 0 && (
                      <ul className="project-expanded__highlights bento-card__highlights">
                        {selectedProject.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}

                  <ul
                    className="project-expanded__tags bento-card__tags"
                    aria-label="Technologies used"
                  >
                    {selectedProject.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="project-expanded__tag bento-card__tag"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="project-expanded__links bento-card__links">
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-expanded__link bento-card__link"
                    >
                      Source Code
                    </a>

                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bento-card__link bento-card__link--primary"
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
