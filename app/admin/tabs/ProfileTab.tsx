import type { Profile } from "../../data/types";
import { Field, FieldGrid, Section } from "../fields";

export function ProfileTab({
  profile,
  onChange,
}: {
  profile: Profile;
  onChange: (patch: Partial<Profile>) => void;
}) {
  return (
    <div className="space-y-5">
      <Section
        title="Hero identity"
        description="Name and role shown in the hero section at the top of the site."
      >
        <FieldGrid>
          <Field
            label="First name"
            hint="Large hero title, first line"
            value={profile.firstName}
            onChange={(firstName) => onChange({ firstName })}
          />
          <Field
            label="Last name"
            hint="Large hero title, second line"
            value={profile.lastName}
            onChange={(lastName) => onChange({ lastName })}
          />
          <Field
            label="Full name"
            hint="Used on the photocard and alt text"
            value={profile.fullName}
            onChange={(fullName) => onChange({ fullName })}
          />
          <Field
            label="Nickname"
            hint="Shown on the hanging photocard"
            value={profile.nickname}
            onChange={(nickname) => onChange({ nickname })}
          />
          <Field
            label="Role / title"
            hint='Example: "Aspiring Software Engineer"'
            value={profile.role}
            onChange={(role) => onChange({ role })}
          />
          <Field
            label="Location badge"
            hint='Hero badge text, example: "Dhaka, Bangladesh"'
            value={profile.location}
            onChange={(location) => onChange({ location })}
          />
        </FieldGrid>
      </Section>

      <Section
        title="Contact & social links"
        description="Links used by the Download CV button, GitHub button, and footer."
      >
        <FieldGrid>
          <Field label="Email" value={profile.email} onChange={(email) => onChange({ email })} />
          <Field
            label="Resume / CV file path"
            hint='Public file path, example: "/Ismail_Hossain_Resume.pdf"'
            value={profile.resume}
            onChange={(resume) => onChange({ resume })}
            mono
          />
          <Field label="GitHub URL" value={profile.github} onChange={(github) => onChange({ github })} mono />
          <Field label="LinkedIn URL" value={profile.linkedin} onChange={(linkedin) => onChange({ linkedin })} mono />
          <Field label="Facebook URL" value={profile.facebook} onChange={(facebook) => onChange({ facebook })} mono />
          <Field label="YouTube URL" value={profile.youtube} onChange={(youtube) => onChange({ youtube })} mono />
        </FieldGrid>
      </Section>

      <Section title="Photo" description="Portrait used in the hanging photocard on the hero.">
        <Field
          label="Photo path"
          hint='Public image path, example: "/me.jpg"'
          value={profile.photo}
          onChange={(photo) => onChange({ photo })}
          mono
        />
      </Section>
    </div>
  );
}
