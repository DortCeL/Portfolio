import type { Project, ProjectTag, TagTone } from "../../data/types";
import { AdminButton, Field, FieldGrid, Lines, Section, SelectField } from "../fields";

const tagToneOptions = [
  { value: "", label: "Plain (no color)" },
  { value: "yellow", label: "Yellow" },
  { value: "red", label: "Red" },
  { value: "blue", label: "Blue" },
  { value: "green", label: "Green" },
  { value: "orange", label: "Orange" },
  { value: "purple", label: "Purple" },
];

function tagParts(tag: ProjectTag) {
  return typeof tag === "string" ? { label: tag, tone: "" as const } : { label: tag.label, tone: tag.tone };
}

function blankProject(index: number): Project {
  return {
    id: `p-${Date.now()}`,
    title: `New project ${index + 1}`,
    subtitle: "",
    description: [""],
    stack: [],
    tags: [],
    github: "",
    live: "",
    status: "Live",
    images: [],
    accent: "#c4926a",
    panel: "#1a1714",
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
  const selectedIndex = Math.max(
    0,
    projects.findIndex((project) => project.id === selectedId),
  );
  const selectedProject = projects[selectedIndex];

  const addProject = () => {
    const project = blankProject(projects.length);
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
    <div className="grid gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="space-y-3">
        <div>
          <p className="text-[11px] font-bold tracking-[0.08em] text-[#e8a46a] uppercase">Project list</p>
          <p className="mt-1 text-[11px] text-white/45">Order here is the order on the site.</p>
        </div>
        <div className="space-y-2">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelect(project.id)}
              className={`block w-full rounded-xl border px-3 py-2.5 text-left transition ${
                project.id === selectedProject?.id
                  ? "border-[#e8a46a]/45 bg-[#1c2330] text-[#f4f1ea] shadow-[0_0_0_1px_rgb(232_164_106_/_0.2)]"
                  : "border-white/10 bg-[#0c0f16] text-[#f4f1ea] hover:border-white/25"
              }`}
            >
              <span className="block font-mono text-[10px] tracking-wider text-white/40 uppercase">
                Project {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-0.5 block text-sm font-bold leading-snug">{project.title || "Untitled project"}</span>
            </button>
          ))}
        </div>
        <AdminButton tone="dark" onClick={addProject} className="w-full">
          Add new project
        </AdminButton>
      </aside>

      {selectedProject ? (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0c0f16] px-4 py-3">
            <div>
              <p className="font-mono text-[10px] tracking-wider text-white/40 uppercase">
                Editing project {String(selectedIndex + 1).padStart(2, "0")}
              </p>
              <h3 className="text-lg font-black text-[#f4f1ea]">{selectedProject.title || "Untitled project"}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <AdminButton tone="ghost" onClick={() => onMove(selectedProject.id, -1)}>
                Move up
              </AdminButton>
              <AdminButton tone="ghost" onClick={() => onMove(selectedProject.id, 1)}>
                Move down
              </AdminButton>
              <AdminButton tone="danger" onClick={deleteSelected}>
                Delete project
              </AdminButton>
            </div>
          </div>

          <Section
            title="Title & status"
            description="Main project heading, short subtitle, and the badge shown on the screenshot."
          >
            <FieldGrid>
              <Field
                label="Project title"
                hint="Big heading on the project card"
                value={selectedProject.title}
                onChange={(title) => onPatch(selectedProject.id, { title })}
              />
              <Field
                label="Subtitle"
                hint="One-line summary under the title"
                value={selectedProject.subtitle}
                onChange={(subtitle) => onPatch(selectedProject.id, { subtitle })}
              />
              <Field
                label="Status badge"
                hint='Corner badge on the screenshot. Examples: "Live", "Private", "WIP"'
                value={selectedProject.status ?? ""}
                onChange={(status) => onPatch(selectedProject.id, { status })}
              />
            </FieldGrid>
          </Section>

          <Section
            title="Description"
            description="Bullet points under the project subtitle. One bullet per line."
          >
            <Lines
              label="What you did / project notes"
              hint="Each line becomes one paragraph/bullet on the site."
              value={selectedProject.description}
              onChange={(description) => onPatch(selectedProject.id, { description })}
              rows={7}
              placeholder="Built the trip/member/expense relationships..."
            />
          </Section>

          <Section
            title="Links"
            description="Buttons shown under the project. Leave blank to hide a button."
          >
            <FieldGrid>
              <Field
                label="Live site URL"
                hint='Shown as "View live". Example: https://example.com'
                value={selectedProject.live ?? ""}
                onChange={(live) => onPatch(selectedProject.id, { live })}
                mono
                placeholder="https://"
              />
              <Field
                label="GitHub URL"
                hint="Shown as the GitHub button"
                value={selectedProject.github ?? ""}
                onChange={(github) => onPatch(selectedProject.id, { github })}
                mono
                placeholder="https://github.com/..."
              />
            </FieldGrid>
          </Section>

          <Section
            title="Stack"
            description="Tech list for this project. Comma-separated."
          >
            <Field
              label="Tech stack"
              hint="Example: React, Node.js, MongoDB, Socket.io"
              value={selectedProject.stack.join(", ")}
              onChange={(value) =>
                onPatch(selectedProject.id, {
                  stack: value
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),
                })
              }
              placeholder="React, TypeScript, MongoDB"
            />
          </Section>

          <Section
            title="Badges / tags"
            description="Colored chips shown with the project. Each badge has a label and optional color."
          >
            <div className="space-y-3">
              {selectedProject.tags.length === 0 ? (
                <p className="text-sm text-white/45">No badges yet.</p>
              ) : null}
              {selectedProject.tags.map((tag, index) => {
                const parts = tagParts(tag);
                return (
                  <div
                    key={index}
                    className="grid gap-3 rounded-xl border border-white/10 bg-[#0c0f16] p-3 sm:grid-cols-[minmax(0,1fr)_10rem_auto]"
                  >
                    <Field
                      label={`Badge ${index + 1} label`}
                      value={parts.label}
                      onChange={(label) => {
                        const tone = parts.tone;
                        updateTag(index, tone ? { label, tone } : label);
                      }}
                      placeholder="Full-stack"
                    />
                    <SelectField
                      label="Badge color"
                      value={parts.tone}
                      onChange={(toneValue) => {
                        const tone = toneValue as TagTone | "";
                        updateTag(index, tone ? { label: parts.label, tone } : parts.label);
                      }}
                      options={tagToneOptions}
                    />
                    <div className="flex items-end">
                      <AdminButton
                        tone="danger"
                        className="w-full sm:w-auto"
                        onClick={() =>
                          onPatch(selectedProject.id, {
                            tags: selectedProject.tags.filter((_, tagIndex) => tagIndex !== index),
                          })
                        }
                      >
                        Remove badge
                      </AdminButton>
                    </div>
                  </div>
                );
              })}
              <AdminButton
                tone="primary"
                onClick={() => onPatch(selectedProject.id, { tags: [...selectedProject.tags, "New badge"] })}
              >
                Add badge
              </AdminButton>
            </div>
          </Section>

          <Section
            title="Screenshots"
            description="Images shown in the project media panel. First image is the default."
          >
            <Lines
              label="Screenshot paths / URLs"
              hint='One path or URL per line. Example: /gamebook.png or https://...'
              value={selectedProject.images ?? []}
              onChange={(images) => onPatch(selectedProject.id, { images })}
              rows={4}
              placeholder="/project-shot-1.png"
            />
          </Section>

          <Section
            title="Colors"
            description="Accent color drives the project highlight. Panel color is kept for older layouts."
          >
            <FieldGrid>
              <Field
                label="Accent color"
                hint="Hex color used as the project accent"
                value={selectedProject.accent}
                onChange={(accent) => onPatch(selectedProject.id, { accent })}
                mono
              />
              <Field
                label="Panel color"
                hint="Fallback/background color for the project"
                value={selectedProject.panel}
                onChange={(panel) => onPatch(selectedProject.id, { panel })}
                mono
              />
            </FieldGrid>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/70">
                <span className="h-4 w-4 rounded-full border border-white/15" style={{ background: selectedProject.accent }} />
                Accent preview
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/70">
                <span className="h-4 w-4 rounded-full border border-white/15" style={{ background: selectedProject.panel }} />
                Panel preview
              </div>
            </div>
          </Section>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-white/15 bg-[#0c0f16] p-8 text-center">
          <p className="font-bold text-[#f4f1ea]">No project selected</p>
          <p className="mt-1 text-sm text-white/50">Add a project to start editing.</p>
          <div className="mt-4 flex justify-center">
            <AdminButton tone="primary" onClick={addProject}>
              Add new project
            </AdminButton>
          </div>
        </div>
      )}
    </div>
  );
}
