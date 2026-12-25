"use client";

import type { Profile, SchoolingStage } from "../data/types";

type PathStop = {
  key: string;
  exam: string;
  school: string;
  focus?: string;
  result: string;
  resultLabel: string;
};

function toStop(stage: SchoolingStage, index: number): PathStop {
  return {
    key: `${stage.exam}-${stage.school}-${index}`,
    exam: stage.exam,
    school: stage.school,
    result: stage.result,
    resultLabel: stage.resultLabel,
  };
}

export function About({ profile }: { profile: Profile }) {
  const paragraphs = profile.bio.filter((paragraph) => paragraph.trim());
  const { education, schooling } = profile;

  const path: PathStop[] = [
    ...schooling.map(toStop),
    {
      key: "university",
      exam: "University",
      school: education.school,
      focus: education.degree,
      result: education.cgpa,
      resultLabel: "CGPA",
    },
  ];

  return (
    <section id="about" className="band about-band">
      <div className="band-inner">
        <header className="section-head reveal-up about-head">
          <div>
            <p className="status-pill">
              <i className="status-dot" aria-hidden />
              {profile.location}
            </p>
            <h2>About me</h2>
          </div>
        </header>

        <div className="about-merge">
          <div className="bio reveal-up">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>
                {paragraph.split(/(Computer Science & Engineering|TypeScript, React.js, and Node.js|one tiny mistake|clear communication)/g)
                  .map((part, i) => i % 2 ? <mark key={i}>{part}</mark> : part)}
              </p>
            ))}
            <div className="margin-notes">
              {profile.traits.map(trait => (
                <details key={trait.label}>
                  <summary>{trait.label}</summary>
                  {trait.note}
                </details>
              ))}
            </div>
          </div>

          <aside className="about-side reveal-up">
            <p className="kicker">Education</p>
            <ol className="edu-path" aria-label="Education path">
              {path.map((stop) => (
                <li key={stop.key} className="edu-stop">
                  <span className="edu-node" aria-hidden />
                  <div className="edu-body">
                    <p className="edu-exam">{stop.exam}</p>
                    <h3 className="edu-school">{stop.school}</h3>
                    {stop.focus ? <p className="edu-focus">{stop.focus}</p> : null}
                    <p className="edu-score">
                      <span className="edu-score-label">{stop.resultLabel}</span>
                      <strong className="edu-score-value">{stop.result}</strong>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
