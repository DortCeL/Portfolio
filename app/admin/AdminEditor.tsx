"use client";

import { useState } from "react";
import type { Profile, Project, SiteContent } from "../data/types";
import { logoutAction, saveContentAction } from "./actions";
import { AboutTab } from "./tabs/AboutTab";
import { ProfileTab } from "./tabs/ProfileTab";
import { ProjectsTab } from "./tabs/ProjectsTab";
import { StatsTab } from "./tabs/StatsTab";
import { StickersTab } from "./tabs/StickersTab";

const tabs = ["Profile", "About", "Stats", "Projects", "Stickers"] as const;
type EditorTab = (typeof tabs)[number];
type SaveState = "idle" | "saving" | "saved" | "error";

export function AdminEditor({
  initial,
  dbReady,
}: {
  initial: SiteContent;
  dbReady: boolean;
}) {
  const [tab, setTab] = useState<EditorTab>("Profile");
  const [content, setContent] = useState(initial);
  const [selectedProjectId, setSelectedProjectId] = useState(initial.projects[0]?.id ?? "");
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const markDirty = () => setSaveState("idle");

  const updateProfile = (patch: Partial<Profile>) => {
    setContent((current) => ({ ...current, profile: { ...current.profile, ...patch } }));
    markDirty();
  };

  const replaceProjects = (projects: Project[]) => {
    setContent((current) => ({ ...current, projects }));
    markDirty();
  };

  const updateProject = (projectId: string, patch: Partial<Project>) => {
    setContent((current) => ({
      ...current,
      projects: current.projects.map((project) =>
        project.id === projectId ? { ...project, ...patch } : project,
      ),
    }));
    markDirty();
  };

  const moveProject = (projectId: string, direction: -1 | 1) => {
    setContent((current) => {
      const index = current.projects.findIndex((project) => project.id === projectId);
      const nextIndex = index + direction;
      if (index < 0 || nextIndex < 0 || nextIndex >= current.projects.length) return current;
      const projects = [...current.projects];
      const [project] = projects.splice(index, 1);
      projects.splice(nextIndex, 0, project);
      return { ...current, projects };
    });
    markDirty();
  };

  const save = async () => {
    setSaveState("saving");
    setErrorMessage("");
    const result = await saveContentAction(content);
    if (result.ok) {
      setSaveState("saved");
      return;
    }
    setSaveState("error");
    setErrorMessage(result.error);
  };

  return (
    <main className="min-h-screen bg-manga-paper px-4 py-8 text-manga-black sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-wider text-manga-orange uppercase">
              // Admin
            </p>
            <h1 className="text-4xl font-black italic">Edit the site</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="/" className="border-2 border-manga-black bg-white px-3 py-2 text-xs font-black uppercase">
              View site
            </a>
            <form action={logoutAction}>
              <button type="submit" className="border-2 border-manga-black bg-white px-3 py-2 text-xs font-black uppercase">
                Log out
              </button>
            </form>
            <button
              type="button"
              onClick={save}
              disabled={saveState === "saving" || !dbReady}
              className="border-2 border-manga-black bg-manga-yellow px-3 py-2 text-xs font-black uppercase shadow-[3px_3px_0_#0c0c0d] disabled:opacity-50"
            >
              {saveState === "saving" ? "Saving..." : saveState === "saved" ? "Saved" : "Save"}
            </button>
          </div>
        </div>

        {!dbReady && (
          <p className="mt-4 border-2 border-manga-red bg-white px-3 py-2 text-sm">
            MONGODB_URI is not set, so saves will fail. The public site is still using the built-in copy.
          </p>
        )}
        {saveState === "error" && (
          <p className="mt-4 border-2 border-manga-red bg-white px-3 py-2 text-sm">{errorMessage}</p>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTab(item)}
              className={`border-2 border-manga-black px-3 py-1.5 text-xs font-black uppercase ${
                tab === item ? "bg-manga-black text-white" : "bg-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <section className="mt-6 border-[3px] border-manga-black bg-white p-4 shadow-[6px_6px_0_#0c0c0d] sm:p-6">
          {tab === "Profile" && <ProfileTab profile={content.profile} onChange={updateProfile} />}
          {tab === "About" && <AboutTab profile={content.profile} onChange={updateProfile} />}
          {tab === "Stats" && <StatsTab profile={content.profile} onChange={updateProfile} />}
          {tab === "Projects" && (
            <ProjectsTab
              projects={content.projects}
              selectedId={selectedProjectId}
              onSelect={setSelectedProjectId}
              onReplace={replaceProjects}
              onPatch={updateProject}
              onMove={moveProject}
            />
          )}
          {tab === "Stickers" && (
            <StickersTab
              stickers={content.stickers}
              onChange={(stickers) => {
                setContent((current) => ({ ...current, stickers }));
                markDirty();
              }}
            />
          )}
        </section>
      </div>
    </main>
  );
}
