"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import type { Profile } from "../data/types";
import { FloatSpark, OrbitBuddy } from "./creatures/Cast";
import { HangingPhoto } from "./effects/HangingPhoto";
import { LightningField } from "./effects/LightningField";

function Rise({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  return (
    <span className="rise">
      <span className={`rise-in ${className ?? ""}`} style={{ animationDelay: `${delay}s` }}>
        {text}
      </span>
    </span>
  );
}

export function Hero({ profile }: { profile: Profile }) {
  const heroRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const orbA = useRef<HTMLDivElement>(null);
  const orbB = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const copy = copyRef.current;
    const portrait = portraitRef.current;
    if (!hero || !copy || !portrait) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / (rect.height * 0.62)));
      const fade = (1 - progress).toFixed(3);
      copy.style.opacity = fade;
      copy.style.transform = `translate3d(0, ${(-progress * 36).toFixed(1)}px, 0)`;
      portrait.style.opacity = fade;
      portrait.style.transform = `translate3d(0, ${(-progress * 18).toFixed(1)}px, 0)`;
      const hint = hero.querySelector<HTMLElement>(".hero-scroll");
      if (hint) hint.style.opacity = String(Math.max(0, 1 - progress * 2.4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const onMove = (event: MouseEvent<HTMLElement>) => {
    const hero = heroRef.current;
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    if (spotRef.current) spotRef.current.style.transform = `translate3d(${x - 220}px, ${y - 220}px, 0)`;
    if (gridRef.current) gridRef.current.style.transform = `translate3d(${px * -28}px, ${py * -22}px, 0)`;
    if (orbA.current) orbA.current.style.transform = `translate3d(${px * 46}px, ${py * 30}px, 0)`;
    if (orbB.current) orbB.current.style.transform = `translate3d(${px * -36}px, ${py * 24}px, 0)`;
  };

  return (
    <section id="welcome" ref={heroRef} className="hero" onMouseMove={onMove}>
      <div ref={gridRef} className="hero-grid" aria-hidden />
      <div ref={orbA} className="hero-orb hero-orb-a" aria-hidden />
      <div ref={orbB} className="hero-orb hero-orb-b" aria-hidden />
      <LightningField />
      <div ref={spotRef} className="hero-spot" aria-hidden />
      <div className="hero-scrim" aria-hidden />

      <div className="hero-frame">
        <div ref={copyRef} className="hero-copy">
          <p className="status-pill">
            <i className="status-dot" aria-hidden />
            Open to internships · {profile.location}
          </p>
          <h1 className="hero-title">
            <Rise text={profile.firstName} className="hero-name" />
            <Rise text={profile.lastName} className="hero-outline" delay={0.08} />
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-sentence">
            {profile.education.status} at {profile.education.schoolShort}. I build full-stack
            products, and I&apos;m looking for an internship or a junior role.
          </p>
          <div className="hero-stats">
            <p className="hero-stat">
              <strong>{profile.education.cgpa}</strong>
              <span>CGPA</span>
            </p>
            <p className="hero-stat">
              <strong>{profile.leetcode.solved}</strong>
              <span>LeetCode</span>
            </p>
            <p className="hero-stat">
              <strong>{profile.education.schoolShort}</strong>
              <span>{profile.education.status}</span>
            </p>
          </div>
          <div className="hero-actions">
            <a className="btn btn-solid" href="#projects">
              See the work
            </a>
            <a className="btn btn-ghost" href={profile.resume} download>
              Resume
            </a>
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <div ref={portraitRef} className="hero-portrait">
          <OrbitBuddy className="hero-buddy" />
          <FloatSpark className="hero-spark hero-spark-a" delay={0.4} />
          <FloatSpark className="hero-spark hero-spark-b" delay={1.6} />
          <HangingPhoto
            src={profile.photo || "/me.jpg"}
            alt={profile.fullName}
            name={profile.fullName}
            nickname={profile.nickname}
          />
        </div>
      </div>

      <div className="hero-scroll" aria-hidden>
        <span>Scroll</span>
        <i />
      </div>
    </section>
  );
}
