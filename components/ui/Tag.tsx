import type { MenuTag } from "@/data/menu";

const tone: Record<MenuTag, string> = {
  Spicy: "bg-tomato/15 text-[#ff7a63] ring-tomato/40",
  Bestseller: "bg-tomato/15 text-[#ff7a63] ring-tomato/40",
  New: "bg-amber/10 text-amber ring-amber/35",
};

export function Tag({ tag }: { tag: MenuTag }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] ring-1 ring-inset ${tone[tag]}`}>
      {tag}
    </span>
  );
}
