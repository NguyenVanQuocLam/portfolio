import { profile } from "../../data/profile";
import { Reveal } from "../../components/Reveal/Reveal";
import { useI18n } from "../../i18n";
import avatarImage from "../../assets/images/avatar.jpg";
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
  const { l, t } = useI18n();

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
              {l(profile.availability)}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="hero__title" id="hero-title">
              {t("hero.title.before")}
              <em>{t("hero.title.accent")}</em>
              {t("hero.title.after")}
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="hero__lead">{l(profile.intro)}</p>
          </Reveal>

          <Reveal delay={240}>
            <div className="hero__actions">
              <a className="button button--primary" href="#projects">
                {t("hero.viewProjects")}
                <ArrowRightIcon size={18} />
              </a>
              <a className="button button--ghost" href="#contact">
                {t("hero.contactMe")}
              </a>
              <a
                className="icon-button"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("hero.githubAria")}
              >
                <GitHubIcon size={20} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="hero__meta">
              <span>
                <MapPinIcon size={15} />
                {l(profile.location)}
              </span>
              <span className="hero__meta-sep" aria-hidden="true" />
              <span>
                <GraduationCapIcon size={16} />
                {profile.education.shortSchool} · {l(profile.education.major)}
              </span>
              <span className="hero__meta-sep" aria-hidden="true" />
              <span>
                <BriefcaseIcon size={15} />
                {l(profile.role)} · {t("common.fresher")}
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
                  {t("hero.openToWork")}
                </span>
                <span className="profile-card__tag">
                  {t("hero.portfolioYear")}
                </span>
              </div>

              <div className="profile-card__avatar">
                <span className="profile-card__orbit" aria-hidden="true">
                  <span className="profile-card__orbit-dot" />
                </span>
                <img
                  className="profile-card__photo"
                  src={avatarImage}
                  alt={t("hero.photoAlt")}
                  width="116"
                  height="116"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>

              <h2 className="profile-card__name">{profile.name}</h2>
              <p className="profile-card__role">
                {l(profile.role)}
                <span aria-hidden="true"> · </span>
                {l(profile.focus)}
              </p>

              <dl className="profile-card__meta">
                <div className="profile-card__row">
                  <dt>{t("hero.location")}</dt>
                  <dd>{l(profile.location)}</dd>
                </div>
                <div className="profile-card__row">
                  <dt>{t("hero.education")}</dt>
                  <dd>
                    {profile.education.shortSchool} ·{" "}
                    {profile.education.period}
                  </dd>
                </div>
                <div className="profile-card__row">
                  <dt>{t("hero.focus")}</dt>
                  <dd>{l(profile.focus)}</dd>
                </div>
              </dl>

              <a
                className="profile-card__github"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon size={17} />
                <span className="visually-hidden">
                  {t("hero.githubHidden")}
                </span>
                <span>NguyenVanQuocLam</span>
                <ArrowUpRightIcon size={15} />
                <span className="visually-hidden">
                  {t("common.opensNewTab")}
                </span>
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
