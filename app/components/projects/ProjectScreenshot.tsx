import type { Project } from "../../data/types";

export function ProjectScreenshot({
  project,
  imageIndex = 0,
  className = "",
}: {
  project: Project;
  imageIndex?: number;
  className?: string;
}) {
  const imageSrc = project.images?.[imageIndex];

  if (!imageSrc) {
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        style={{ backgroundColor: project.accent }}
      >
        <span className="text-3xl font-black tracking-tighter text-manga-black italic">
          {project.title.slice(0, 2).toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <img
      src={imageSrc}
      alt={`${project.title} screenshot ${imageIndex + 1}`}
      className={`object-cover object-top ${className}`}
      draggable={false}
    />
  );
}
