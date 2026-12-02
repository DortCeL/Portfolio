import type { Sticker } from "../../data/types";

const stickerFields = ["emoji", "label", "color", "x", "y", "rot"] as const;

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
  const updateSticker = (index: number, field: (typeof stickerFields)[number], rawValue: string) => {
    onChange(
      stickers.map((sticker, stickerIndex) => {
        if (stickerIndex !== index) return sticker;
        if (field === "x" || field === "y" || field === "rot") {
          return { ...sticker, [field]: Number(rawValue) || 0 };
        }
        return { ...sticker, [field]: rawValue };
      }),
    );
  };

  return (
    <div className="space-y-3">
      {stickers.map((sticker, index) => (
        <div key={sticker.id} className="grid gap-2 sm:grid-cols-6">
          {stickerFields.map((field) => (
            <input
              key={field}
              value={String(sticker[field])}
              onChange={(event) => updateSticker(index, field, event.target.value)}
              className="border-2 border-manga-black px-2 py-1.5 text-sm"
              placeholder={field}
            />
          ))}
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...stickers, blankSticker()])}
        className="border-2 border-manga-black bg-manga-yellow px-3 py-1.5 text-xs font-black uppercase"
      >
        Add sticker
      </button>
    </div>
  );
}
