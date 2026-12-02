"use client";

import { FloatSpark, GearBug } from "./creatures/Cast";

function Belt({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  if (items.length === 0) return null;
  return (
    <div className="belt" aria-hidden>
      <div className={`belt-track${reverse ? " reverse" : ""}`}>
        {[0, 1].map((copy) => (
          <div className="belt-group" key={copy}>
            {items.map((item) => (
              <span key={`${copy}-${item}`}>
                {item}
                <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Stacks({ skills, tools }: { skills: string[]; tools: string[] }) {
  const cleanTools = tools.filter((tool) => tool.trim());

  return (
    <section id="stacks" className="band stacks-band">
      <FloatSpark className="stack-spark stack-spark-a" delay={0.3} />
      <FloatSpark className="stack-spark stack-spark-b" delay={1.4} />
      <div className="belt-wrap">
        <Belt items={skills} />
      </div>
      {cleanTools.length > 0 && (
        <div className="belt-wrap" style={{ borderTop: "none" }}>
          <Belt items={cleanTools} reverse />
        </div>
      )}

      <div className="band-inner" style={{ paddingTop: "3.5rem" }}>
        <header className="section-head reveal-up stacks-head">
          <div>
            <p className="kicker">Loadout</p>
            <h2>What I build with</h2>
          </div>
          <GearBug className="stacks-mascot" />
        </header>
        <ul className="chip-cloud">
          {skills.map((skill) => (
            <li key={skill}>
              <span className="chip">{skill}</span>
            </li>
          ))}
        </ul>
        {cleanTools.length > 0 && (
          <>
            <p className="kicker" style={{ marginTop: "2.2rem" }}>
              Tools
            </p>
            <ul className="chip-cloud">
              {cleanTools.map((tool) => (
                <li key={tool}>
                  <span className="chip">{tool}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
