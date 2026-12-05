"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { getStackIcon } from "./stackIcons";

function textWidth(label: HTMLElement) {
  const probe = document.createElement("span");
  const style = getComputedStyle(label);
  probe.textContent = label.textContent;
  probe.style.cssText = `position:fixed;left:-9999px;top:0;white-space:nowrap;visibility:hidden;font:${style.font};letter-spacing:${style.letterSpacing};`;
  document.body.appendChild(probe);
  const width = probe.getBoundingClientRect().width;
  probe.remove();
  return width;
}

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
  const cardRef = useRef<HTMLLIElement>(null);
  const [wide, setWide] = useState(false);
  const icon = getStackIcon(label);
  const Icon = icon?.Icon;

  useLayoutEffect(() => {
    const card = cardRef.current;
    const name = card?.querySelector(".stack-card-label");
    if (!card || !(name instanceof HTMLElement)) return;

    const measure = () => {
      const mobile = window.matchMedia("(max-width: 720px)").matches;
      if (!mobile) {
        setWide(false);
        return;
      }
      const grid = card.parentElement;
      if (!grid) return;
      const gridStyle = getComputedStyle(grid);
      const gap = Number.parseFloat(gridStyle.columnGap) || 0;
      const cols = gridStyle.gridTemplateColumns.split(" ").filter(Boolean).length || 1;
      const column = (grid.clientWidth - gap * (cols - 1)) / cols;
      const cardStyle = getComputedStyle(card);
      const pad = (Number.parseFloat(cardStyle.paddingLeft) || 0) + (Number.parseFloat(cardStyle.paddingRight) || 0);
      const room = column - pad;
      setWide(textWidth(name) > room);
    };

    measure();
    document.fonts?.ready.then(measure).catch(() => {});
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [label]);

  return (
    <motion.li
      ref={cardRef}
      className={`stack-card stack-card--${tone}${wide ? " stack-card--wide" : ""}`}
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
