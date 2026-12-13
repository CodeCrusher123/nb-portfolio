import { useState, useEffect, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS, type Project } from "../../data/projectData";
import { X } from "lucide-react";
import "../../styles/ProjectSection.css";
import {
  subscribeToDesktop,
  getDesktopSnapshot,
  getServerDesktopSnapshot,
} from "../../App";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: index * 0.08,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

const contentVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.25, 0.1, 0.25, 1] as const,
      staggerChildren: 0.07,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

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
          {PROJECTS.map((project: Project, index: number) => (
            <motion.article
              key={project.id}
              className={`bento-card bento-card--${project.span}`}
              layoutId={`project-${project.id}`}
              onClick={() => {
                if (isDesktop) setSelectedProject(project);
              }}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                layout: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
              }}
            >
              <motion.div
                layoutId={`project-image-${project.id}`}
                className="bento-card__media"
                transition={{
                  layout: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
                }}
              >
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
              </motion.div>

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
                  >
                    Source Code
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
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
          ))}
        </div>
        <AnimatePresence>
          {isDesktop && selectedProject && (
            <motion.div
              className="project-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.article
                layoutId={`project-${selectedProject.id}`}
                className="project-expanded"
                onClick={(e) => e.stopPropagation()}
                transition={{
                  layout: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
                }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
              >
                <button
                  className="project-expanded__close"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  title="Close project"
                >
                  <span aria-hidden="true">
                    <X strokeWidth={5} size={18} />
                  </span>
                </button>

                {/* Expanded project image */}
                {selectedProject.imageUrl && (
                  <motion.div
                    layoutId={`project-image-${selectedProject.id}`}
                    className="project-expanded__media"
                    transition={{
                      layout: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
                    }}
                  >
                    <img
                      src={selectedProject.imageUrl}
                      alt={
                        selectedProject.imageAlt ??
                        `${selectedProject.title} preview`
                      }
                    />
                  </motion.div>
                )}

                <motion.div
                  className="project-expanded__content"
                  variants={contentVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                >
                  <motion.div
                    className="project-expanded__top bento-card__top"
                    variants={itemVariants}
                  >
                    <motion.h2 className="project-expanded__title bento-card__title">
                      {selectedProject.title}
                    </motion.h2>
                    <motion.p className="project-expanded__tagline bento-card__tagline">
                      {selectedProject.tagline}
                    </motion.p>
                  </motion.div>
                  <motion.p
                    className="project-expanded__description bento-card__description"
                    variants={itemVariants}
                  >
                    {selectedProject.description}
                  </motion.p>
                  {selectedProject.highlights &&
                    selectedProject.highlights.length > 0 && (
                      <motion.ul
                        className="project-expanded__highlights bento-card__highlights"
                        variants={itemVariants}
                      >
                        {selectedProject.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </motion.ul>
                    )}

                  <motion.ul
                    variants={itemVariants}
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
                  </motion.ul>

                  <motion.div
                    className="project-expanded__links bento-card__links"
                    variants={itemVariants}
                  >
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
                  </motion.div>
                </motion.div>
              </motion.article>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
