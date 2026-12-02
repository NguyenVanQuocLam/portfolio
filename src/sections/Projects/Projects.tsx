import { profile } from "../../data/profile";
import { projects } from "../../data/projects";
import { ProjectCard } from "../../components/ProjectCard/ProjectCard";
import { Reveal } from "../../components/Reveal/Reveal";
import { SectionHeading } from "../../components/SectionHeading/SectionHeading";
import { ArrowUpRightIcon } from "../../components/Icons";
import { useI18n } from "../../i18n";
import "./Projects.css";

export function Projects() {
  const { t } = useI18n();

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow={t("projects.eyebrow")}
          titleId="projects-title"
          title={
            <>
              {t("projects.title.before")}
              <em>{t("projects.title.accent")}</em>
              {t("projects.title.after")}
            </>
          }
          description={t("projects.description")}
        />

        <div className="projects__list">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 80}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>

        <Reveal className="projects__more">
          <p>{t("projects.more")}</p>
          <a
            className="button button--ghost button--small"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("projects.visitGithub")}
            <ArrowUpRightIcon size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
