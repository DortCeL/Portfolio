import type { Profile, TenureStat } from "../../data/types";
import { Field, Lines } from "../fields";

function replaceTenure(tenure: TenureStat[], index: number, patch: Partial<TenureStat>) {
  return tenure.map((stat, statIndex) => (statIndex === index ? { ...stat, ...patch } : stat));
}

export function StatsTab({
  profile,
  onChange,
}: {
  profile: Profile;
  onChange: (patch: Partial<Profile>) => void;
}) {
  const education = profile.education;
  const leetcode = profile.leetcode;

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="School" value={education.school} onChange={(school) => onChange({ education: { ...education, school } })} />
        <Field label="Short name" value={education.schoolShort} onChange={(schoolShort) => onChange({ education: { ...education, schoolShort } })} />
        <Field label="Degree" value={education.degree} onChange={(degree) => onChange({ education: { ...education, degree } })} />
        <Field label="Period" value={education.period} onChange={(period) => onChange({ education: { ...education, period } })} />
        <Field label="Status" value={education.status} onChange={(status) => onChange({ education: { ...education, status } })} />
        <Field label="CGPA" value={education.cgpa} onChange={(cgpa) => onChange({ education: { ...education, cgpa } })} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="LeetCode URL" value={leetcode.url} onChange={(url) => onChange({ leetcode: { ...leetcode, url } })} />
        <Field label="LeetCode handle" value={leetcode.handle} onChange={(handle) => onChange({ leetcode: { ...leetcode, handle } })} />
        <Field label="Solved" type="number" value={String(leetcode.solved)} onChange={(solved) => onChange({ leetcode: { ...leetcode, solved: Number(solved) || 0 } })} />
        <Field label="Easy" type="number" value={String(leetcode.easy)} onChange={(easy) => onChange({ leetcode: { ...leetcode, easy: Number(easy) || 0 } })} />
        <Field label="Medium" type="number" value={String(leetcode.medium)} onChange={(medium) => onChange({ leetcode: { ...leetcode, medium: Number(medium) || 0 } })} />
        <Field label="Hard" type="number" value={String(leetcode.hard)} onChange={(hard) => onChange({ leetcode: { ...leetcode, hard: Number(hard) || 0 } })} />
      </div>
      <div className="space-y-3">
        <p className="font-mono text-[10px] font-bold tracking-wider text-manga-orange uppercase">
          Tenure
        </p>
        {profile.tenure.map((stat, index) => (
          <div key={index} className="grid gap-2 sm:grid-cols-[8rem_1fr_auto]">
            <input
              value={stat.years}
              onChange={(event) => onChange({ tenure: replaceTenure(profile.tenure, index, { years: event.target.value }) })}
              className="border-2 border-manga-black px-2 py-1.5 text-sm"
              placeholder="5+"
            />
            <input
              value={stat.label}
              onChange={(event) => onChange({ tenure: replaceTenure(profile.tenure, index, { label: event.target.value }) })}
              className="border-2 border-manga-black px-2 py-1.5 text-sm"
              placeholder="Web projects"
            />
            <button
              type="button"
              onClick={() => onChange({ tenure: profile.tenure.filter((_, statIndex) => statIndex !== index) })}
              className="border-2 border-manga-black px-2 text-xs font-black uppercase"
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange({ tenure: [...profile.tenure, { years: "", label: "" }] })}
          className="border-2 border-manga-black bg-manga-yellow px-3 py-1.5 text-xs font-black uppercase"
        >
          Add stat
        </button>
      </div>
      <Lines label="Skills" hint="One skill per line." value={profile.skills} onChange={(skills) => onChange({ skills })} />
      <Lines label="Tools" hint="One tool per line. Shown under the skill chips." value={profile.tools} onChange={(tools) => onChange({ tools })} />
    </div>
  );
}
