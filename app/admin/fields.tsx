export function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] font-bold tracking-wider text-manga-orange uppercase">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full border-2 border-manga-black bg-white px-2 py-1.5 text-sm text-manga-black outline-none"
      />
    </label>
  );
}

export function Lines({
  label,
  hint,
  value,
  onChange,
  rows = 5,
}: {
  label: string;
  hint?: string;
  value: string[];
  onChange: (value: string[]) => void;
  rows?: number;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] font-bold tracking-wider text-manga-orange uppercase">
        {label}
      </span>
      {hint && <span className="mt-1 block text-xs text-manga-black/55">{hint}</span>}
      <textarea
        rows={rows}
        value={value.join("\n")}
        onChange={(event) => onChange(event.target.value.split("\n"))}
        className="mt-1 w-full border-2 border-manga-black bg-white px-2 py-1.5 text-sm text-manga-black outline-none"
      />
    </label>
  );
}
