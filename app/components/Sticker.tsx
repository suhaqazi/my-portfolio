import type { StickerColor } from "@/data/projects";

const styles: Record<StickerColor, string> = {
  coral: "bg-coral text-coral-ink",
  navy: "bg-navy text-cream",
  butter: "bg-butter text-butter-ink",
  outline: "bg-white text-navy border-[1.5px] border-navy",
};

export function Sticker({
  children,
  color,
  tilt = 0,
  small = false,
}: {
  children: React.ReactNode;
  color: StickerColor;
  tilt?: number;
  small?: boolean;
}) {
  return (
    <span
      className={`sticker ${styles[color]} ${small ? "!px-2.5 !py-0.5 !text-xs" : ""}`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {children}
    </span>
  );
}