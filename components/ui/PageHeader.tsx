import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Top-of-page intro for inner pages (clears the fixed nav). */
export function PageHeader({ label, title, intro, children }: { label: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <header className="relative overflow-hidden border-b border-line pb-16 pt-36 md:pb-24 md:pt-48">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_15%_0%,rgb(245_166_35/0.08),transparent_70%)]"
      />
      <div className="container-x relative">
        <Reveal>
          <p className="label">{label}</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-extrabold leading-[0.9] sm:text-6xl md:text-8xl">{title}</h1>
          {intro && <p className="mt-7 max-w-2xl text-base leading-relaxed sm:text-lg md:text-xl">{intro}</p>}
          {children}
        </Reveal>
      </div>
    </header>
  );
}
