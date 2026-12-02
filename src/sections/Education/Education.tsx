import { profile } from "../../data/profile";
import { Reveal } from "../../components/Reveal/Reveal";
import { SectionHeading } from "../../components/SectionHeading/SectionHeading";
import {
  AwardIcon,
  GraduationCapIcon,
} from "../../components/Icons";
import "./Education.css";

export function Education() {
  const { education, certificate } = profile;

  return (
    <section
      id="education"
      className="section"
      aria-labelledby="education-title"
    >
      <div className="container">
        <SectionHeading
          index="04"
          eyebrow="Education & certificates"
          titleId="education-title"
          title={
            <>
              The foundation <em>behind</em> the work.
            </>
          }
          description="A formal background in Information Technology, supported by a cloud computing foundation certificate."
        />

        <div className="education__grid">
          <Reveal className="edu-card">
            <div className="edu-card__head">
              <span className="edu-card__badge" aria-hidden="true">
                UTH
              </span>
              <span className="edu-card__tag">
                <GraduationCapIcon size={13} />
                {education.status}
              </span>
            </div>

            <h3>{education.school}</h3>
            <p className="edu-card__major">{education.major}</p>

            <div className="edu-card__footer">
              <span className="edu-card__period">{education.period}</span>
              <span className="edu-card__location">Vietnam</span>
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
              <span className="edu-card__tag">{certificate.type}</span>
            </div>

            <h3>{certificate.title}</h3>
            <p className="edu-card__major">Issued {certificate.date}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
