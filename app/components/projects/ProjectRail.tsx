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

function navLine() {
  const nav = document.querySelector(".site-nav");
  if (!(nav instanceof HTMLElement)) return 76;
  return nav.getBoundingClientRect().bottom;
}

export function ProjectRail({ projects }: { projects: RailProject[] }) {
  const lenis = useLenis();
  const railRef = useRef<HTMLElement>(null);
  const projectsRef = useRef(projects);
  const updateRef = useRef<() => void>(() => {});
  const [active, setActive] = useState(0);
  const [stick, setStick] = useState<number | null>(null);
  projectsRef.current = projects;

  useLenis(() => {
    updateRef.current();
  });

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const rail = railRef.current;
      if (rail) {
        const centered = Math.max(0, (window.innerHeight - rail.offsetHeight) / 2);
        setStick((current) => (current === centered ? current : centered));
      }

      const line = navLine();
      const nodes = projectsRef.current
        .map((project) => document.getElementById(projectNodeId(project.id)))
        .filter((node): node is HTMLElement => node instanceof HTMLElement);
      let next = 0;
      nodes.forEach((node, index) => {
        if (node.getBoundingClientRect().top <= line + 1) next = index;
      });
      setActive((current) => (current === next ? current : next));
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
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);

  const jumpTo = (project: RailProject, index: number) => {
    const node = document.getElementById(projectNodeId(project.id));
    if (!node) return;
    setActive(index);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis) {
      const margin = Number.parseFloat(getComputedStyle(node).scrollMarginTop) || 0;
      lenis.scrollTo(node, {
        offset: margin - navLine(),
        duration: reduced ? 0 : 1.05,
        force: true,
      });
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
