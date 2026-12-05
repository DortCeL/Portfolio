"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { Project } from "../../data/types";
import { ProjectLinks } from "./ProjectLinks";
import { ProjectScreenshot } from "./ProjectScreenshot";
import { ProjectTags } from "./ProjectTags";

export function ProjectDetail({ project, index }: { project: Project; index: number }) {
  const screenshots = project.images ?? [];
  const [screenshotIndex, setScreenshotIndex] = useState(0);
  const tiltRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useRef(false);
  const visibleIndex = screenshots.length ? screenshotIndex % screenshots.length : 0;
  const hasMultipleScreenshots = screenshots.length > 1;

  useEffect(() => {
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const tilt = (event: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion.current) return;
    const frame = tiltRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    frame.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg)`;
  };

  const resetTilt = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <article
      id={`project-${project.id}`}
      className={`project-row reveal-up${index % 2 ? " is-flip" : ""}`}
      style={{ ["--accent" as string]: project.accent }}
    >
      <div className="project-visual">
        <div ref={tiltRef} className="shot-tilt" onMouseMove={tilt} onMouseLeave={resetTilt}>
          <div className="shot">
            <div className="shot-parallax">
              <ProjectScreenshot project={project} imageIndex={visibleIndex} className="h-full w-full" />
            </div>
            <div className="shot-glow" aria-hidden />
            <span className="shot-status">{project.status ?? "Live"}</span>
            {hasMultipleScreenshots && (
              <div className="shot-nav">
                <button
                  type="button"
                  className="shot-btn"
                  aria-label="Previous screenshot"
                  onClick={() => setScreenshotIndex((current) => (current - 1 + screenshots.length) % screenshots.length)}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="shot-btn"
                  aria-label="Next screenshot"
                  onClick={() => setScreenshotIndex((current) => (current + 1) % screenshots.length)}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="project-copy">
        <p className="project-index" aria-hidden>
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3>{project.title}</h3>
        <p className="project-sub">{project.subtitle}</p>
        <div className="project-notes">
          {project.description.map((point) => (
            <p key={point}>{point}</p>
          ))}
        </div>
        <ProjectTags project={project} />
        <div className="project-actions">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
