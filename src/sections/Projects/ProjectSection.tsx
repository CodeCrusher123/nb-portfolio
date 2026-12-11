import { motion } from "motion/react";
import { PROJECTS, type Project } from "../../data/projectData";
import "../../styles/ProjectSection.css";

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

export function ProjectsSection() {
  return (
    <section
      id="work"
      className="section projects-section"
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
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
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
      </div>
    </section>
  );
}
