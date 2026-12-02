"use client";

import { motion } from "framer-motion";

type Mood = "idle" | "wave" | "peek" | "open" | "spin";

export function OrbitBuddy({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      className={`cast orbit-buddy ${className}`}
      viewBox="0 0 72 72"
      aria-hidden
      animate={{ y: [0, -8, 0], rotate: [0, 4, -3, 0] }}
      transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
    >
      <circle cx="36" cy="36" r="20" fill="var(--panel)" stroke="var(--amber)" strokeWidth="2" />
      <circle cx="29" cy="33" r="3" fill="var(--fg)" />
      <circle cx="43" cy="33" r="3" fill="var(--fg)" />
      <path d="M28 44c4 5 12 5 16 0" fill="none" stroke="var(--cyan)" strokeWidth="2.4" strokeLinecap="round" />
      <motion.circle
        cx="36"
        cy="10"
        r="4"
        fill="var(--cyan)"
        animate={{ rotate: 360 }}
        style={{ transformOrigin: "36px 36px" }}
        transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
      />
    </motion.svg>
  );
}

export function ScholarCritter({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      className={`cast scholar-critter ${className}`}
      viewBox="0 0 84 70"
      aria-hidden
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
    >
      <ellipse cx="42" cy="42" rx="24" ry="18" fill="var(--panel)" stroke="rgb(var(--wash) / 0.18)" strokeWidth="2" />
      <rect x="18" y="24" width="48" height="12" rx="3" fill="var(--amber)" />
      <rect x="22" y="18" width="40" height="8" rx="2" fill="var(--cyan)" opacity="0.85" />
      <circle cx="34" cy="42" r="2.5" fill="var(--fg)" />
      <circle cx="50" cy="42" r="2.5" fill="var(--fg)" />
      <path d="M36 50c3 2.5 9 2.5 12 0" fill="none" stroke="var(--fg)" strokeWidth="1.8" strokeLinecap="round" />
      <motion.path
        d="M64 20c6-8 12-4 10 4"
        fill="none"
        stroke="var(--amber)"
        strokeWidth="2"
        strokeLinecap="round"
        animate={{ rotate: [0, 12, 0] }}
        style={{ transformOrigin: "64px 28px" }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.svg>
  );
}

export function GearBug({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      className={`cast gear-bug ${className}`}
      viewBox="0 0 64 64"
      aria-hidden
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.g
        animate={{ rotate: 360 }}
        style={{ transformOrigin: "32px 32px" }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="32" cy="32" r="12" fill="none" stroke="var(--cyan)" strokeWidth="3" strokeDasharray="4 3" />
        <circle cx="32" cy="32" r="5" fill="var(--amber)" />
      </motion.g>
      <circle cx="26" cy="28" r="2" fill="var(--fg)" />
      <circle cx="38" cy="28" r="2" fill="var(--fg)" />
      <path d="M27 38c3 3 7 3 10 0" fill="none" stroke="var(--fg)" strokeWidth="1.8" strokeLinecap="round" />
    </motion.svg>
  );
}

export function RailGuide({ mood = "idle", className = "" }: { mood?: Mood; className?: string }) {
  const open = mood === "open" || mood === "peek";
  return (
    <motion.svg
      className={`cast rail-guide ${className}`}
      viewBox="0 0 88 100"
      aria-hidden
      animate={
        mood === "wave"
          ? { rotate: [0, -8, 8, 0], y: [0, -4, 0] }
          : mood === "spin"
            ? { rotate: [0, 360], y: [0, -6, 0] }
            : { y: [0, -5, 0] }
      }
      transition={
        mood === "spin"
          ? { duration: 0.9, ease: "easeInOut" }
          : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
      }
    >
      <ellipse cx="44" cy="90" rx="18" ry="4" fill="rgb(var(--wash) / 0.12)" />
      <rect x="30" y="48" width="28" height="30" rx="10" fill="var(--panel)" stroke="var(--cyan)" strokeWidth="2" />
      <circle cx="44" cy="34" r="16" fill="var(--panel)" stroke="var(--amber)" strokeWidth="2.2" />
      <circle cx="38" cy="32" r="2.6" fill="var(--fg)" />
      <circle cx="50" cy="32" r="2.6" fill="var(--fg)" />
      <motion.path
        d={open ? "M37 41c4 6 10 6 14 0" : "M38 40c3 2 7 2 10 0"}
        fill="none"
        stroke="var(--cyan)"
        strokeWidth="2"
        strokeLinecap="round"
        animate={{ d: open ? "M37 41c4 6 10 6 14 0" : "M38 40c3 2 7 2 10 0" }}
        transition={{ duration: 0.35 }}
      />
      <motion.g
        animate={open ? { rotate: -28, x: -2 } : { rotate: 0, x: 0 }}
        style={{ transformOrigin: "28px 56px" }}
        transition={{ type: "spring", stiffness: 220, damping: 16 }}
      >
        <path d="M30 56c-10 2-14 10-8 14" fill="none" stroke="var(--amber)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="20" cy="70" r="4" fill="var(--amber)" />
      </motion.g>
      <motion.g
        animate={open ? { rotate: 28, x: 2 } : { rotate: 0, x: 0 }}
        style={{ transformOrigin: "60px 56px" }}
        transition={{ type: "spring", stiffness: 220, damping: 16 }}
      >
        <path d="M58 56c10 2 14 10 8 14" fill="none" stroke="var(--amber)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="68" cy="70" r="4" fill="var(--amber)" />
      </motion.g>
      {open && (
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}>
          <path d="M58 18l4-8 4 8" fill="none" stroke="var(--cyan)" strokeWidth="2" strokeLinecap="round" />
          <path d="M26 20l-3-6-3 6" fill="none" stroke="var(--amber)" strokeWidth="2" strokeLinecap="round" />
        </motion.g>
      )}
    </motion.svg>
  );
}

export function WaveBot({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      className={`cast wave-bot ${className}`}
      viewBox="0 0 80 80"
      aria-hidden
      animate={{ y: [0, -7, 0] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
    >
      <rect x="22" y="30" width="36" height="34" rx="12" fill="var(--panel)" stroke="rgb(var(--wash) / 0.2)" strokeWidth="2" />
      <circle cx="40" cy="24" r="12" fill="var(--panel)" stroke="var(--cyan)" strokeWidth="2" />
      <circle cx="35" cy="23" r="2.2" fill="var(--fg)" />
      <circle cx="45" cy="23" r="2.2" fill="var(--fg)" />
      <path d="M35 29c3 2.4 7 2.4 10 0" fill="none" stroke="var(--amber)" strokeWidth="1.8" strokeLinecap="round" />
      <motion.path
        d="M58 42c10-8 14 2 8 8"
        fill="none"
        stroke="var(--cyan)"
        strokeWidth="3"
        strokeLinecap="round"
        animate={{ rotate: [0, 18, -6, 0] }}
        style={{ transformOrigin: "58px 42px" }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.svg>
  );
}

export function FloatSpark({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.span
      className={`cast float-spark ${className}`}
      aria-hidden
      animate={{ y: [0, -14, 0], opacity: [0.35, 1, 0.35], scale: [0.85, 1.15, 0.85] }}
      transition={{ duration: 3.6, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}
