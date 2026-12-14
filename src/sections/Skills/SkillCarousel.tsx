import { skillCategories } from "../../data/skills";
import { SkillCard } from "./SkillCard";
import "../../styles/SkillSection.css";

export function SkillCarousel() {
  return (
    <section
      className="skills-section"
      id="skills"
      aria-labelledby="skills-section-heading"
    >
      <article className="skills-section-container">
        <header className="skills-section-header">
          <span className="skills-section-eyebrow">What I work with</span>
          <h2 id="skills-section-heading" className="skills-section-title">
            Skills
          </h2>
        </header>
        <div className="skills-container">
          {skillCategories.map((cat) => (
            <SkillCard card={cat} key={cat.id} />
          ))}
        </div>
      </article>
    </section>
  );
}
