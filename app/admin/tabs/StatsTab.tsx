import type { Profile, SchoolingStage } from "../../data/types";
import { AdminButton, Field, FieldGrid, Lines, Section } from "../fields";

function replaceSchooling(
  schooling: SchoolingStage[],
  index: number,
  patch: Partial<SchoolingStage>,
) {
  return schooling.map((stage, stageIndex) => (stageIndex === index ? { ...stage, ...patch } : stage));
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
    <div className="space-y-5">
      <Section
        title="School & college"
        description="Earlier education shown in the About sidebar timeline (SSC, HSC, etc.)."
      >
        <div className="space-y-3">
          {profile.schooling.map((stage, index) => (
            <div key={index} className="rounded-xl border border-white/10 bg-[#0c0f16] p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-xs font-black uppercase tracking-wide text-white/60">
                  Stage {index + 1}
                  {stage.exam ? ` · ${stage.exam}` : ""}
                </p>
                <AdminButton
                  tone="danger"
                  onClick={() =>
                    onChange({ schooling: profile.schooling.filter((_, stageIndex) => stageIndex !== index) })
                  }
                >
                  Remove stage
                </AdminButton>
              </div>
              <FieldGrid>
                <Field
                  label="Exam / level"
                  hint='Example: "SSC" or "HSC"'
                  value={stage.exam}
                  onChange={(exam) => onChange({ schooling: replaceSchooling(profile.schooling, index, { exam }) })}
                />
                <Field
                  label="School / college name"
                  value={stage.school}
                  onChange={(school) => onChange({ schooling: replaceSchooling(profile.schooling, index, { school }) })}
                />
                <Field
                  label="Period label"
                  hint='Optional short label, example: "Secondary"'
                  value={stage.period}
                  onChange={(period) => onChange({ schooling: replaceSchooling(profile.schooling, index, { period }) })}
                />
                <Field
                  label="Result label"
                  hint='Usually "GPA"'
                  value={stage.resultLabel}
                  onChange={(resultLabel) =>
                    onChange({ schooling: replaceSchooling(profile.schooling, index, { resultLabel }) })
                  }
                />
                <Field
                  label="Result / GPA"
                  hint='Example: "5.00"'
                  value={stage.result}
                  onChange={(result) => onChange({ schooling: replaceSchooling(profile.schooling, index, { result }) })}
                />
                <Field
                  label="Result max"
                  hint='Example: "5.00"'
                  value={stage.resultMax}
                  onChange={(resultMax) =>
                    onChange({ schooling: replaceSchooling(profile.schooling, index, { resultMax }) })
                  }
                />
              </FieldGrid>
            </div>
          ))}
          <AdminButton
            tone="primary"
            onClick={() =>
              onChange({
                schooling: [
                  ...profile.schooling,
                  { exam: "", school: "", period: "", result: "", resultMax: "5.00", resultLabel: "GPA" },
                ],
              })
            }
          >
            Add school / college stage
          </AdminButton>
        </div>
      </Section>

      <Section
        title="University"
        description="Final education stop in the About sidebar, and CGPA used elsewhere in content."
      >
        <FieldGrid>
          <Field
            label="University name"
            value={education.school}
            onChange={(school) => onChange({ education: { ...education, school } })}
          />
          <Field
            label="Short name"
            hint='Example: "AUST"'
            value={education.schoolShort}
            onChange={(schoolShort) => onChange({ education: { ...education, schoolShort } })}
          />
          <Field
            label="Degree / subject"
            hint='Example: "B.Sc. in Computer Science & Engineering"'
            value={education.degree}
            onChange={(degree) => onChange({ education: { ...education, degree } })}
          />
          <Field
            label="Period"
            hint='Example: "2022 — Present"'
            value={education.period}
            onChange={(period) => onChange({ education: { ...education, period } })}
          />
          <Field
            label="Status badge"
            hint='Example: "Final semester" or "Graduate"'
            value={education.status}
            onChange={(status) => onChange({ education: { ...education, status } })}
          />
          <Field
            label="CGPA"
            hint='Example: "3.52"'
            value={education.cgpa}
            onChange={(cgpa) => onChange({ education: { ...education, cgpa } })}
          />
        </FieldGrid>
      </Section>

      <Section
        title="Skills"
        description="Cards in the Loadout section. Use the exact names that already have icons when possible."
      >
        <Lines
          label="Skill list"
          hint="One skill per line. Examples: React, TypeScript, Next.js"
          value={profile.skills}
          onChange={(skills) => onChange({ skills })}
          rows={10}
        />
      </Section>

      <Section
        title="Tools"
        description="Second card group in the Loadout section."
      >
        <Lines
          label="Tool list"
          hint="One tool per line. Examples: VS Code, Figma, Docker"
          value={profile.tools}
          onChange={(tools) => onChange({ tools })}
          rows={6}
        />
      </Section>

      <Section
        title="LeetCode stats"
        description="Stored in content for optional use. Not currently shown in the public About section."
      >
        <FieldGrid>
          <Field
            label="Profile URL"
            value={leetcode.url}
            onChange={(url) => onChange({ leetcode: { ...leetcode, url } })}
            mono
          />
          <Field
            label="Handle"
            value={leetcode.handle}
            onChange={(handle) => onChange({ leetcode: { ...leetcode, handle } })}
          />
          <Field
            label="Total solved"
            type="number"
            value={String(leetcode.solved)}
            onChange={(solved) => onChange({ leetcode: { ...leetcode, solved: Number(solved) || 0 } })}
          />
          <Field
            label="Easy"
            type="number"
            value={String(leetcode.easy)}
            onChange={(easy) => onChange({ leetcode: { ...leetcode, easy: Number(easy) || 0 } })}
          />
          <Field
            label="Medium"
            type="number"
            value={String(leetcode.medium)}
            onChange={(medium) => onChange({ leetcode: { ...leetcode, medium: Number(medium) || 0 } })}
          />
          <Field
            label="Hard"
            type="number"
            value={String(leetcode.hard)}
            onChange={(hard) => onChange({ leetcode: { ...leetcode, hard: Number(hard) || 0 } })}
          />
        </FieldGrid>
      </Section>
    </div>
  );
}
