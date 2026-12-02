import type { Sticker } from "../../data/types";
import { AdminButton, Field, FieldGrid, Section } from "../fields";

function blankSticker(): Sticker {
  return {
    id: `s-${Date.now()}`,
    label: "New sticker",
    emoji: "✦",
    rot: 0,
    x: 20,
    y: 20,
    color: "#facc15",
  };
}

export function StickersTab({
  stickers,
  onChange,
}: {
  stickers: Sticker[];
  onChange: (stickers: Sticker[]) => void;
}) {
  const updateSticker = (index: number, patch: Partial<Sticker>) => {
    onChange(stickers.map((sticker, stickerIndex) => (stickerIndex === index ? { ...sticker, ...patch } : sticker)));
  };

  return (
    <div className="space-y-5">
      <Section
        title="Decorative stickers"
        description="Optional floating stickers. Position values are percentages of the sticker canvas."
      >
        <div className="space-y-4">
          {stickers.length === 0 ? (
            <p className="text-sm text-white/45">No stickers yet.</p>
          ) : null}

          {stickers.map((sticker, index) => (
            <div key={sticker.id} className="rounded-xl border border-white/10 bg-[#0c0f16] p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-xs font-black uppercase tracking-wide text-white/60">
                  Sticker {index + 1}
                  {sticker.label ? ` · ${sticker.label}` : ""}
                </p>
                <AdminButton
                  tone="danger"
                  onClick={() => onChange(stickers.filter((_, stickerIndex) => stickerIndex !== index))}
                >
                  Remove sticker
                </AdminButton>
              </div>
              <FieldGrid>
                <Field
                  label="Label"
                  hint="Accessible / internal name"
                  value={sticker.label}
                  onChange={(label) => updateSticker(index, { label })}
                />
                <Field
                  label="Emoji / symbol"
                  hint="Character shown on the sticker"
                  value={sticker.emoji}
                  onChange={(emoji) => updateSticker(index, { emoji })}
                />
                <Field
                  label="Color"
                  hint="Hex background color"
                  value={sticker.color}
                  onChange={(color) => updateSticker(index, { color })}
                  mono
                />
                <Field
                  label="Rotation (degrees)"
                  type="number"
                  value={String(sticker.rot)}
                  onChange={(rot) => updateSticker(index, { rot: Number(rot) || 0 })}
                />
                <Field
                  label="X position (%)"
                  type="number"
                  hint="0 = left, 100 = right"
                  value={String(sticker.x)}
                  onChange={(x) => updateSticker(index, { x: Number(x) || 0 })}
                />
                <Field
                  label="Y position (%)"
                  type="number"
                  hint="0 = top, 100 = bottom"
                  value={String(sticker.y)}
                  onChange={(y) => updateSticker(index, { y: Number(y) || 0 })}
                />
              </FieldGrid>
            </div>
          ))}

          <AdminButton tone="primary" onClick={() => onChange([...stickers, blankSticker()])}>
            Add sticker
          </AdminButton>
        </div>
      </Section>
    </div>
  );
}
