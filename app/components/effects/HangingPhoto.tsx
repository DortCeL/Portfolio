"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BOLT_EVENT, type BoltDetail } from "./bolt";

const PIN_Y = 18;
const ATTACH = 13;

type Metrics = {
  cardW: number;
  cardH: number;
  cord: number;
};

type MatterModule = typeof import("matter-js");
type MatterBody = InstanceType<MatterModule["Body"]> & {
  anglePrev: number;
  positionPrev: { x: number; y: number };
};
type MatterEngine = InstanceType<MatterModule["Engine"]>;

function measureCard(stageWidth: number): Metrics {
  const cardW = Math.round(Math.min(256, Math.max(196, stageWidth * 0.7)));
  const photoH = Math.round((cardW - 24) * 1.16);
  const cardH = 12 + photoH + 40;
  const cord = Math.round(Math.min(108, Math.max(72, cardH * 0.28)));
  return { cardW, cardH, cord };
}

function applyMetrics(stage: HTMLElement, metrics: Metrics) {
  stage.style.setProperty("--card-w", `${metrics.cardW}px`);
  stage.style.setProperty("--card-h", `${metrics.cardH}px`);
  stage.style.setProperty("--cord", `${metrics.cord}px`);
}

function resolveMatter(loaded: unknown) {
  const record = loaded as { default?: MatterModule } & MatterModule;
  return record.Engine ? record : record.default;
}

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
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const stringRef = useRef<SVGPathElement>(null);
  const shadowRef = useRef<SVGPathElement>(null);
  const grommetRef = useRef<SVGCircleElement>(null);
  const hideHint = useRef(() => {});
  const [hintGone, setHintGone] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  hideHint.current = () => setHintGone(true);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let last = "";
    const apply = () => {
      const width = stage.clientWidth;
      if (width < 80) return;
      const next = measureCard(width);
      const key = `${next.cardW}x${next.cardH}x${next.cord}`;
      if (key === last) return;
      last = key;
      applyMetrics(stage, next);
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const cardEl = cardRef.current;
    const svg = svgRef.current;
    const stringPath = stringRef.current;
    const shadowPath = shadowRef.current;
    const grommet = grommetRef.current;
    if (!stage || !cardEl || !svg || !stringPath || !shadowPath || !grommet) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let alive = true;
    let stop = () => {};

    const boot = async () => {
      const Matter = resolveMatter(await import("matter-js"));
      if (!alive || !Matter) return;

      let engine: MatterEngine | null = null;
      let card: MatterBody | null = null;
      let metrics = measureCard(stage.clientWidth);
      let dragging = false;
      let visible = true;
      let greeted = false;
      let lastBolt = 0;
      let raf = 0;
      let resizeTimer = 0;
      const pointer = { x: 0, y: 0, inside: false };
      const grab = { x: 0, y: 0 };

      const rememberGrab = () => {
        if (!card) return;
        const dx = pointer.x - card.position.x;
        const dy = pointer.y - card.position.y;
        const cos = Math.cos(card.angle);
        const sin = Math.sin(card.angle);
        grab.x = dx * cos + dy * sin;
        grab.y = -dx * sin + dy * cos;
      };

      const pullGrabPoint = () => {
        if (!card) return;
        const cos = Math.cos(card.angle);
        const sin = Math.sin(card.angle);
        const worldX = card.position.x + grab.x * cos - grab.y * sin;
        const worldY = card.position.y + grab.x * sin + grab.y * cos;
        const vx = card.position.x - card.positionPrev.x;
        const vy = card.position.y - card.positionPrev.y;
        Matter.Body.applyForce(
          card,
          { x: worldX, y: worldY },
          {
            x: (pointer.x - worldX) * card.mass * 0.00028 - vx * card.mass * 0.0016,
            y: (pointer.y - worldY) * card.mass * 0.00028 - vy * card.mass * 0.0016,
          },
        );
      };

      const destroyEngine = () => {
        if (!engine) return;
        Matter.World.clear(engine.world, false);
        Matter.Engine.clear(engine);
        engine = null;
        card = null;
      };

      const attachment = () => {
        if (!card) return { x: 0, y: 0 };
        const localY = -metrics.cardH / 2 + ATTACH;
        const sin = Math.sin(card.angle);
        const cos = Math.cos(card.angle);
        return {
          x: card.position.x - localY * sin,
          y: card.position.y + localY * cos,
        };
      };

      const sync = () => {
        if (!card) return;
        const { x, y } = card.position;
        cardEl.style.transform = `translate3d(${x - metrics.cardW / 2}px, ${y - metrics.cardH / 2}px, 0) rotate(${card.angle}rad)`;
        const attach = attachment();
        const anchorX = stage.clientWidth / 2;
        const midX = (anchorX + attach.x) / 2;
        const midY = (PIN_Y + attach.y) / 2;
        const vx = card.position.x - card.positionPrev.x;
        const lag = Math.max(-18, Math.min(18, -vx * 1.8));
        const d = `M ${anchorX} ${PIN_Y} Q ${midX + lag} ${midY + 6} ${attach.x} ${attach.y}`;
        stringPath.setAttribute("d", d);
        shadowPath.setAttribute("d", d);
        grommet.setAttribute("cx", String(attach.x));
        grommet.setAttribute("cy", String(attach.y));
        const spin = Math.abs(card.angle - card.anglePrev);
        const hot = Math.min(1, spin / 0.08);
        stringPath.style.stroke = hot > 0.35 ? "var(--bolt)" : "var(--string)";
        stringPath.style.filter =
          hot > 0.35 ? `drop-shadow(0 0 ${4 + hot * 14}px rgb(var(--glow-rgb) / ${0.45 + hot * 0.5}))` : "none";
      };

      const build = () => {
        const width = stage.clientWidth;
        if (width < 80) return;
        metrics = measureCard(width);
        applyMetrics(stage, metrics);
        const height = stage.clientHeight;
        svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
        destroyEngine();

        const anchorX = width / 2;
        const restY = PIN_Y + metrics.cord + metrics.cardH / 2 - ATTACH;
        engine = Matter.Engine.create({ enableSleeping: false });
        engine.gravity.y = 1;
        engine.gravity.scale = 0.00115;

        const pin = Matter.Bodies.circle(anchorX, PIN_Y, 8, {
          isStatic: true,
          collisionFilter: { group: -1, category: 0x0002, mask: 0 },
        });
        card = Matter.Bodies.rectangle(anchorX, restY, metrics.cardW, metrics.cardH, {
          frictionAir: 0.028,
          friction: 0.04,
          restitution: 0.2,
          density: 0.0015,
          chamfer: { radius: 8 },
        }) as MatterBody;
        const cord = Matter.Constraint.create({
          bodyA: pin,
          pointA: { x: 0, y: 0 },
          bodyB: card,
          pointB: { x: 0, y: -metrics.cardH / 2 + ATTACH },
          length: metrics.cord,
          stiffness: 0.9,
          damping: 0.08,
        });
        Matter.Composite.add(engine.world, [pin, card, cord]);

        if (!greeted) {
          card.positionPrev.x -= 4.6;
          card.anglePrev -= 0.05;
          greeted = true;
        }
        sync();
      };

      const applyWind = (seconds: number) => {
        if (!card) return;
        const dx = pointer.x - card.position.x;
        const dy = pointer.y - card.position.y;
        const dist = Math.hypot(dx, dy) || 1;
        const reach = Math.max(metrics.cardW * 1.4, 260);
        const falloff = pointer.inside ? Math.max(0, 1 - dist / reach) : 0;
        const breeze = Math.sin(seconds * 0.85) * card.mass * 0.000035;
        Matter.Body.applyForce(
          card,
          { x: card.position.x, y: card.position.y - metrics.cardH * 0.32 },
          {
            x: breeze + (dx / dist) * card.mass * 0.00015 * falloff,
            y: (dy / dist) * card.mass * 0.000045 * falloff,
          },
        );
      };

      const clampMotion = () => {
        if (!card) return;
        const spin = card.angle - card.anglePrev;
        const maxSpin = 0.22;
        if (Math.abs(spin) > maxSpin) card.anglePrev = card.angle - Math.sign(spin) * maxSpin;
        const vx = card.position.x - card.positionPrev.x;
        const vy = card.position.y - card.positionPrev.y;
        const speed = Math.hypot(vx, vy);
        const maxSpeed = 16;
        if (speed > maxSpeed) {
          const scale = maxSpeed / speed;
          card.positionPrev.x = card.position.x - vx * scale;
          card.positionPrev.y = card.position.y - vy * scale;
        }
      };

      const maybeBolt = (now: number) => {
        if (!card || now - lastBolt < 850) return;
        const spin = Math.abs(card.angle - card.anglePrev);
        if (spin < 0.045) return;
        lastBolt = now;
        const box = stage.getBoundingClientRect();
        const attach = attachment();
        const detail: BoltDetail = {
          clientX: box.left + attach.x,
          clientY: box.top + attach.y,
        };
        window.dispatchEvent(new CustomEvent(BOLT_EVENT, { detail }));
      };

      const frame = (now: number) => {
        if (!alive) return;
        if (visible && document.visibilityState !== "hidden" && engine && card) {
          if (dragging) pullGrabPoint();
          else applyWind(now / 1000);
          Matter.Engine.update(engine, 1000 / 60);
          clampMotion();
          sync();
          maybeBolt(now);
        }
        raf = requestAnimationFrame(frame);
      };

      const localPointer = (event: PointerEvent) => {
        const box = stage.getBoundingClientRect();
        pointer.x = event.clientX - box.left;
        pointer.y = event.clientY - box.top;
      };

      const onDown = (event: PointerEvent) => {
        if (!card) return;
        if (event.pointerType === "mouse" && event.button !== 0) return;
        localPointer(event);
        rememberGrab();
        dragging = true;
        try {
          cardEl.setPointerCapture(event.pointerId);
        } catch {
          // Pointer capture is unavailable for this event.
        }
        event.preventDefault();
        hideHint.current();
      };

      const onMove = (event: PointerEvent) => {
        const hero = stage.closest("section");
        const heroBox = hero?.getBoundingClientRect();
        pointer.inside = Boolean(
          heroBox &&
            event.clientX >= heroBox.left &&
            event.clientX <= heroBox.right &&
            event.clientY >= heroBox.top &&
            event.clientY <= heroBox.bottom,
        );
        localPointer(event);
      };

      const onUp = () => {
        dragging = false;
      };

      cardEl.addEventListener("pointerdown", onDown, { passive: false });
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);

      const intersection = new IntersectionObserver(([entry]) => {
        visible = Boolean(entry?.isIntersecting);
      });
      intersection.observe(stage);

      const onResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(build, 140);
      };
      const resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(stage);

      build();
      stage.classList.add("is-live");
      sync();
      raf = requestAnimationFrame(frame);

      stop = () => {
        cancelAnimationFrame(raf);
        window.clearTimeout(resizeTimer);
        cardEl.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        intersection.disconnect();
        resizeObserver.disconnect();
        destroyEngine();
        stage.classList.remove("is-live");
        cardEl.style.transform = "";
      };
    };

    void boot();
    return () => {
      alive = false;
      stop();
    };
  }, []);

  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("");

  return (
    <div ref={stageRef} className="hang-stage">
      <div className="hang-wire" aria-hidden />
      <div className="hang-pin" aria-hidden />
      <div className="hang-cord" aria-hidden />
      <svg ref={svgRef} className="hang-svg" aria-hidden>
        <path ref={shadowRef} className="hang-string-shadow" />
        <path ref={stringRef} className="hang-string" />
        <circle ref={grommetRef} className="hang-grommet" r="7" />
      </svg>
      <div ref={cardRef} className="hang-card">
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
          <b>{nickname}</b>
          <span>{name}</span>
        </div>
      </div>
      <p className={`hang-hint${hintGone ? " is-gone" : ""}`}>Drag to swing</p>
    </div>
  );
}
