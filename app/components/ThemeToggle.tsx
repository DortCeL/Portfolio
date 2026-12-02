"use client";

import { useEffect } from "react";

type Theme = "dark" | "light";

function applyTheme(next: Theme) {
  document.documentElement.dataset.theme = next;
  localStorage.setItem("portfolio-theme", next);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", next === "light" ? "#f3efe6" : "#090b10");
}

function revealTheme(next: Theme, x: number, y: number) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = document.startViewTransition?.bind(document);
  if (reduced || !start) {
    applyTheme(next);
    return;
  }

  const root = document.documentElement;
  root.classList.add("theme-swapping");
  try {
    const transition = start(() => applyTheme(next));
    transition.finished.finally(() => root.classList.remove("theme-swapping"));
    transition.ready.then(() => {
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      document.documentElement.animate(
        {
          clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
        },
        {
          duration: 1300,
          easing: "cubic-bezier(0.76, 0, 0.18, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  } catch {
    root.classList.remove("theme-swapping");
    applyTheme(next);
  }
}

export function ThemeToggle() {
  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") applyTheme(saved);
  }, []);

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Switch color theme"
      onClick={(event) => {
        const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
        const next: Theme = current === "light" ? "dark" : "light";
        const rect = event.currentTarget.getBoundingClientRect();
        revealTheme(next, rect.left + rect.width / 2, rect.top + rect.height / 2);
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <g className="theme-sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M4.8 4.8l1.6 1.6M17.6 17.6l1.6 1.6M19.2 4.8l-1.6 1.6M6.4 17.6l-1.6 1.6" />
        </g>
        <path className="theme-moon" d="M15.2 14.6A5.6 5.6 0 0 1 9.6 5.8 5.7 5.7 0 1 0 15.2 14.6Z" />
      </svg>
    </button>
  );
}
