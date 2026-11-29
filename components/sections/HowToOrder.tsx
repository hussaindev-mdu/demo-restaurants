import { Reveal } from "@/components/ui/Reveal";

const STEPS = [
  { n: "1", title: "Pick your app", text: "Swiggy, Zomato or WhatsApp. Same kitchen, same burgers." },
  { n: "2", title: "Build your order", text: "Burgers, sides, shakes. Combos save you a little on the classics." },
  { n: "3", title: "Hot to your door", text: "Every order is cooked fresh when it comes in, then packed to travel." },
];

export function HowToOrder() {
  return (
    <section aria-labelledby="how-title" className="relative py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <p className="label">How it works</p>
          <h2 id="how-title" className="mt-4 text-4xl font-extrabold leading-[0.95] sm:text-5xl">Three steps to a good evening.</h2>
        </Reveal>
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.n}>
              <Reveal delay={i * 0.06} className="h-full rounded-2xl bg-surface p-8 ring-1 ring-line">
                <span className="grid size-11 place-items-center rounded-full bg-amber font-display text-lg font-extrabold text-bg">{s.n}</span>
                <h3 className="mt-6 text-2xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
