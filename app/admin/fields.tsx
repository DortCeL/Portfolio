import type { ReactNode } from "react";

export function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border border-white/10 bg-[#141821] p-4 sm:p-5">
      <header className="mb-4 border-b border-white/10 pb-3">
        <h3 className="text-sm font-black tracking-wide text-[#f4f1ea] uppercase">{title}</h3>
        {description ? <p className="mt-1 text-xs leading-relaxed text-white/50">{description}</p> : null}
      </header>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function Field({
  label,
  value,
  onChange,
  type = "text",
  hint,
  placeholder,
  mono,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  hint?: string;
  placeholder?: string;
  mono?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] font-bold tracking-[0.08em] text-[#e8a46a] uppercase">{label}</span>
      {hint ? <span className="mt-0.5 block text-[11px] text-white/45">{hint}</span> : null}
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={`mt-1.5 w-full rounded-lg border border-white/12 bg-[#0c0f16] px-3 py-2 text-sm text-[#f4f1ea] outline-none transition focus:border-[#e8a46a] ${
          mono ? "font-mono text-[13px]" : ""
        }`}
      />
    </label>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  hint,
  placeholder,
  rows = 5,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] font-bold tracking-[0.08em] text-[#e8a46a] uppercase">{label}</span>
      {hint ? <span className="mt-0.5 block text-[11px] text-white/45">{hint}</span> : null}
      <textarea
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0c0f16] px-3 py-2 text-sm leading-relaxed text-[#f4f1ea] outline-none transition focus:border-[#e8a46a]"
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
  placeholder,
}: {
  label: string;
  hint?: string;
  value: string[];
  onChange: (value: string[]) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <TextArea
      label={label}
      hint={hint}
      value={value.join("\n")}
      onChange={(next) => onChange(next.split("\n"))}
      rows={rows}
      placeholder={placeholder}
    />
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] font-bold tracking-[0.08em] text-[#e8a46a] uppercase">{label}</span>
      {hint ? <span className="mt-0.5 block text-[11px] text-white/45">{hint}</span> : null}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0c0f16] px-3 py-2 text-sm text-[#f4f1ea] outline-none transition focus:border-[#e8a46a]"
      >
        {options.map((option) => (
          <option key={option.value || "empty"} value={option.value} className="bg-[#141821] text-[#f4f1ea]">
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function AdminButton({
  children,
  onClick,
  type = "button",
  tone = "default",
  disabled,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  tone?: "default" | "primary" | "danger" | "ghost" | "dark";
  disabled?: boolean;
  className?: string;
}) {
  const tones = {
    default: "border-white/15 bg-[#1a1f2b] text-[#f4f1ea] hover:border-white/30 hover:bg-[#222836]",
    primary:
      "border-[#f0c674] bg-[#f0c674] text-[#14161c] shadow-[0_0_0_1px_rgb(240_198_116_/_0.2)] hover:bg-[#f6d48b]",
    danger: "border-rose-400/40 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20",
    ghost: "border-white/12 bg-transparent text-white/65 hover:border-white/25 hover:text-[#f4f1ea]",
    dark: "border-white/20 bg-[#f4f1ea] text-[#0c0f16] hover:bg-white",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center rounded-lg border px-3 py-2 text-xs font-black tracking-wide uppercase transition disabled:cursor-not-allowed disabled:opacity-45 ${tones[tone]} ${className}`}
    >
      {children}
    </button>
  );
}

export function FieldGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}
