import { profile } from "../../data/profile";
import { Reveal } from "../../components/Reveal/Reveal";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BriefcaseIcon,
  GitHubIcon,
  GraduationCapIcon,
  MapPinIcon,
} from "../../components/Icons";
import "./Hero.css";

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__glow hero__glow--one" />
        <div className="hero__glow hero__glow--two" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <Reveal>
            <p className="hero__eyebrow">
              <span className="hero__status-dot" aria-hidden="true" />
              {profile.availability}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="hero__title" id="hero-title">
              Building <em>modern web</em> experiences with React and
              TypeScript.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="hero__lead">{profile.intro}</p>
          </Reveal>

          <Reveal delay={240}>
            <div className="hero__actions">
              <a className="button button--primary" href="#projects">
                View projects
                <ArrowRightIcon size={18} />
              </a>
              <a className="button button--ghost" href="#contact">
                Contact me
              </a>
              <a
                className="icon-button"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <GitHubIcon size={20} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="hero__meta">
              <span>
                <MapPinIcon size={15} />
                {profile.location}
              </span>
              <span className="hero__meta-sep" aria-hidden="true" />
              <span>
                <GraduationCapIcon size={16} />
                {profile.education.shortSchool} · {profile.education.major}
              </span>
              <span className="hero__meta-sep" aria-hidden="true" />
              <span>
                <BriefcaseIcon size={15} />
                {profile.role} · Fresher
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal className="hero__visual" delay={180}>
          <div className="hero__card-wrap">
            <div className="profile-card">
              <div className="profile-card__top">
                <span className="profile-card__status">
                  <span className="hero__status-dot" aria-hidden="true" />
                  Open to work
                </span>
                <span className="profile-card__tag">Portfolio · 2026</span>
              </div>

              <div className="profile-card__avatar" aria-hidden="true">
                <span className="profile-card__orbit">
                  <span className="profile-card__orbit-dot" />
                </span>
                <span className="profile-card__monogram">
                  {profile.initials}
                </span>
              </div>

              <h2 className="profile-card__name">{profile.name}</h2>
              <p className="profile-card__role">
                {profile.role}
                <span aria-hidden="true"> · </span>
                {profile.focus}
              </p>

              <dl className="profile-card__meta">
                <div className="profile-card__row">
                  <dt>Location</dt>
                  <dd>{profile.location}</dd>
                </div>
                <div className="profile-card__row">
                  <dt>Education</dt>
                  <dd>
                    {profile.education.shortSchool} ·{" "}
                    {profile.education.period}
                  </dd>
                </div>
                <div className="profile-card__row">
                  <dt>Focus</dt>
                  <dd>ReactJS · TypeScript</dd>
                </div>
              </dl>

              <a
                className="profile-card__github"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon size={17} />
                <span className="visually-hidden">GitHub profile: </span>
                <span>NguyenVanQuocLam</span>
                <ArrowUpRightIcon size={15} />
                <span className="visually-hidden">(opens in a new tab)</span>
              </a>
            </div>

            <span className="float-chip float-chip--react" aria-hidden="true">
              ReactJS
            </span>
            <span className="float-chip float-chip--ts" aria-hidden="true">
              TypeScript
            </span>
            <span className="float-chip float-chip--flutter" aria-hidden="true">
              Flutter
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
