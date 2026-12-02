import type { Project } from "../data/types";
import { FloatSpark, RailGuide } from "./creatures/Cast";
import { ProjectDetail } from "./projects/ProjectDetail";

export function Work({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="band projects-band">
      <FloatSpark className="project-spark project-spark-a" delay={0.2} />
      <FloatSpark className="project-spark project-spark-b" delay={1.3} />
      <div className="band-inner">
        <header className="section-head reveal-up projects-head">
          <div>
            <p className="kicker">Selected work</p>
            <h2>Projects</h2>
            <p className="lede">
              Client work, full-stack apps, and the experiments I build because I want to see if I can.
            </p>
          </div>
          <RailGuide className="projects-mascot" mood="wave" />
        </header>

        <div className="project-list">
          {projects.map((project, index) => (
            <ProjectDetail key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
