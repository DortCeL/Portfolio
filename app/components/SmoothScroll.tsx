"use client";

import { MotionConfig } from "framer-motion";
import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";
import "lenis/dist/lenis.css";

const options = {
  autoRaf: true,
  lerp: 0.085,
  wheelMultiplier: 0.9,
  anchors: { offset: -76, duration: 1.2 },
  stopInertiaOnNavigate: true,
};

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={options}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ReactLenis>
  );
}
