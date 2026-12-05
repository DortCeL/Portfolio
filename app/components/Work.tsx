import type { Project } from "../data/types";
import { ProjectDetail } from "./projects/ProjectDetail";
import { ProjectRail } from "./projects/ProjectRail";

export function Work({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="band projects-band">
      <div className="band-inner">
        <header className="section-head reveal-up projects-head">
          <div>
            <h2>My projects</h2>
            <p className="lede">
              Selected client work, full-stack applications, and personal builds.
            </p>
          </div>
        </header>

        <div className="project-stage">
          <ProjectRail
            projects={projects.map((project) => ({
              id: project.id,
              title: project.title,
              accent: project.accent,
            }))}
          />
          <div className="project-list">
            {projects.map((project, index) => (
              <ProjectDetail key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
