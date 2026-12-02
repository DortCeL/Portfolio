"use client";

import { motion, useReducedMotion } from "framer-motion";
import { getStackIcon } from "./stackIcons";

function StackCard({
  label,
  index,
  tone = "skill",
}: {
  label: string;
  index: number;
  tone?: "skill" | "tool";
}) {
  const reduce = useReducedMotion();
  const icon = getStackIcon(label);
  const Icon = icon?.Icon;

  return (
    <motion.li
      className={`stack-card stack-card--${tone}`}
      style={{ ["--i" as string]: index, ["--icon" as string]: icon?.color ?? "currentColor" }}
      initial={reduce ? false : { opacity: 0, y: 22, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{
        duration: 0.45,
        delay: reduce ? 0 : Math.min(index * 0.045, 0.55),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        reduce
          ? undefined
          : {
              y: -6,
              scale: 1.035,
              transition: { type: "spring", stiffness: 420, damping: 22 },
            }
      }
      whileTap={reduce ? undefined : { scale: 0.98 }}
    >
      <motion.span
        className="stack-card-glow"
        aria-hidden
        animate={
          reduce
            ? undefined
            : {
                opacity: [0.28, 0.55, 0.28],
                scale: [1, 1.08, 1],
              }
        }
        transition={{
          duration: 3.6 + (index % 5) * 0.35,
          repeat: Infinity,
          ease: "easeInOut",
          delay: (index % 7) * 0.2,
        }}
      />
      <span className="stack-card-icon" aria-hidden>
        {Icon ? <Icon /> : <span className="stack-card-mark" />}
      </span>
      <span className="stack-card-label">{label}</span>
    </motion.li>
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
        {items.map((item, index) => (
          <StackCard key={item} label={item} index={index} tone={tone} />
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
