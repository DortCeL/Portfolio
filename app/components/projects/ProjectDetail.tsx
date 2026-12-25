"use client";

import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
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
  const [galleryOpen, setGalleryOpen] = useState(false);
  const viewer = useRef<HTMLDialogElement>(null);
  const move = (delta: number) =>
    setScreenshotIndex(current => (current + delta + screenshots.length) % screenshots.length);
  const controls = hasMultipleScreenshots && (
    <>
      <button type="button" className="shot-btn" aria-label="Previous screenshot" onClick={() => move(-1)}>
        <ChevronLeft size={18} />
      </button>
      <button type="button" className="shot-btn" aria-label="Next screenshot" onClick={() => move(1)}>
        <ChevronRight size={18} />
      </button>
    </>
  );

  useEffect(() => {
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const tilt = (event: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion.current || event.buttons || window.matchMedia("(hover: none)").matches) return;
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
      className={`project-row${index % 2 ? " is-flip" : ""}`}
      style={{ ["--accent" as string]: project.accent }}
    >
      <div className="project-visual">
        <div ref={tiltRef} className="shot-tilt" onMouseMove={tilt} onMouseLeave={resetTilt}>
          <div className="window-bar" aria-hidden>
            <i /> {project.title}
            <span>{screenshots.length > 0 && `${visibleIndex + 1} / ${screenshots.length}`}</span>
          </div>
          <div className="shot">
            <div className="shot-parallax">
              <ProjectScreenshot project={project} imageIndex={visibleIndex} preview />
            </div>
            <div className="shot-glow" aria-hidden />
            <span className="shot-status">{project.status ?? "Live"}</span>
            {screenshots.length > 0 && (
              <button type="button" className="shot-expand" aria-label={`Enlarge ${project.title} screenshot`}
                onClick={() => { setGalleryOpen(true); viewer.current?.showModal(); }}>
                <span className="shot-btn"><Maximize2 size={16} /></span>
              </button>
            )}
            {controls && <div className="shot-nav">{controls}</div>}
          </div>
        </div>
        <dialog ref={viewer} onClose={() => setGalleryOpen(false)} className="gallery" aria-label={project.title}
          onClick={event => { if (event.target === event.currentTarget) viewer.current?.close(); }}
          onKeyDown={event => {
            if (!hasMultipleScreenshots) return;
            if (event.key === "ArrowLeft") move(-1);
            if (event.key === "ArrowRight") move(1);
          }}>
          <header>
            <strong>{project.title}</strong>
            <span aria-live="polite">{visibleIndex + 1} / {screenshots.length}</span>
            {controls}
            <button type="button" className="shot-btn" aria-label="Close gallery" onClick={() => viewer.current?.close()}>
              <X size={18} />
            </button>
          </header>
          {galleryOpen && <ProjectScreenshot project={project} imageIndex={visibleIndex} />}
        </dialog>
      </div>

      <div className="project-copy">
        <p className="project-index" aria-hidden>
          File {String(index + 1).padStart(2, "0")}
        </p>
        <h3>{project.title}</h3>
        <p className="project-sub">{project.subtitle}</p>
        <div className="project-notes">
          {project.description.map((point) => (
            <p key={point}>{point}</p>
          ))}
        </div>
        {project.note && <details className="build-note">
          <summary>Build note</summary>
          <p>{project.note}</p>
        </details>}
        <ProjectTags project={project} />
        <div className="project-actions">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
