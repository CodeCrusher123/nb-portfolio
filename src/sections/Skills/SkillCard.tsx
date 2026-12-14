import { type SkillCategory } from "../../data/skills";
import { motion } from "motion/react";

interface SkillCardProps {
  card: SkillCategory;
  position: {
    x: string;
    scale: number;
    filter: string;
    rotateY: number;
  };
  style: {
    zIndex: number;
  };
  onClick: () => void;
}

export function SkillCard({ card, position, style, onClick }: SkillCardProps) {
  return (
    <motion.div
      className="card-container"
      style={style}
      animate={position}
      transition={{ type: "spring", stiffness: 300, damping: 40 }}
      onClick={onClick}
    >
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
    </motion.div>
  );
}
