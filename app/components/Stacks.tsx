"use client";

import { useState } from "react";
import { Shuffle, RotateCcw } from "lucide-react";
import { getStackIcon } from "./stackIcons";
import type { Project } from "../data/types";

type Props = { skills: string[]; tools: string[]; projects: Project[] };

export function Stacks({ skills, tools, projects }: Props) {
  const [picked, setPicked] = useState("");
  const [scattered, setScattered] = useState(false);
  const groups = [
    { title: "Skills", items: skills },
    { title: "Tools", items: tools.filter(tool => tool.trim()) },
  ];
  const matches = (label: string) => projects.filter(p => p.stack.includes(label));

  return (
    <section id="stacks" className="band stacks-band">
      <div className="band-inner">
        <header className="section-head reveal-up stacks-head">
          <div>
            <h2>What I build with</h2>
            <p className="lede">Pick a numbered sticker to see the projects I used it in.</p>
          </div>
          <button type="button" className="shuffle" onClick={() => setScattered(!scattered)}>
            {scattered ? <RotateCcw size={16} /> : <Shuffle size={16} />}
            {scattered ? "Tidy up" : "Scatter"}
          </button>
        </header>
        <div className="stack-panels" data-scattered={scattered}>
          {groups.map(({ title, items }) => (
            <div key={title} className="stack-group">
              <p className="kicker">{title}</p>
              <ul className="stickers">
                {items.map(label => {
                  const icon = getStackIcon(label);
                  const Icon = icon?.Icon;
                  const count = matches(label).length;
                  const content = <>
                    {Icon && <Icon color={icon?.color} aria-hidden />}
                    {label}
                    {count > 0 && <sup>{count}</sup>}
                  </>;
                  return (
                    <li key={label}>
                      {count ? (
                        <button type="button" aria-pressed={picked === label}
                          onClick={() => setPicked(picked === label ? "" : label)}>
                          {content}
                        </button>
                      ) : <span>{content}</span>}
                    </li>
                  );
                })}
              </ul>
              {title === "Skills" && (
                <div className="stack-results" aria-live="polite">
                  {picked && <strong>{picked}</strong>}
                  {matches(picked).map(p => (
                    <a key={p.id} href={`#project-${p.id}`}>{p.title} &#8600;</a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
