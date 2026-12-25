import { ArrowUpRight, CodeXml, Lock } from "lucide-react";
import type { Project } from "../../data/types";

export function ProjectLinks({ project }: { project: Project }) {
  const isPrivate = project.status === "private";
  const liveUrl = project.live;
  const githubUrl = project.github;

  if (isPrivate || (!liveUrl && !githubUrl)) {
    return (
      <span className="link-pill is-disabled">
        Coming soon
        <Lock className="h-3.5 w-3.5" strokeWidth={2.4} />
      </span>
    );
  }

  return (
    <>
      {liveUrl && (
        <a href={liveUrl} target="_blank" rel="noreferrer" className="link-pill link-pill-solid">
          View live
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} />
        </a>
      )}
      {githubUrl && (
        <a href={githubUrl} target="_blank" rel="noreferrer" className="link-pill" aria-label={`${project.title} on GitHub`}>
          <CodeXml size={15} />
          {liveUrl ? "GitHub" : "View repo"}
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} />
        </a>
      )}
    </>
  );
}
