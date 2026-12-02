import { profile } from "../../data/profile";
import { Reveal } from "../../components/Reveal/Reveal";
import { useI18n } from "../../i18n";
import {
  ArrowUpRightIcon,
  FacebookIcon,
  GitHubIcon,
  MailIcon,
} from "../../components/Icons";
import "./Contact.css";

export function Contact() {
  const { t } = useI18n();

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact__panel">
          <span className="contact__glow" aria-hidden="true" />

          <p className="contact__eyebrow">
            <span>05</span>
            <span className="contact__rule" aria-hidden="true" />
            {t("contact.eyebrow")}
          </p>

          <h2 className="contact__title" id="contact-title">
            {t("contact.title.before")}
            <em>{t("contact.title.accent")}</em>
            {t("contact.title.after")}
          </h2>

          <p className="contact__lead">{t("contact.lead")}</p>

          <a className="contact__email" href={`mailto:${profile.email}`}>
            <MailIcon size={20} />
            <span>{profile.email}</span>
            <ArrowUpRightIcon size={17} />
          </a>

          <div className="contact__links">
            <a
              className="contact-link"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-link__icon" aria-hidden="true">
                <GitHubIcon size={19} />
              </span>
              <span className="contact-link__text">
                <span>GitHub</span>
                <strong>NguyenVanQuocLam</strong>
              </span>
              <ArrowUpRightIcon size={16} className="contact-link__arrow" />
              <span className="visually-hidden">
                {t("common.opensNewTab")}
              </span>
            </a>

            <a
              className="contact-link"
              href={profile.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-link__icon" aria-hidden="true">
                <FacebookIcon size={19} />
              </span>
              <span className="contact-link__text">
                <span>Facebook</span>
                <strong>teddy.lam.04</strong>
              </span>
              <ArrowUpRightIcon size={16} className="contact-link__arrow" />
              <span className="visually-hidden">
                {t("common.opensNewTab")}
              </span>
            </a>
          </div>

          <p className="contact__note">{t("contact.note")}</p>
        </Reveal>
      </div>
    </section>
  );
}
