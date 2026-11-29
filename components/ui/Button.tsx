import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const styles: Record<Variant, string> = {
  primary:
    "bg-amber text-bg hover:bg-[#ffb73d] active:bg-amber-deep shadow-[0_10px_30px_-12px_rgb(245_166_35/0.55)]",
  secondary: "border border-cream/25 text-cream/92 hover:border-cream/60 hover:bg-cream/5",
  ghost: "text-cream/80 hover:text-amber",
};
const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-7 text-base",
};

export const buttonClass = (variant: Variant = "primary", size: Size = "md", extra = "") =>
  [
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide select-none",
    "transition-[background-color,border-color,color,transform] duration-500 ease-brand",
    "hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60",
    styles[variant],
    sizes[size],
    extra,
  ].join(" ");

type LinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ variant, size, className, ...rest }: LinkProps) {
  return <Link className={buttonClass(variant, size, className)} {...rest} />;
}
