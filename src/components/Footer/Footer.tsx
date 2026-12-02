import { profile } from "../../data/profile";
import { ArrowUpRightIcon, ArrowUpIcon } from "../../components/Icons";
import "./Footer.css";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__identity">
            <a className="footer__brand" href="#home">
              <span className="footer__mark" aria-hidden="true">
                {profile.initials}
              </span>
              <span>{profile.name}</span>
              <span className="visually-hidden">— back to top</span>
            </a>
            <p>Building thoughtful interfaces, one detail at a time.</p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
              <ArrowUpRightIcon size={14} />
              <span className="visually-hidden">(opens in a new tab)</span>
            </a>
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href="#home">
              Back to top
              <ArrowUpIcon size={14} />
            </a>
          </nav>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p>Built with React, TypeScript and Vite.</p>
        </div>
      </div>
    </footer>
  );
}
