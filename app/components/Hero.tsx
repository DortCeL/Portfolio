"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import type { Profile } from "../data/types";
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
  const bloomRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const copy = copyRef.current;
    const portrait = portraitRef.current;
    if (!hero || !copy || !portrait) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mobile = window.matchMedia("(max-width: 960px)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / (rect.height * 0.62)));
      const fade = mobile.matches ? "1" : (1 - progress).toFixed(3);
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
    mobile.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      mobile.removeEventListener("change", update);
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
    if (bloomRef.current) bloomRef.current.style.transform = `translate3d(${px * 22}px, ${py * 16}px, 0)`;
  };

  return (
    <section id="welcome" ref={heroRef} className="hero" onMouseMove={onMove}>
      <div ref={gridRef} className="hero-grid" aria-hidden />
      <div ref={orbA} className="hero-orb hero-orb-a" aria-hidden />
      <div ref={orbB} className="hero-orb hero-orb-b" aria-hidden />
      <div ref={bloomRef} className="hero-bloom" aria-hidden />
      <LightningField />
      <div ref={spotRef} className="hero-spot" aria-hidden />
      <div className="hero-scrim" aria-hidden />

      <div className="hero-frame">
        <div ref={copyRef} className="hero-copy">
          <p className="hero-welcome">Welcome to the portfolio of</p>
          <h1 className="hero-title">
            <span className="hero-name-desktop">
              <Rise text={profile.firstName} className="hero-name" />
              <Rise text={profile.lastName} className="hero-outline" delay={0.08} />
            </span>
            <span className="hero-name-mobile">
              <Rise text={`${profile.firstName} ${profile.lastName}`} className="hero-name" />
            </span>
          </h1>
          <p className="hero-role">{profile.role}</p>
          <div className="hero-actions">
            <a className="btn btn-solid btn-cv" href={profile.resume} download="CV - Ismail Hossain.pdf">
              Download CV
            </a>
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <div ref={portraitRef} className="hero-portrait">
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
