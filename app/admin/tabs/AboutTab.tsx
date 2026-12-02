import type { Profile } from "../../data/types";
import { Lines, Section } from "../fields";

export function AboutTab({
  profile,
  onChange,
}: {
  profile: Profile;
  onChange: (patch: Partial<Profile>) => void;
}) {
  return (
    <div className="space-y-5">
      <Section
        title="About me"
        description="This is the main About section body. Each line becomes its own paragraph on the site."
      >
        <Lines
          label="Bio paragraphs"
          hint="Write one paragraph per line. Blank lines become empty paragraphs, so keep each thought on its own line."
          value={profile.bio}
          onChange={(bio) => onChange({ bio })}
          rows={16}
          placeholder="I'm a Computer Science & Engineering graduate..."
        />
      </Section>
    </div>
  );
}
