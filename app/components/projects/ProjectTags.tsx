import { tagLabel, tagTone } from "../../data/types";
import type { Project } from "../../data/types";

export function ProjectTags({ project }: { project: Project }) {
  return (
    <div className="tag-row">
      {project.tags.map((tag) => {
        const tone = tagTone(tag);
        return (
          <span key={tagLabel(tag)} className={`soft-tag${tone ? ` soft-tag--${tone}` : ""}`}>
            {tagLabel(tag)}
          </span>
        );
      })}
    </div>
  );
}
