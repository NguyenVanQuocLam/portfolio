import type { Project } from "../../data/projects";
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

  return (
    <article
      className="project-card"
      data-cursor-hover
      aria-labelledby={titleId}
    >
      <div className="project-card__content">
        <p className="project-card__meta">
          <span className="project-card__number">Project {number}</span>
          <span className="project-card__dot" aria-hidden="true" />
          <span>{project.role}</span>
        </p>

        <h3 className="project-card__title" id={titleId}>
          {project.name}
          <span>{project.tagline}</span>
        </h3>

        <p className="project-card__overview">{project.overview}</p>

        <ul
          className="project-card__features"
          aria-label={`${project.name} key features`}
        >
          {project.features.map((feature) => (
            <li className="project-feature" key={feature.title}>
              <span className="project-feature__check" aria-hidden="true">
                <CheckIcon size={11} />
              </span>
              <div>
                <strong>{feature.title}</strong>
                <span>{feature.detail}</span>
              </div>
            </li>
          ))}
        </ul>

        <div className="project-card__stack">
          <span className="project-card__stack-label">Tech stack</span>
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
              To be confirmed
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
            Live demo
            <ArrowUpRightIcon size={17} />
            <span className="visually-hidden">
              {" "}
              for {project.name} (opens in a new tab)
            </span>
          </a>
          <a
            className="button button--ghost"
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon size={17} />
            Source code
            <span className="visually-hidden">
              {" "}
              for {project.name} (opens in a new tab)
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
