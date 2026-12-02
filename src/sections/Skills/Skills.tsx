import type { ComponentType } from "react";
import { skillGroups } from "../../data/skills";
import { Reveal } from "../../components/Reveal/Reveal";
import { SectionHeading } from "../../components/SectionHeading/SectionHeading";
import {
  CodeIcon,
  DatabaseIcon,
  ServerIcon,
  SmartphoneIcon,
  WrenchIcon,
} from "../../components/Icons";
import "./Skills.css";

type IconComponent = ComponentType<{ size?: number }>;

const GROUP_ICONS: Record<string, IconComponent> = {
  frontend: CodeIcon,
  mobile: SmartphoneIcon,
  backend: ServerIcon,
  database: DatabaseIcon,
  tools: WrenchIcon,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="section section--tinted"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          titleId="skills-title"
          title={
            <>
              The tools I use to <em>build</em>.
            </>
          }
          description="A practical toolkit for frontend work, a little mobile development, and the backend and data services that support real products."
        />

        <div className="skills__grid">
          {skillGroups.map((group, index) => {
            const Icon = GROUP_ICONS[group.id] ?? CodeIcon;

            return (
              <Reveal
                key={group.id}
                delay={index * 60}
                className={`skill-card${group.featured ? " skill-card--featured" : ""}`}
              >
                <div className="skill-card__head">
                  <span className="skill-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.caption}</p>
                  </div>
                </div>

                <ul className="skill-card__items" aria-label={`${group.title} technologies`}>
                  {group.items.map((item) => (
                    <li className="skill-chip" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
