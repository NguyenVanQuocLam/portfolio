import { profile } from "../../data/profile";
import { Reveal } from "../../components/Reveal/Reveal";
import { SectionHeading } from "../../components/SectionHeading/SectionHeading";
import { useI18n } from "../../i18n";
import {
  AwardIcon,
  GraduationCapIcon,
} from "../../components/Icons";
import "./Education.css";

export function Education() {
  const { education, certificate } = profile;
  const { l, t } = useI18n();

  return (
    <section
      id="education"
      className="section"
      aria-labelledby="education-title"
    >
      <div className="container">
        <SectionHeading
          index="04"
          eyebrow={t("education.eyebrow")}
          titleId="education-title"
          title={
            <>
              {t("education.title.before")}
              <em>{t("education.title.accent")}</em>
              {t("education.title.after")}
            </>
          }
          description={t("education.description")}
        />

        <div className="education__grid">
          <Reveal className="edu-card">
            <div className="edu-card__head">
              <span className="edu-card__badge" aria-hidden="true">
                {education.shortSchool}
              </span>
              <span className="edu-card__tag">
                <GraduationCapIcon size={13} />
                {l(education.status)}
              </span>
            </div>

            <h3>{l(education.school)}</h3>
            <p className="edu-card__major">{l(education.major)}</p>

            <div className="edu-card__footer">
              <span className="edu-card__period">{education.period}</span>
              <span className="edu-card__location">{l(profile.location)}</span>
            </div>
          </Reveal>

          <Reveal className="edu-card edu-card--certificate" delay={100}>
            <div className="edu-card__head">
              <span
                className="edu-card__badge edu-card__badge--icon"
                aria-hidden="true"
              >
                <AwardIcon size={21} />
              </span>
              <span className="edu-card__tag">{l(certificate.type)}</span>
            </div>

            <h3>{l(certificate.title)}</h3>
            <p className="edu-card__major">
              {t("education.issued", { date: l(certificate.date) })}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
