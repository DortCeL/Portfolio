"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";

type RailProject = {
  id: string;
  title: string;
  accent: string;
};

function projectNodeId(id: string) {
  return `project-${id}`;
}

export function ProjectRail({ projects }: { projects: RailProject[] }) {
  const lenis = useLenis();
  const updateRef = useRef<() => void>(() => {});
  const [active, setActive] = useState(0);

  useLenis(() => {
    updateRef.current();
  });

  useEffect(() => {
    const nodes = projects
      .map((project) => document.getElementById(projectNodeId(project.id)))
      .filter((node): node is HTMLElement => node instanceof HTMLElement);
    if (nodes.length === 0) return;

    let frame = 0;
    const update = () => {
      const focus = window.innerHeight * 0.38;
      let next = 0;
      nodes.forEach((node, index) => {
        if (node.getBoundingClientRect().top <= focus) next = index;
      });
      setActive(next);
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    updateRef.current = requestUpdate;
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      updateRef.current = () => {};
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      cancelAnimationFrame(frame);
    };
  }, [projects]);

  const jumpTo = (project: RailProject, index: number) => {
    const node = document.getElementById(projectNodeId(project.id));
    if (!node) return;
    setActive(index);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis) {
      lenis.scrollTo(node, { offset: -92, duration: reduced ? 0 : 1.05 });
      return;
    }
    node.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  if (projects.length === 0) return null;

  const behind = active;
  const ahead = Math.max(0, projects.length - active - 1);
  const progress = projects.length <= 1 ? 1 : active / (projects.length - 1);

  return (
    <nav
      className="project-rail"
      aria-label={`${behind} projects behind, ${ahead} ahead`}
      style={{ ["--rail-progress" as string]: String(progress) }}
    >
      <div className="project-rail-spine">
        <span className="project-rail-track" aria-hidden="true">
          <span className="project-rail-fill" />
        </span>
        <ol className="project-rail-list">
          {projects.map((project, index) => {
            const place = index < active ? "behind" : index === active ? "current" : "ahead";
            const number = String(index + 1).padStart(2, "0");
            return (
              <li key={project.id}>
                <button
                  type="button"
                  className="project-rail-dot"
                  data-place={place}
                  aria-current={place === "current" ? "true" : undefined}
                  aria-label={`Project ${number}, ${project.title}, ${place}`}
                  style={{ ["--dot" as string]: project.accent }}
                  onClick={() => jumpTo(project, index)}
                >
                  <span className="project-rail-mark" />
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
