import Image from "next/image";
import type { Project } from "../../data/types";

export function ProjectScreenshot({
  project,
  imageIndex = 0,
  className = "",
  preview = false,
}: {
  project: Project;
  imageIndex?: number;
  className?: string;
  preview?: boolean;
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

  if (preview) {
    return (
      <Image
        src={imageSrc}
        alt={`${project.title} screenshot ${imageIndex + 1}`}
        fill
        sizes="(min-width: 980px) 560px, 92vw"
        className="object-cover object-top"
        draggable={false}
      />
    );
  }

  return (
    <img
      src={imageSrc}
      loading="lazy"
      decoding="async"
      alt={`${project.title} screenshot ${imageIndex + 1}`}
      className={`object-cover object-top ${className}`}
      draggable={false}
    />
  );
}
