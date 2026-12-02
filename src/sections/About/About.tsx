import { profile } from "../../data/profile";
import { Reveal } from "../../components/Reveal/Reveal";
import { SectionHeading } from "../../components/SectionHeading/SectionHeading";
import {
  BriefcaseIcon,
  GraduationCapIcon,
  SparkIcon,
} from "../../components/Icons";
import "./About.css";

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          index="01"
          eyebrow="About"
          titleId="about-title"
          title={
            <>
              Recent graduate, <em>frontend</em> focus.
            </>
          }
          description="I build interfaces with React and TypeScript, with an eye for clarity, responsiveness and the small interactions that make a page feel right."
        />

        <div className="about__grid">
          <Reveal className="about__copy">
            <p className="about__lead">{profile.about[0]}</p>
            <p>{profile.about[1]}</p>
            <p>{profile.about[2]}</p>

            <div className="about__focus">
              <p className="about__focus-label">Currently focused on</p>
              <ul className="about__chips">
                <li className="chip">React interfaces</li>
                <li className="chip">TypeScript</li>
                <li className="chip">Responsive design</li>
              </ul>
            </div>
          </Reveal>

          <Reveal className="about__aside" delay={120}>
            <article className="info-card">
              <span className="info-card__icon" aria-hidden="true">
                <BriefcaseIcon size={19} />
              </span>
              <h3>Career objective</h3>
              <p>{profile.objective}</p>
            </article>

            <article className="info-card">
              <span className="info-card__icon" aria-hidden="true">
                <GraduationCapIcon size={20} />
              </span>
              <h3>Education</h3>
              <p>{profile.education.school}</p>
              <p className="info-card__meta">
                {profile.education.major} · {profile.education.period}
              </p>
            </article>

            <article className="info-card">
              <span className="info-card__icon" aria-hidden="true">
                <SparkIcon size={19} />
              </span>
              <h3>Interests</h3>
              <p>{profile.interests.join(", ")}</p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
