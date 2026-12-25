"use client";

import { useEffect, useRef, useState } from "react";

const interactiveSelector = "a, button, input, textarea, select, label, .hang-card";

export function CursorRing() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(fine.matches && !reduced.matches);
    sync();
    fine.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    if (!ring) return;

    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;
    let seen = false;
    let frame = 0;

    const remember = (event: MouseEvent) => {
      if (!frame) frame = requestAnimationFrame(loop);
      x = event.clientX;
      y = event.clientY;
      if (!seen) {
        seen = true;
        cx = x;
        cy = y;
        ring.classList.add("is-on");
      }
    };

    const hover = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      ring.classList.toggle("is-hot", Boolean(target.closest(interactiveSelector)));
    };

    const loop = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      ring.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      frame = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(loop) : 0;
    };

    window.addEventListener("mousemove", remember, { passive: true });
    window.addEventListener("mouseover", hover, { passive: true });

    return () => {
      window.removeEventListener("mousemove", remember);
      window.removeEventListener("mouseover", hover);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;

  return <div ref={ringRef} className="cursor-ring" aria-hidden />;
}
