import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRight, ScooterIcon, WhatsAppIcon } from "@/components/ui/icons";
import { siteConfig, whatsappLink } from "@/lib/site-config";

const OPTIONS = [
  {
    name: "Swiggy",
    note: "Delivered by Swiggy",
    href: siteConfig.links.swiggy,
    accent: "#FC8019",
    icon: <ScooterIcon className="size-7" />,
  },
  {
    name: "Zomato",
    note: "Delivered by Zomato",
    href: siteConfig.links.zomato,
    accent: "#E23744",
    icon: <ScooterIcon className="size-7" />,
  },
  {
    name: "WhatsApp",
    note: "Order direct from us",
    href: whatsappLink(),
    accent: "#25D366",
    icon: <WhatsAppIcon className="size-7" />,
  },
];

export function OrderOnline() {
  return (
    <section id="order" aria-labelledby="order-title" className="warm-surface relative py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          id="order-title"
          label="Order online"
          title={<>Hot, stacked and <span className="text-amber">on its way.</span></>}
          intro="Pick your favourite app, or message us on WhatsApp to order direct."
        />

        <ul className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-5">
          {OPTIONS.map((o, i) => (
            <li key={o.name}>
              <Reveal delay={i * 0.08}>
                <a
                  href={o.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex min-h-36 items-center justify-between gap-6 overflow-hidden rounded-2xl bg-bg p-7 ring-1 ring-line transition-[box-shadow,transform] duration-700 ease-brand hover:-translate-y-1 hover:ring-amber/60 md:min-h-52 md:flex-col md:items-start md:p-9"
                >
                  <span className="grid size-14 place-items-center rounded-full text-white" style={{ background: o.accent }}>
                    {o.icon}
                  </span>
                  <span className="flex flex-1 items-end justify-between gap-4 md:w-full">
                    <span>
                      <span className="block font-display text-3xl font-extrabold text-cream/92 md:text-4xl">{o.name}</span>
                      <span className="mt-1 block text-sm">{o.note}</span>
                    </span>
                    <ArrowUpRight className="size-7 shrink-0 text-amber transition-transform duration-700 ease-brand group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>

        {/* PLACEHOLDER — edit deliveryNote in lib/site-config.ts */}
        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-cream/60">
          <span className="font-semibold text-cream/75">Delivery areas: </span>
          {siteConfig.deliveryNote}
        </p>
      </div>
    </section>
  );
}
