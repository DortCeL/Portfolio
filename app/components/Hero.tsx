"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowDownRight, ArrowUpRight, FileDown, Sun, Moon } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { Profile } from "../data/types";
import { HangingPhoto } from "./effects/HangingPhoto";
import { LightningField } from "./effects/LightningField";

function DhakaClock({ location }: { location: string }) {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit",
    });
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 10000);
    return () => window.clearInterval(timer);
  }, []);
  const hour = Number(time.slice(0, 2));
  const Sky = hour >= 6 && hour < 18 ? Sun : Moon;
  return <p className="hero-welcome">{location} <span><Sky size={15} aria-hidden /> {time}</span></p>;
}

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
  const gridRef = useRef<HTMLDivElement>(null);
  const orbA = useRef<HTMLDivElement>(null);
  const orbB = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  const onMove = (event: MouseEvent<HTMLElement>) => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
        <div className="hero-copy">
          <DhakaClock location={profile.location} />
          <h1 className="hero-title" aria-label={profile.name}>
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
            <a className="btn btn-solid" href="#projects">
              View projects <ArrowDownRight size={18} />
            </a>
            <a className="btn btn-ghost" href={profile.resume} download="CV - Ismail Hossain.pdf">
              Download CV <FileDown size={17} />
            </a>
            <a className="btn btn-ghost" aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer">
              <FaGithub aria-hidden /> GitHub <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="hero-portrait">
          <svg className="dial" viewBox="0 0 480 480" aria-hidden="true">
            <circle cx="240" cy="240" r="222" strokeOpacity=".25" />
            <circle cx="240" cy="240" r="205" pathLength="120" strokeDasharray=".12 .88" strokeWidth="7" />
            <circle cx="240" cy="240" r="204" pathLength="12" strokeDasharray=".02 .98" strokeWidth="19" />
            <g className="dial-hand">
              <circle cx="240" cy="240" r="222" pathLength="360" strokeDasharray="46 314" strokeWidth="2" />
              <circle cx="462" cy="240" r="5" fill="currentColor" />
            </g>
          </svg>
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
