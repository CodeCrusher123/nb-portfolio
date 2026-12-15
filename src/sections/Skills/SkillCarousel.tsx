import { skillCategories } from "../../data/skills";
import { SkillCard } from "./SkillCard";
import "../../styles/SkillSection.css";
import { useState, useSyncExternalStore } from "react";
import {
  subscribeToDesktop,
  getDesktopSnapshot,
  getServerDesktopSnapshot,
} from "../../App";

export function SkillCarousel() {
  const [activeIndex, setActiveIndex] = useState<number>(2);
  const isDesktop: boolean = useSyncExternalStore(
    subscribeToDesktop,
    getDesktopSnapshot,
    getServerDesktopSnapshot,
  );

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
          {skillCategories.map((cat, cardIndex) => {
            const offset = cardIndex - activeIndex;
            const abs = Math.abs(offset);
            const position = isDesktop
              ? {
                  x: `${offset * 50}%`,
                  scale: 1 - abs * 0.1,
                  filter: `brightness(${1 - abs * 0.1})`,
                  rotateY: Math.sign(offset) * -25,
                }
              : undefined;
            const style = isDesktop
              ? {
                  zIndex: 10 - abs,
                }
              : undefined;
            return (
              <SkillCard
                card={cat}
                key={cat.id}
                position={position}
                style={style}
                onClick={
                  isDesktop ? () => setActiveIndex(cardIndex) : undefined
                }
                isDesktop={isDesktop}
              />
            );
          })}
        </div>
      </article>
    </section>
  );
}
