import type { Project, ProjectTag, TagTone } from "../../data/types";
import { Field, Lines } from "../fields";

const tagTones: Array<TagTone | ""> = ["", "yellow", "red", "blue", "green", "orange", "purple"];

function tagParts(tag: ProjectTag) {
  return typeof tag === "string" ? { label: tag, tone: "" as const } : { label: tag.label, tone: tag.tone };
}

function blankProject(): Project {
  return {
    id: `p-${Date.now()}`,
    title: "New project",
    subtitle: "",
    description: [""],
    stack: [],
    tags: [],
    github: "",
    live: "",
    status: "live",
    images: [],
    accent: "#facc15",
    panel: "#fef3c7",
  };
}

export function ProjectsTab({
  projects,
  selectedId,
  onSelect,
  onReplace,
  onPatch,
  onMove,
}: {
  projects: Project[];
  selectedId: string;
  onSelect: (projectId: string) => void;
  onReplace: (projects: Project[]) => void;
  onPatch: (projectId: string, patch: Partial<Project>) => void;
  onMove: (projectId: string, direction: -1 | 1) => void;
}) {
  const selectedProject = projects.find((project) => project.id === selectedId) ?? projects[0];

  const addProject = () => {
    const project = blankProject();
    onReplace([...projects, project]);
    onSelect(project.id);
  };

  const deleteSelected = () => {
    if (!selectedProject) return;
    const remaining = projects.filter((project) => project.id !== selectedProject.id);
    onReplace(remaining);
    onSelect(remaining[0]?.id ?? "");
  };

  const updateTag = (index: number, nextTag: ProjectTag) => {
    if (!selectedProject) return;
    onPatch(selectedProject.id, {
      tags: selectedProject.tags.map((tag, tagIndex) => (tagIndex === index ? nextTag : tag)),
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <div className="space-y-2">
        {projects.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelect(project.id)}
            className={`block w-full border-2 border-manga-black px-2 py-1.5 text-left text-sm font-bold ${
              project.id === selectedProject?.id ? "bg-manga-yellow" : "bg-white"
            }`}
          >
            {project.title || "Untitled"}
          </button>
        ))}
        <button
          type="button"
          onClick={addProject}
          className="w-full border-2 border-manga-black bg-manga-black px-2 py-1.5 text-xs font-black text-white uppercase"
        >
          Add project
        </button>
      </div>

      {selectedProject && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => onMove(selectedProject.id, -1)} className="border-2 border-manga-black px-2 py-1 text-xs font-black uppercase">Up</button>
            <button type="button" onClick={() => onMove(selectedProject.id, 1)} className="border-2 border-manga-black px-2 py-1 text-xs font-black uppercase">Down</button>
            <button type="button" onClick={deleteSelected} className="border-2 border-manga-red px-2 py-1 text-xs font-black text-manga-red uppercase">
              Delete
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Title" value={selectedProject.title} onChange={(title) => onPatch(selectedProject.id, { title })} />
            <Field label="Subtitle" value={selectedProject.subtitle} onChange={(subtitle) => onPatch(selectedProject.id, { subtitle })} />
            <Field label="Status" value={selectedProject.status ?? ""} onChange={(status) => onPatch(selectedProject.id, { status })} />
            <Field label="GitHub" value={selectedProject.github ?? ""} onChange={(github) => onPatch(selectedProject.id, { github })} />
            <Field label="Live URL" value={selectedProject.live ?? ""} onChange={(live) => onPatch(selectedProject.id, { live })} />
            <Field label="Accent" value={selectedProject.accent} onChange={(accent) => onPatch(selectedProject.id, { accent })} />
            <Field label="Panel color" value={selectedProject.panel} onChange={(panel) => onPatch(selectedProject.id, { panel })} />
          </div>
          <Lines
            label="What you did"
            hint="One bullet per line."
            value={selectedProject.description}
            onChange={(description) => onPatch(selectedProject.id, { description })}
          />
          <Field
            label="Stack"
            value={selectedProject.stack.join(", ")}
            onChange={(value) =>
              onPatch(selectedProject.id, {
                stack: value.split(",").map((item) => item.trim()).filter(Boolean),
              })
            }
          />
          <Lines
            label="Screenshots"
            hint="One path or URL per line, like /gamebook.png"
            value={selectedProject.images ?? []}
            onChange={(images) => onPatch(selectedProject.id, { images })}
            rows={3}
          />
          <div className="space-y-2">
            <p className="font-mono text-[10px] font-bold tracking-wider text-manga-orange uppercase">Tags</p>
            {selectedProject.tags.map((tag, index) => {
              const parts = tagParts(tag);
              return (
                <div key={index} className="grid gap-2 sm:grid-cols-[1fr_9rem_auto]">
                  <input
                    value={parts.label}
                    onChange={(event) => {
                      const tone = parts.tone;
                      updateTag(index, tone ? { label: event.target.value, tone } : event.target.value);
                    }}
                    className="border-2 border-manga-black px-2 py-1.5 text-sm"
                  />
                  <select
                    value={parts.tone}
                    onChange={(event) => {
                      const tone = event.target.value as TagTone | "";
                      updateTag(index, tone ? { label: parts.label, tone } : parts.label);
                    }}
                    className="border-2 border-manga-black bg-white px-2 py-1.5 text-sm"
                  >
                    {tagTones.map((tone) => (
                      <option key={tone || "none"} value={tone}>
                        {tone || "plain"}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      onPatch(selectedProject.id, {
                        tags: selectedProject.tags.filter((_, tagIndex) => tagIndex !== index),
                      })
                    }
                    className="border-2 border-manga-black px-2 text-xs font-black uppercase"
                  >
                    Remove
                  </button>
                </div>
              );
            })}
            <button
              type="button"
              onClick={() => onPatch(selectedProject.id, { tags: [...selectedProject.tags, "New tag"] })}
              className="border-2 border-manga-black bg-manga-yellow px-3 py-1.5 text-xs font-black uppercase"
            >
              Add tag
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
