/**
 * Indian food-labelling mark: a square outline with a filled dot.
 * Green = vegetarian, red/brown = non-vegetarian.
 */
export function VegMark({ veg, className = "" }: { veg: boolean; className?: string }) {
  const color = veg ? "var(--veg)" : "var(--nonveg)";
  const label = veg ? "Vegetarian" : "Non-vegetarian";
  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={`inline-grid size-4 shrink-0 place-items-center rounded-[3px] border-[1.5px] bg-white ${className}`}
      style={{ borderColor: color }}
    >
      <span className="size-2 rounded-full" style={{ background: color }} />
    </span>
  );
}
