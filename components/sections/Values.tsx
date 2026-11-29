import { Reveal } from "@/components/ui/Reveal";

/* PLACEHOLDER — confirm each promise with the owner before launch. */
const VALUES = [
  { n: "01", title: "Baked every morning", text: "Our brioche buns are baked fresh each day, then toasted to order so they stay soft inside and crisp on the cut." },
  { n: "02", title: "Pressed by hand", text: "Every patty is portioned and pressed by hand, then smashed on a hot griddle for a deep, crunchy crust." },
  { n: "03", title: "Sauces from scratch", text: "House burger sauce, chilli glaze, mint mayo: made in our kitchen, in small batches." },
  { n: "04", title: "Veg done properly", text: "Veg burgers aren't an afterthought here. They get their own recipes, and every item is clearly marked veg or non-veg." },
];

export function Values() {
  return (
    <section aria-labelledby="values-title" className="warm-surface relative py-24 md:py-36">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="label">What we believe</p>
          <h2 id="values-title" className="mt-4 text-4xl font-extrabold leading-[0.95] sm:text-5xl md:text-6xl">
            Simple food, <span className="text-amber">done right.</span>
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 md:mt-20">
          {VALUES.map((v, i) => (
            <li key={v.n}>
              <Reveal delay={i * 0.06}>
                <span className="font-display text-5xl font-extrabold text-amber/80">{v.n}</span>
                <h3 className="mt-4 text-2xl font-bold">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed">{v.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
