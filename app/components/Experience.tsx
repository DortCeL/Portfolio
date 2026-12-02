"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Profile } from "../data/types";

function CountUp({ value, digits = 0 }: { value: number; digits?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const format = (next: number) => (digits ? next.toFixed(digits) : String(Math.round(next)));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      element.textContent = format(value);
      return;
    }

    let frame = 0;
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || started) return;
        started = true;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / 1100);
          const eased = 1 - (1 - progress) ** 3;
          element.textContent = format(value * eased);
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.45 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [digits, value]);

  return <span ref={ref}>{digits ? value.toFixed(digits) : value}</span>;
}

function Meter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      element.classList.add("is-on");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) element.classList.add("is-on");
      },
      { threshold: 0.45 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="meter" aria-hidden>
      <span ref={ref} style={{ ["--fill" as string]: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function Experience({ profile }: { profile: Profile }) {
  const { education, leetcode, schooling } = profile;
  const cgpa = Number(education.cgpa);
  const cgpaWidth = Number.isFinite(cgpa) ? (cgpa / 4) * 100 : 0;

  return (
    <section id="experience" className="band">
      <div className="band-inner">
        <header className="section-head reveal-up">
          <h2>So far</h2>
          <p className="lede">School, college, and university.</p>
        </header>

        <div className="glass-grid">
          <article className="glass-card reveal-up">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="kicker">University</p>
              <span className="soft-tag soft-tag--green">{education.status}</span>
            </div>
            <p className="accent mt-4 font-mono text-[11px] tracking-[0.16em] uppercase">
              {education.schoolShort}
            </p>
            <h3>{education.school}</h3>
            <p className="muted mt-2 text-sm">{education.degree}</p>
            <p className="muted mt-1 font-mono text-[11px] tracking-wide">{education.period}</p>
            <div className="mt-8 flex items-end gap-3">
              <p className="stat-xl">
                <CountUp value={Number.isFinite(cgpa) ? cgpa : 0} digits={2} />
              </p>
              <span className="muted mb-2 font-mono text-sm">/ 4.00</span>
            </div>
            <Meter value={cgpaWidth} />
          </article>

          <article className="glass-card reveal-up">
            <div className="flex items-center justify-between gap-2">
              <p className="kicker">LeetCode</p>
              <a href={leetcode.url} target="_blank" rel="noreferrer" className="link-pill">
                {leetcode.handle || "Profile"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="mt-6 flex items-end gap-3">
              <p className="stat-xl">
                <CountUp value={leetcode.solved} />
              </p>
              <span className="muted mb-2 font-mono text-xs tracking-[0.14em] uppercase">solved</span>
            </div>
            <div className="diff-grid">
              <div className="diff diff-easy">
                <strong>
                  <CountUp value={leetcode.easy} />
                </strong>
                <span>Easy</span>
              </div>
              <div className="diff diff-med">
                <strong>
                  <CountUp value={leetcode.medium} />
                </strong>
                <span>Medium</span>
              </div>
              <div className="diff diff-hard">
                <strong>
                  <CountUp value={leetcode.hard} />
                </strong>
                <span>Hard</span>
              </div>
            </div>
          </article>
        </div>

        <div className="edu-path mt-4">
          {schooling.map((stage) => {
            const result = Number(stage.result);
            const max = Number(stage.resultMax) || 5;
            return (
              <article key={`${stage.exam}-${stage.school}`} className="edu-stop glass-card reveal-up">
                <span className="edu-node" aria-hidden />
                <p className="edu-exam">{stage.exam}</p>
                <h3 className="edu-school">{stage.school}</h3>
                <p className="edu-period">{stage.period}</p>
                <div className="edu-score">
                  <p className="stat-xl">
                    <CountUp value={Number.isFinite(result) ? result : 0} digits={2} />
                  </p>
                  <span className="muted font-mono text-sm">
                    / {max.toFixed(2)} {stage.resultLabel}
                  </span>
                </div>
                <Meter value={max > 0 && Number.isFinite(result) ? (result / max) * 100 : 0} />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
