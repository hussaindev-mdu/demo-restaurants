import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  label,
  title,
  intro,
  align = "left",
  id,
}: {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="label">{label}</p>
      <h2 id={id} className="mt-4 text-4xl font-extrabold leading-[0.95] sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {intro && <p className="mt-5 text-base leading-relaxed sm:text-lg">{intro}</p>}
    </Reveal>
  );
}
