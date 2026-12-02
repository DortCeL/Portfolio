import type { Profile, Trait } from "../../data/types";
import { Lines } from "../fields";

function replaceTrait(traits: Trait[], index: number, patch: Partial<Trait>) {
  return traits.map((trait, traitIndex) => (traitIndex === index ? { ...trait, ...patch } : trait));
}

export function AboutTab({
  profile,
  onChange,
}: {
  profile: Profile;
  onChange: (patch: Partial<Profile>) => void;
}) {
  return (
    <div className="space-y-6">
      <Lines
        label="Bio"
        hint="One paragraph per line."
        value={profile.bio}
        onChange={(bio) => onChange({ bio })}
        rows={8}
      />
      <div className="space-y-3">
        <p className="font-mono text-[10px] font-bold tracking-wider text-manga-orange uppercase">
          Working with me
        </p>
        {profile.traits.map((trait, index) => (
          <div key={index} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
            <input
              value={trait.label}
              onChange={(event) => onChange({ traits: replaceTrait(profile.traits, index, { label: event.target.value }) })}
              className="border-2 border-manga-black px-2 py-1.5 text-sm"
              placeholder="Label"
            />
            <input
              value={trait.note}
              onChange={(event) => onChange({ traits: replaceTrait(profile.traits, index, { note: event.target.value }) })}
              className="border-2 border-manga-black px-2 py-1.5 text-sm"
              placeholder="Note"
            />
            <button
              type="button"
              onClick={() => onChange({ traits: profile.traits.filter((_, traitIndex) => traitIndex !== index) })}
              className="border-2 border-manga-black px-2 text-xs font-black uppercase"
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange({ traits: [...profile.traits, { label: "", note: "" }] })}
          className="border-2 border-manga-black bg-manga-yellow px-3 py-1.5 text-xs font-black uppercase"
        >
          Add trait
        </button>
      </div>
    </div>
  );
}
