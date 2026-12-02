import { profile } from "../../data/profile";
import { projects } from "../../data/projects";
import { ProjectCard } from "../../components/ProjectCard/ProjectCard";
import { Reveal } from "../../components/Reveal/Reveal";
import { SectionHeading } from "../../components/SectionHeading/SectionHeading";
import { ArrowUpRightIcon } from "../../components/Icons";
import "./Projects.css";

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow="Projects"
          titleId="projects-title"
          title={
            <>
              Two projects, built <em>end to end</em>.
            </>
          }
          description="Personal products where I handled the interface, the interactions and the details in between. Each card links to the live application and its source code."
        />

        <div className="projects__list">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 80}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>

        <Reveal className="projects__more">
          <p>More experiments and works in progress live on GitHub.</p>
          <a
            className="button button--ghost button--small"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit my GitHub
            <ArrowUpRightIcon size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
