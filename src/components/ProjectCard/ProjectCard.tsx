import type { Project } from "../../data/projects";
import { useI18n } from "../../i18n";
import {
  ArrowUpRightIcon,
  CheckIcon,
  GitHubIcon,
} from "../Icons";
import { ProjectPreview } from "./ProjectPreview";
import "./ProjectCard.css";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");
  const titleId = `project-${project.slug}-title`;
  const { l, t } = useI18n();

  return (
    <article
      className="project-card"
      data-cursor-hover
      aria-labelledby={titleId}
    >
      <div className="project-card__content">
        <p className="project-card__meta">
          <span className="project-card__number">
            {t("projects.number", { number })}
          </span>
          <span className="project-card__dot" aria-hidden="true" />
          <span>{l(project.role)}</span>
        </p>

        <h3 className="project-card__title" id={titleId}>
          {project.name}
          <span>{l(project.tagline)}</span>
        </h3>

        <p className="project-card__overview">{l(project.overview)}</p>

        <ul
          className="project-card__features"
          aria-label={t("projects.featuresAria", { name: project.name })}
        >
          {project.features.map((feature) => (
            <li className="project-feature" key={feature.title.en}>
              <span className="project-feature__check" aria-hidden="true">
                <CheckIcon size={11} />
              </span>
              <div>
                <strong>{l(feature.title)}</strong>
                <span>{l(feature.detail)}</span>
              </div>
            </li>
          ))}
        </ul>

        <div className="project-card__stack">
          <span className="project-card__stack-label">
            {t("projects.stack")}
          </span>
          {project.stack.length > 0 ? (
            <ul className="project-card__stack-list">
              {project.stack.map((tech) => (
                <li className="chip" key={tech}>
                  {tech}
                </li>
              ))}
            </ul>
          ) : (
            <span className="project-card__stack-pending">
              {t("projects.stackPending")}
            </span>
          )}
        </div>

        <div className="project-card__actions">
          <a
            className="button button--primary"
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("projects.demo")}
            <ArrowUpRightIcon size={17} />
            <span className="visually-hidden">
              {t("projects.demoHidden", { name: project.name })}
            </span>
          </a>
          <a
            className="button button--ghost"
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon size={17} />
            {t("projects.source")}
            <span className="visually-hidden">
              {t("projects.demoHidden", { name: project.name })}
            </span>
          </a>
        </div>
      </div>

      <div className="project-card__preview">
        <ProjectPreview variant={project.preview} />
      </div>
    </article>
  );
}
