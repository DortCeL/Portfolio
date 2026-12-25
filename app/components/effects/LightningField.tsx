"use client";

import { useEffect, useRef } from "react";
import { BOLT_EVENT, type BoltDetail } from "./bolt";

type Point = { x: number; y: number };

type Bolt = {
  points: Point[];
  forks: Point[][];
  life: number;
  maxLife: number;
  width: number;
};

function jagged(x1: number, y1: number, x2: number, y2: number, spread: number) {
  const points: Point[] = [{ x: x1, y: y1 }];
  const steps = 12;
  for (let step = 1; step < steps; step += 1) {
    const t = step / steps;
    const sway = Math.sin(Math.PI * t);
    points.push({
      x: x1 + (x2 - x1) * t + (Math.random() - 0.5) * spread * sway,
      y: y1 + (y2 - y1) * t + (Math.random() - 0.5) * spread * 0.4 * sway,
    });
  }
  points.push({ x: x2, y: y2 });
  return points;
}

function forkFrom(points: Point[]) {
  const origin = points[Math.floor(points.length * (0.35 + Math.random() * 0.35))] ?? points[0];
  if (!origin) return [];
  const endX = origin.x + (Math.random() - 0.5) * 140;
  const endY = origin.y + 40 + Math.random() * 120;
  return jagged(origin.x, origin.y, endX, endY, 28);
}

export function LightningField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || window.matchMedia("(pointer: coarse)").matches) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const bolts: Bolt[] = [];
    let frame = 0;
    let running = true;
    let visible = true;
    let ambientIn = 400;
    let lastPointer = { x: 0, y: 0, at: 0 };
    let lastMouseBolt = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (x1: number, y1: number, x2: number, y2: number, branched: boolean) => {
      if (bolts.length > 7) bolts.shift();
      const points = jagged(x1, y1, x2, y2, 46);
      bolts.push({
        points,
        forks: branched ? [forkFrom(points)] : [],
        life: 0.42,
        maxLife: 0.42,
        width: 1.4 + Math.random() * 1.1,
      });
    };

    const spawnAt = (x: number, y: number, branched: boolean) => {
      const rect = canvas.getBoundingClientRect();
      const localX = x - rect.left;
      const localY = y - rect.top;
      if (localX < -80 || localY < -80 || localX > rect.width + 80 || localY > rect.height + 80) return;
      spawn(localX + (Math.random() - 0.5) * 80, Math.max(-20, localY - 170 - Math.random() * 80), localX, localY, branched);
    };

    const onBolt = (event: Event) => {
      const detail = (event as CustomEvent<BoltDetail>).detail;
      if (!detail) return;
      spawnAt(detail.clientX, detail.clientY, true);
    };

    const onPointer = (event: PointerEvent) => {
      if (!visible) return;
      const now = performance.now();
      const dx = event.clientX - lastPointer.x;
      const dy = event.clientY - lastPointer.y;
      const speed = Math.hypot(dx, dy);
      const rect = canvas.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (inside && speed > 34 && now - lastMouseBolt > 460 && lastPointer.at > 0) {
        lastMouseBolt = now;
        spawnAt(event.clientX, event.clientY, false);
      }
      lastPointer = { x: event.clientX, y: event.clientY, at: now };
    };

    const drawPath = (points: Point[], width: number, color: string, alpha: number, blur: number) => {
      if (points.length < 2) return;
      context.beginPath();
      context.moveTo(points[0].x, points[0].y);
      for (let index = 1; index < points.length; index += 1) {
        context.lineTo(points[index].x, points[index].y);
      }
      context.strokeStyle = color;
      context.globalAlpha = alpha;
      context.lineWidth = width;
      context.shadowColor = color;
      context.shadowBlur = blur;
      context.stroke();
    };

    const paint = (dt: number) => {
      const rect = canvas.getBoundingClientRect();
      context.clearRect(0, 0, rect.width, rect.height);
      context.shadowBlur = 0;
      context.globalAlpha = 1;

      if (visible && document.visibilityState !== "hidden") {
        ambientIn -= dt;
        if (ambientIn <= 0) {
          ambientIn = 900 + Math.random() * 1600;
          const endX = rect.width * (0.15 + Math.random() * 0.7);
          const endY = rect.height * (0.25 + Math.random() * 0.55);
          spawn(endX + (Math.random() - 0.5) * 40, -10, endX, endY, true);
        }
      }

      for (let index = bolts.length - 1; index >= 0; index -= 1) {
        const bolt = bolts[index];
        bolt.life -= dt / 1000;
        if (bolt.life <= 0) {
          bolts.splice(index, 1);
          continue;
        }
        const alpha = bolt.life / bolt.maxLife;
        const light = document.documentElement.dataset.theme === "light";
        const aura = light ? "rgba(14, 116, 144, 0.55)" : "rgba(126, 231, 255, 0.62)";
        const core = light ? "#1c1e24" : "#f4fbff";
        const forkColor = light ? "#8a5a32" : "#d7c4ff";
        const tipRgb = light ? "28, 30, 36" : "244, 251, 255";
        drawPath(bolt.points, bolt.width + 4.2, aura, alpha * 0.72, 26);
        drawPath(bolt.points, bolt.width + 0.4, core, Math.min(1, alpha * 1.1), 12);
        for (const fork of bolt.forks) {
          drawPath(fork, 1.15, forkColor, alpha * 0.85, 14);
        }
        const tip = bolt.points[bolt.points.length - 1];
        if (tip && alpha > 0.35) {
          const glow = context.createRadialGradient(tip.x, tip.y, 0, tip.x, tip.y, 95);
          glow.addColorStop(0, `rgba(${tipRgb}, ${alpha * 0.48})`);
          glow.addColorStop(1, `rgba(${tipRgb}, 0)`);
          context.fillStyle = glow;
          context.globalAlpha = 1;
          context.shadowBlur = 0;
          context.beginPath();
          context.arc(tip.x, tip.y, 95, 0, Math.PI * 2);
          context.fill();
        }
      }
      context.globalAlpha = 1;
      context.shadowBlur = 0;
    };

    let last = performance.now();
    const loop = (now: number) => {
      if (!running || !visible) return;
      const dt = Math.min(34, now - last);
      last = now;
      if (visible && (bolts.length || ambientIn <= dt)) paint(dt);
      else if (visible) ambientIn -= dt;
      frame = requestAnimationFrame(loop);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      const next = Boolean(entry?.isIntersecting);
      if (next === visible) return;
      visible = next;
      if (visible) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      } else {
        cancelAnimationFrame(frame);
      }
    });
    intersection.observe(canvas);
    window.addEventListener(BOLT_EVENT, onBolt);
    window.addEventListener("pointermove", onPointer, { passive: true });
    frame = requestAnimationFrame(loop);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener(BOLT_EVENT, onBolt);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} className="lightning" aria-hidden />;
}
