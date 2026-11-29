import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBand({
  label = "Parties & bulk orders",
  title = "Feeding a crowd?",
  text = "Birthdays, office lunches, college fests: tell us the date and headcount and we'll put together a menu.",
  href = "/contact",
  cta = "Plan a party order",
}: {
  label?: string;
  title?: string;
  text?: string;
  href?: string;
  cta?: string;
}) {
  return (
    <section className="relative py-20 md:py-28">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-3xl bg-amber px-7 py-14 text-bg md:px-16 md:py-20">
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-[#ffc25a]" />
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-bg/70">{label}</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[0.95] !text-bg sm:text-5xl md:text-6xl">{title}</h2>
              <p className="mt-5 text-base leading-relaxed text-bg/80 md:text-lg">{text}</p>
            </div>
            <ButtonLink href={href} size="lg" variant="primary" className="!bg-bg !text-cream !shadow-none hover:!bg-surface">
              {cta}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
