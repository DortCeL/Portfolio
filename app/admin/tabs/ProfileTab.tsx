import type { Profile } from "../../data/types";
import { Field } from "../fields";

type TextField = {
  [Key in keyof Profile]: Profile[Key] extends string ? Key : never;
}[keyof Profile];

const profileFields: Array<{ label: string; key: TextField }> = [
  { label: "First name", key: "firstName" },
  { label: "Last name", key: "lastName" },
  { label: "Full name", key: "fullName" },
  { label: "Nickname", key: "nickname" },
  { label: "Role", key: "role" },
  { label: "Tagline", key: "tagline" },
  { label: "Email", key: "email" },
  { label: "Location", key: "location" },
  { label: "GitHub", key: "github" },
  { label: "LinkedIn", key: "linkedin" },
  { label: "Facebook", key: "facebook" },
  { label: "YouTube", key: "youtube" },
  { label: "Resume path", key: "resume" },
  { label: "Photo path", key: "photo" },
];

export function ProfileTab({
  profile,
  onChange,
}: {
  profile: Profile;
  onChange: (patch: Partial<Profile>) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {profileFields.map(({ label, key }) => (
        <Field
          key={key}
          label={label}
          value={String(profile[key] ?? "")}
          onChange={(value) => onChange({ [key]: value })}
        />
      ))}
    </div>
  );
}
