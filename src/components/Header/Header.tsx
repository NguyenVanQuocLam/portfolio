import { useEffect, useRef, useState } from "react";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "../Icons";
import { useActiveSection } from "../../hooks/useActiveSection";
import "./Header.css";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

const SECTION_IDS = SECTIONS.map((section) => section.id);

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;

      progressRef.current?.style.setProperty(
        "transform",
        `scaleX(${progress})`,
      );
      setScrolled(window.scrollY > 10);
    };

    const onScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const desktop = window.matchMedia("(min-width: 901px)");
    const onBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpointChange);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpointChange);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-menu-open" : ""}`}
    >
      <div className="container site-header__inner">
        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
        >
          <span className="brand__mark" aria-hidden="true">
            QL
          </span>
          <span className="brand__text">
            quốc lâm<span aria-hidden="true">.</span>
          </span>
          <span className="visually-hidden">— back to top</span>
        </a>

        <nav className="main-nav" aria-label="Primary navigation">
          <ul>
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  className={`main-nav__link${activeSection === section.id ? " is-active" : ""}`}
                  href={`#${section.id}`}
                  aria-current={
                    activeSection === section.id ? "location" : undefined
                  }
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <a
            className="button button--primary button--small header-cta"
            href="#contact"
          >
            Let&rsquo;s talk
            <ArrowUpRightIcon size={16} />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      <span
        className="site-header__progress"
        ref={progressRef}
        aria-hidden="true"
      />

      <div
        id="mobile-navigation"
        className="mobile-nav"
        hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          <ul>
            {SECTIONS.map((section, index) => (
              <li key={section.id}>
                <a
                  className="mobile-nav__link"
                  href={`#${section.id}`}
                  aria-current={
                    activeSection === section.id ? "location" : undefined
                  }
                  onClick={closeMenu}
                >
                  <span className="mobile-nav__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          className="button button--primary mobile-nav__cta"
          href="#contact"
          onClick={closeMenu}
        >
          Let&rsquo;s talk
          <ArrowUpRightIcon size={17} />
        </a>
      </div>
    </header>
  );
}
