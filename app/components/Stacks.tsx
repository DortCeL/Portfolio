import { getStackIcon } from "./stackIcons";

function StackCard({
  label,
  tone = "skill",
}: {
  label: string;
  tone?: "skill" | "tool";
}) {
  const icon = getStackIcon(label);
  const Icon = icon?.Icon;

  return (
    <li
      className={`stack-card stack-card--${tone}${label.length > 10 ? " stack-card--wide" : ""}`}
      style={{ ["--icon" as string]: icon?.color ?? "currentColor" }}
    >
      <span className="stack-card-glow" aria-hidden />
      <span className="stack-card-icon" aria-hidden>
        {Icon ? <Icon /> : <span className="stack-card-mark" />}
      </span>
      <span className="stack-card-label">{label}</span>
    </li>
  );
}

function StackGroup({
  title,
  items,
  tone,
}: {
  title: string;
  items: string[];
  tone: "skill" | "tool";
}) {
  if (items.length === 0) return null;

  return (
    <div className="stack-group">
      <p className="kicker">{title}</p>
      <ul className="stack-grid">
        {items.map((item) => (
          <StackCard key={item} label={item} tone={tone} />
        ))}
      </ul>
    </div>
  );
}

export function Stacks({ skills, tools }: { skills: string[]; tools: string[] }) {
  const cleanTools = tools.filter((tool) => tool.trim());

  return (
    <section id="stacks" className="band stacks-band">
      <div className="band-inner">
        <header className="section-head reveal-up stacks-head">
          <div>
            <h2>What I build with</h2>
            <p className="lede">Languages, frameworks, and the everyday tools I reach for.</p>
          </div>
        </header>

        <div className="stack-panels">
          <StackGroup title="Skills" items={skills} tone="skill" />
          <StackGroup title="Tools" items={cleanTools} tone="tool" />
        </div>
      </div>
    </section>
  );
}
