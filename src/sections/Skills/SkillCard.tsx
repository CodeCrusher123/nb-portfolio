import { type SkillCategory } from "../../data/skills";

interface SkillCardProps {
  card: SkillCategory;
}

export function SkillCard({ card }: SkillCardProps) {
  return (
    <div className="card-container">
      <header className="card-header">
        <h3 className="card-title">{card.shortTitle}</h3>
        <p className="card-subtitle">{card.subtitle}</p>
      </header>
      <div className="card-content">
        <ul className="card-skills">
          {card.skills.map((skill) => (
            <li key={skill.name} className="card-skill-list">
              <span className="card-skill-name">{skill.name}</span>
              {skill.context && (
                <span className="card-skill-context">{skill.context}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
