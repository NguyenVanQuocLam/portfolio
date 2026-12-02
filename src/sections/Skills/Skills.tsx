import type { ComponentType } from "react";
import { skillGroups } from "../../data/skills";
import { Reveal } from "../../components/Reveal/Reveal";
import { SectionHeading } from "../../components/SectionHeading/SectionHeading";
import { useI18n } from "../../i18n";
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
  const { l, t } = useI18n();

  return (
    <section
      id="skills"
      className="section section--tinted"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <SectionHeading
          index="02"
          eyebrow={t("skills.eyebrow")}
          titleId="skills-title"
          title={
            <>
              {t("skills.title.before")}
              <em>{t("skills.title.accent")}</em>
              {t("skills.title.after")}
            </>
          }
          description={t("skills.description")}
        />

        <div className="skills__grid">
          {skillGroups.map((group, index) => {
            const Icon = GROUP_ICONS[group.id] ?? CodeIcon;
            const title = l(group.title);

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
                    <h3>{title}</h3>
                    <p>{l(group.caption)}</p>
                  </div>
                </div>

                <ul
                  className="skill-card__items"
                  aria-label={t("skills.technologiesAria", { title })}
                >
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
