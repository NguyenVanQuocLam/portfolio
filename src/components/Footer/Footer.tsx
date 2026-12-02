import { profile } from "../../data/profile";
import avatarImage from "../../assets/images/avatar.jpg";
import { ArrowUpRightIcon, ArrowUpIcon } from "../../components/Icons";
import { useI18n } from "../../i18n";
import "./Footer.css";

export function Footer() {
  const year = new Date().getFullYear();
  const { t } = useI18n();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__identity">
            <a className="footer__brand" href="#home">
              <span className="footer__mark" aria-hidden="true">
                <img
                  src={avatarImage}
                  alt=""
                  width="32"
                  height="32"
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span>{profile.name}</span>
              <span className="visually-hidden">
                {t("footer.backToTopHidden")}
              </span>
            </a>
            <p>{t("footer.tagline")}</p>
          </div>

          <nav className="footer__nav" aria-label={t("footer.navAria")}>
            <a href="#projects">{t("footer.projects")}</a>
            <a href="#contact">{t("footer.contact")}</a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
              <ArrowUpRightIcon size={14} />
              <span className="visually-hidden">
                {t("common.opensNewTab")}
              </span>
            </a>
            <a href={`mailto:${profile.email}`}>{t("footer.email")}</a>
            <a href="#home">
              {t("footer.backToTop")}
              <ArrowUpIcon size={14} />
            </a>
          </nav>
        </div>

        <div className="footer__bottom">
          <p>{t("footer.rights", { year, name: profile.name })}</p>
          <p>{t("footer.builtWith")}</p>
        </div>
      </div>
    </footer>
  );
}
