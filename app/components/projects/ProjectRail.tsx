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

function easeInOutSine(t: number) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function layoutTop(node: HTMLElement) {
  const top = node.getBoundingClientRect().top;
  const raw = getComputedStyle(node).transform;
  if (!raw || raw === "none") return top;
  const match = raw.match(/matrix(?:3d)?\(([^)]+)\)/);
  if (!match) return top;
  const parts = match[1].split(",").map((value) => Number.parseFloat(value));
  const ty = parts.length === 16 ? parts[13] : parts[5];
  return Number.isFinite(ty) ? top - ty : top;
}

function mobileJump() {
  return window.matchMedia("(max-width: 960px), (hover: none) and (pointer: coarse)").matches;
}

export function ProjectRail({ projects }: { projects: RailProject[] }) {
  const lenis = useLenis();
  const railRef = useRef<HTMLElement>(null);
  const projectsRef = useRef(projects);
  const updateRef = useRef<() => void>(() => {});
  const [active, setActive] = useState(0);
  const [stick, setStick] = useState<number | null>(null);
  const jumpingRef = useRef(0);
  const jumpFrameRef = useRef(0);
  const unhookGestureRef = useRef<(() => void) | null>(null);
  projectsRef.current = projects;

  useLenis(() => {
    updateRef.current();
  });

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (jumpingRef.current) return;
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
      cancelAnimationFrame(jumpFrameRef.current);
      unhookGestureRef.current?.();
      unhookGestureRef.current = null;
      if (jumpingRef.current) {
        jumpingRef.current = 0;
        document.documentElement.classList.remove("is-rail-jump");
      }
    };
  }, []);

  const stopJump = () => {
    jumpingRef.current = 0;
    cancelAnimationFrame(jumpFrameRef.current);
    unhookGestureRef.current?.();
    unhookGestureRef.current = null;
    document.documentElement.classList.remove("is-rail-jump");
  };

  const finishJump = (id: number) => {
    if (jumpingRef.current !== id) return;
    stopJump();
    updateRef.current();
  };

  const jumpTo = (project: RailProject, index: number) => {
    const node = document.getElementById(projectNodeId(project.id));
    if (!node) return;
    setActive(index);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const line = navLine();

    if (!mobileJump() || reduced) {
      stopJump();
      if (lenis) {
        const margin = Number.parseFloat(getComputedStyle(node).scrollMarginTop) || 0;
        lenis.scrollTo(node, {
          offset: margin - line,
          duration: reduced ? 0 : 1.05,
          force: true,
        });
        return;
      }
      node.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      return;
    }

    stopJump();
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const target = Math.min(maxScroll, Math.max(0, window.scrollY + layoutTop(node) - line));
    const start = window.scrollY;
    const distance = target - start;
    if (Math.abs(distance) < 2) return;

    const id = 1;
    jumpingRef.current = id;
    document.documentElement.classList.add("is-rail-jump");
    const duration = Math.min(1900, Math.max(520, Math.abs(distance) / 1.8));
    // Pin the position first so a leftover touch fling does not fight the jump.
    window.scrollTo(0, start);
    const started = performance.now();

    const release = () => finishJump(id);
    const detach = () => {
      window.removeEventListener("pointerdown", release);
      window.removeEventListener("wheel", release);
    };
    unhookGestureRef.current = detach;
    window.addEventListener("pointerdown", release, { passive: true });
    window.addEventListener("wheel", release, { passive: true });

    const step = (now: number) => {
      if (jumpingRef.current !== id) return;
      const progress = Math.min(1, Math.max(0, (now - started) / duration));
      window.scrollTo(0, start + distance * easeInOutSine(progress));
      if (progress < 1) {
        jumpFrameRef.current = requestAnimationFrame(step);
        return;
      }
      window.scrollTo(0, target);
      lenis?.scrollTo(target, { immediate: true, force: true });
      finishJump(id);
    };

    jumpFrameRef.current = requestAnimationFrame(step);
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
