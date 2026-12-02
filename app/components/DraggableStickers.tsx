"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { Sticker } from "../data/types";

type DragStart = {
  stickerId: string;
  pointerX: number;
  pointerY: number;
  originX: number;
  originY: number;
};

export function DraggableStickers({ stickers }: { stickers: Sticker[] }) {
  const [placedStickers, setPlacedStickers] = useState<Sticker[]>(() => stickers.map((sticker) => ({ ...sticker })));
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const dragStart = useRef<DragStart | null>(null);
  const areaRef = useRef<HTMLDivElement>(null);

  const startDrag = (event: ReactPointerEvent, stickerId: string) => {
    const sticker = placedStickers.find((item) => item.id === stickerId);
    if (!sticker || !areaRef.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDraggingId(stickerId);
    dragStart.current = {
      stickerId,
      pointerX: event.clientX,
      pointerY: event.clientY,
      originX: sticker.x,
      originY: sticker.y,
    };
  };

  const moveDrag = (event: ReactPointerEvent) => {
    const drag = dragStart.current;
    const area = areaRef.current;
    if (!drag || !area) return;

    const bounds = area.getBoundingClientRect();
    const movedXPercent = ((event.clientX - drag.pointerX) / bounds.width) * 100;
    const movedYPercent = ((event.clientY - drag.pointerY) / bounds.height) * 100;

    setPlacedStickers((current) =>
      current.map((sticker) =>
        sticker.id === drag.stickerId
          ? {
              ...sticker,
              x: Math.min(88, Math.max(2, drag.originX + movedXPercent)),
              y: Math.min(85, Math.max(2, drag.originY + movedYPercent)),
            }
          : sticker,
      ),
    );
  };

  const endDrag = () => {
    dragStart.current = null;
    setDraggingId(null);
  };

  return (
    <div ref={areaRef} className="pointer-events-none absolute inset-0 z-20 hidden md:block" aria-hidden>
      <p className="pointer-events-none absolute top-24 left-6 font-mono text-[10px] font-bold tracking-wider text-manga-orange">
        // DRAG AND DROP STICKERS
      </p>
      {placedStickers.map((sticker, index) => (
        <button
          key={sticker.id}
          type="button"
          className={`sticker pointer-events-auto absolute ${draggingId === sticker.id ? "is-dragging" : ""}`}
          style={{
            left: `${sticker.x}%`,
            top: `${sticker.y}%`,
            ["--rot" as string]: `${sticker.rot}deg`,
            ["--float-delay" as string]: `${index * 0.35}s`,
            ["--float-dur" as string]: `${3.8 + (index % 3) * 0.55}s`,
          }}
          onPointerDown={(event) => startDrag(event, sticker.id)}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <span className="sticker-float" style={{ background: sticker.color }}>
            <span aria-hidden>{sticker.emoji}</span>
            {sticker.label}
          </span>
        </button>
      ))}
    </div>
  );
}
