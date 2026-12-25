"use client";

import { useEffect, useRef, useState } from "react";
import { Signature } from "../Signature";
import { BOLT_EVENT, type BoltDetail } from "./bolt";

export function HangingPhoto({
  src,
  alt,
  name,
  nickname,
}: {
  src: string;
  alt: string;
  name: string;
  nickname: string;
}) {
  const swingRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [hintGone, setHintGone] = useState(false);
  const [taps, setTaps] = useState(0);
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    const swing = swingRef.current;
    const card = cardRef.current;
    if (!swing || !card) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let hinted = false;
    let pointer: number | null = null;
    let origin = 0;
    let radius = 1;
    let angle = 0;
    let speed = 0;
    let last = 0;
    let frame = 0;
    const paint = () => {
      swing.style.transform = "rotate(" + angle + "rad)";
    };

    // Damped pendulum, with bounded substeps after a dropped frame.
    const settle = (now: number) => {
      let remaining = Math.min(0.05, (now - last) / 1000);
      last = now;
      while (remaining > 0) {
        const dt = Math.min(remaining, 1 / 120);
        speed -= (38 * Math.sin(angle) + 4.6 * speed) * dt;
        angle += speed * dt;
        remaining -= dt;
      }
      if (Math.abs(angle) < 0.001 && Math.abs(speed) < 0.008) {
        speed = angle = 0;
        swing.style.transform = "";
        return;
      }
      paint();
      frame = requestAnimationFrame(settle);
    };

    const down = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0 || reduced.matches || pointer !== null) return;
      cancelAnimationFrame(frame);
      pointer = event.pointerId;
      card.setPointerCapture(pointer);
      radius = Math.max(100, event.clientY - swing.getBoundingClientRect().top);
      origin = event.clientX + radius * Math.sin(angle);
      speed = 0;
      last = event.timeStamp;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerId !== pointer) return;
      const next = Math.asin(Math.max(-0.75, Math.min(0.75, (origin - event.clientX) / radius)));
      const dt = Math.max(4, event.timeStamp - last);
      speed = Math.max(-3, Math.min(3, (next - angle) * 1000 / dt));
      last = event.timeStamp;
      angle = next;
      paint();
      if (!hinted && Math.abs(angle) > 0.04) {
        hinted = true;
        setHintGone(true);
      }
    };
    const release = (event: PointerEvent) => {
      if (event.pointerId !== pointer) return;
      pointer = null;
      if (event.timeStamp - last > 70 || event.type === "pointercancel") speed = 0;
      last = performance.now();
      if (event.pointerType === "mouse" && Math.abs(speed) > 2) {
        const detail: BoltDetail = { clientX: event.clientX, clientY: event.clientY };
        window.dispatchEvent(new CustomEvent(BOLT_EVENT, { detail }));
      }
      frame = requestAnimationFrame(settle);
    };
    card.addEventListener("pointerdown", down);
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerup", release);
    card.addEventListener("pointercancel", release);
    card.addEventListener("lostpointercapture", release);
    return () => {
      cancelAnimationFrame(frame);
      card.removeEventListener("pointerdown", down);
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerup", release);
      card.removeEventListener("pointercancel", release);
      card.removeEventListener("lostpointercapture", release);
    };
  }, []);

  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("");

  return (
    <div className="hang-stage">
      <div className="hang-wire" aria-hidden />
      <div className="hang-pin" aria-hidden />
      <div ref={swingRef} className="hang-swing">
        <div className="hang-cord" aria-hidden />
        <div onClick={() => setTaps(n => (n + 1) % 4)} ref={cardRef} className="hang-card">
          <div className="hang-clip" aria-hidden />
          <div className="hang-photo">
            {photoFailed ? (
              <div className="hang-fallback">{initials}</div>
            ) : (
              <img
                src={src}
                alt={alt}
                draggable={false}
                fetchPriority="high"
                onError={() => setPhotoFailed(true)}
              />
            )}
            <div className="hang-gloss" aria-hidden />
          </div>
          <div className="hang-caption">
            <b aria-label={nickname}><Signature /></b>
            <span>{taps === 3 ? "Still debugging gravity." : name}</span>
          </div>
        </div>
      </div>
      <p className={`hang-hint${hintGone ? " is-gone" : ""}`}>
        Drag to swing
        <svg viewBox="0 0 70 42" aria-hidden="true">
          <path d="M2 38Q50 40 52 4M40 14L52 3L61 17" />
        </svg>
      </p>
    </div>
  );
}
