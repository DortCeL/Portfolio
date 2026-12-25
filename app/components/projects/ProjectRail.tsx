"use client";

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
  const railRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [stick, setStick] = useState<number | null>(null);

  useEffect(() => {
    const rail = railRef.current;
    const nodes = projects.map(project => document.getElementById(projectNodeId(project.id)));
    if (!rail) return;
    let positions: number[] = [];
    let selected = -1;
    const update = () => {
      const next = Math.max(0, positions.findLastIndex(top => top <= window.scrollY + 1));
      if (selected !== next) {
        selected = next;
        setActive(next);
      }
    };
    const measure = () => {
      const y = window.scrollY;
      positions = nodes.map(node => node
        ? node.getBoundingClientRect().top + y - parseFloat(getComputedStyle(node).scrollMarginTop)
        : Infinity);
      setStick(Math.max(0, (window.innerHeight - rail.offsetHeight) / 2));
      update();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    observer.observe(document.body);
    nodes.forEach(node => { if (node) observer.observe(node); });
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", update);
    };
  }, [projects]);

  const jumpTo = (project: RailProject) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(projectNodeId(project.id))?.scrollIntoView({
      behavior: reduced ? "instant" : "smooth",
      block: "start",
    });
  };

  if (projects.length === 0) return null;

  const behind = active;
  const ahead = Math.max(0, projects.length - active - 1);
  const progress = projects.length <= 1 ? 1 : active / (projects.length - 1);

  return (
    <nav
      ref={railRef}
      className="project-rail"
      aria-label={`${behind} projects behind, ${ahead} ahead`}
      style={{
        ["--rail-progress" as string]: String(progress),
        ["--rail-stick" as string]: stick === null ? undefined : `${stick}px`,
      }}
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
                  onClick={() => jumpTo(project)}
                >
                  <span className="project-rail-mark" />
                  <span className="rail-tab">{number} / {project.title}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
