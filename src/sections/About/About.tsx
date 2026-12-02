import { profile } from "../../data/profile";
import { Reveal } from "../../components/Reveal/Reveal";
import { SectionHeading } from "../../components/SectionHeading/SectionHeading";
import { useI18n } from "../../i18n";
import {
  BriefcaseIcon,
  GraduationCapIcon,
  SparkIcon,
} from "../../components/Icons";
import "./About.css";

export function About() {
  const { l, t } = useI18n();

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          index="01"
          eyebrow={t("about.eyebrow")}
          titleId="about-title"
          title={
            <>
              {t("about.title.before")}
              <em>{t("about.title.accent")}</em>
              {t("about.title.after")}
            </>
          }
          description={t("about.description")}
        />

        <div className="about__grid">
          <Reveal className="about__copy">
            <p className="about__lead">{l(profile.about[0])}</p>
            <p>{l(profile.about[1])}</p>
            <p>{l(profile.about[2])}</p>

            <div className="about__focus">
              <p className="about__focus-label">{t("about.focusLabel")}</p>
              <ul className="about__chips">
                <li className="chip">{t("about.chip.react")}</li>
                <li className="chip">{t("about.chip.typescript")}</li>
                <li className="chip">{t("about.chip.responsive")}</li>
              </ul>
            </div>
          </Reveal>

          <Reveal className="about__aside" delay={120}>
            <article className="info-card">
              <span className="info-card__icon" aria-hidden="true">
                <BriefcaseIcon size={19} />
              </span>
              <h3>{t("about.objective")}</h3>
              <p>{l(profile.objective)}</p>
            </article>

            <article className="info-card">
              <span className="info-card__icon" aria-hidden="true">
                <GraduationCapIcon size={20} />
              </span>
              <h3>{t("about.education")}</h3>
              <p>{l(profile.education.school)}</p>
              <p className="info-card__meta">
                {l(profile.education.major)} · {profile.education.period}
              </p>
            </article>

            <article className="info-card">
              <span className="info-card__icon" aria-hidden="true">
                <SparkIcon size={19} />
              </span>
              <h3>{t("about.interests")}</h3>
              <p>{profile.interests.map((interest) => l(interest)).join(", ")}</p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
