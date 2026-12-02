"use client";

import { useState } from "react";
import type { Profile, Project, SiteContent } from "../data/types";
import { logoutAction, saveContentAction } from "./actions";
import { AdminButton } from "./fields";
import { AboutTab } from "./tabs/AboutTab";
import { ProfileTab } from "./tabs/ProfileTab";
import { ProjectsTab } from "./tabs/ProjectsTab";
import { StatsTab } from "./tabs/StatsTab";
import { StickersTab } from "./tabs/StickersTab";

const tabs = [
  {
    id: "Profile",
    label: "Hero & profile",
    blurb: "Name, role, location badge, CV, social links, photo",
  },
  {
    id: "About",
    label: "About me",
    blurb: "Bio paragraphs in the About section",
  },
  {
    id: "Stats",
    label: "Education & skills",
    blurb: "School timeline, university, skills, tools",
  },
  {
    id: "Projects",
    label: "Projects",
    blurb: "Titles, badges, descriptions, live & GitHub links",
  },
  {
    id: "Stickers",
    label: "Stickers",
    blurb: "Optional decorative stickers",
  },
] as const;

type EditorTab = (typeof tabs)[number]["id"];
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

  const activeTab = tabs.find((item) => item.id === tab) ?? tabs[0];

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
    <main className="px-4 py-8 text-[#f4f1ea] sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-wider text-[#e8a46a] uppercase">
              Portfolio admin
            </p>
            <h1 className="mt-1 text-4xl font-black tracking-tight text-[#f4f1ea]">Edit site content</h1>
            <p className="mt-2 max-w-xl text-sm text-white/55">
              Every field below maps to something visible on the public site. Labels say exactly what each
              control changes.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="/"
              className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#1a1f2b] px-3 py-2 text-xs font-black tracking-wide text-[#f4f1ea] uppercase transition hover:border-white/30 hover:bg-[#222836]"
            >
              View live site
            </a>
            <form action={logoutAction}>
              <AdminButton type="submit" tone="ghost">
                Log out
              </AdminButton>
            </form>
            <AdminButton tone="primary" onClick={save} disabled={saveState === "saving" || !dbReady}>
              {saveState === "saving"
                ? "Saving changes..."
                : saveState === "saved"
                  ? "All changes saved"
                  : "Save changes"}
            </AdminButton>
          </div>
        </div>

        {!dbReady && (
          <p className="mt-5 rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
            <strong>Database not connected.</strong> Set <code className="font-mono">MONGODB_URI</code> so
            Save changes can persist. Until then, the public site keeps using the built-in default content.
          </p>
        )}
        {saveState === "error" && (
          <p className="mt-5 rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
            {errorMessage}
          </p>
        )}
        {saveState === "saved" && dbReady && (
          <p className="mt-5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
            Saved. Refresh the public site to see the latest content.
          </p>
        )}

        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {tabs.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-2xl border px-3 py-3 text-left transition ${
                  active
                    ? "border-[#e8a46a]/50 bg-[#1c2330] text-[#f4f1ea] shadow-[0_0_0_1px_rgb(232_164_106_/_0.25)]"
                    : "border-white/10 bg-[#12161f] text-[#f4f1ea] hover:border-white/25"
                }`}
              >
                <span className="block text-sm font-black">{item.label}</span>
                <span className={`mt-1 block text-[11px] leading-snug ${active ? "text-[#e8a46a]/80" : "text-white/45"}`}>
                  {item.blurb}
                </span>
              </button>
            );
          })}
        </div>

        <section className="mt-6 rounded-3xl border border-white/10 bg-[#10141c]/95 p-4 shadow-[0_24px_80px_rgb(0_0_0_/_0.35)] backdrop-blur-sm sm:p-6">
          <div className="mb-5 border-b border-white/10 pb-4">
            <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#e8a46a] uppercase">
              Now editing
            </p>
            <h2 className="mt-1 text-2xl font-black text-[#f4f1ea]">{activeTab.label}</h2>
            <p className="mt-1 text-sm text-white/50">{activeTab.blurb}</p>
          </div>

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
