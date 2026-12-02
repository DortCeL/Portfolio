"use client";

import { useEffect, useRef, useState } from "react";

type ClickBurst = {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
};

let nextBurstId = 0;
const interactiveSelector = "a, button, [role='button'], input, textarea, select, label, .sticker";

export function CustomCursor() {
  const pointerRef = useRef<HTMLDivElement>(null);
  const pointerPosition = useRef({ x: -100, y: -100 });
  const animationFrame = useRef(0);
  const [cursorEnabled, setCursorEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(true);
  const [clickBursts, setClickBursts] = useState<ClickBurst[]>([]);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncPointerMode = () => {
      setCursorEnabled(finePointer.matches && !reducedMotion.matches);
      setMotionAllowed(!reducedMotion.matches);
    };
    syncPointerMode();

    finePointer.addEventListener("change", syncPointerMode);
    reducedMotion.addEventListener("change", syncPointerMode);
    return () => {
      finePointer.removeEventListener("change", syncPointerMode);
      reducedMotion.removeEventListener("change", syncPointerMode);
    };
  }, []);

  useEffect(() => {
    if (!cursorEnabled) return;

    document.documentElement.classList.add("comic-cursor");

    const rememberPointerPosition = (event: MouseEvent) => {
      pointerPosition.current = { x: event.clientX, y: event.clientY };
    };

    const trackHover = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      setHoveringInteractive(Boolean(target.closest(interactiveSelector)));
    };

    const movePointer = () => {
      const { x, y } = pointerPosition.current;
      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      animationFrame.current = requestAnimationFrame(movePointer);
    };

    window.addEventListener("mousemove", rememberPointerPosition, { passive: true });
    window.addEventListener("mouseover", trackHover, { passive: true });
    animationFrame.current = requestAnimationFrame(movePointer);

    return () => {
      document.documentElement.classList.remove("comic-cursor");
      window.removeEventListener("mousemove", rememberPointerPosition);
      window.removeEventListener("mouseover", trackHover);
      cancelAnimationFrame(animationFrame.current);
    };
  }, [cursorEnabled]);

  useEffect(() => {
    if (!motionAllowed) return;

    const showPowBurst = (event: PointerEvent) => {
      if (event.button !== 0 && event.pointerType === "mouse") return;

      const burstId = ++nextBurstId;
      const burst: ClickBurst = {
        id: burstId,
        x: event.clientX,
        y: event.clientY,
        rotation: -18 + Math.random() * 36,
        scale: 0.9 + Math.random() * 0.35,
      };

      setClickBursts((current) => [...current.slice(-8), burst]);
      window.setTimeout(() => {
        setClickBursts((current) => current.filter((item) => item.id !== burstId));
      }, 420);
    };

    window.addEventListener("pointerup", showPowBurst);
    return () => window.removeEventListener("pointerup", showPowBurst);
  }, [motionAllowed]);

  return (
    <>
      {cursorEnabled && (
        <div
          ref={pointerRef}
          className={`comic-cursor-dot ${hoveringInteractive ? "is-hover" : ""}`}
          aria-hidden
        >
          <svg
            className="comic-cursor-pointer"
            viewBox="0 0 32 32"
            width="36"
            height="36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 2.5 L4 29 L27.5 17 Z"
              fill="#facc15"
              stroke="#0c0c0d"
              strokeWidth="2.6"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path d="M8 14 L8 25.2 L19.5 18.5 Z" fill="#eab308" opacity="0.4" />
            <rect x="6.4" y="7.2" width="3.2" height="13.25" rx="1.6" fill="#ffffff" opacity="0.95" />
          </svg>
        </div>
      )}

      <div className="comic-pow-layer" aria-hidden>
        {clickBursts.map((burst) => (
          <span
            key={burst.id}
            className="comic-pow"
            style={{
              left: burst.x,
              top: burst.y,
              ["--pow-rot" as string]: `${burst.rotation}deg`,
              ["--pow-scale" as string]: String(burst.scale),
            }}
          >
            POW!
          </span>
        ))}
      </div>
    </>
  );
}
