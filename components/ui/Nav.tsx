"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig, telLink } from "@/lib/site-config";
import { DURATION, EASE } from "@/lib/motion";
import { ButtonLink, buttonClass } from "./Button";
import { CloseIcon, MenuIcon, PhoneIcon } from "./icons";

const LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our Story" },
  { href: "/history", label: "Burger History" },
  { href: "/order", label: "Order" },
  { href: "/visit", label: "Visit Us" },
  { href: "/contact", label: "Contact" },
];

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname() ?? "/";

  // close the mobile menu whenever the route changes
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      toggleRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ease-brand",
          scrolled || open ? "border-b border-line bg-bg/95" : "border-b border-transparent bg-transparent",
        ].join(" ")}
      >
        <nav aria-label="Main" className="container-x flex h-16 items-center justify-between">
          <Link href="/" className="font-display text-2xl font-extrabold tracking-tight text-cream/92" aria-label={`${siteConfig.name} — home`}>
            {siteConfig.name}
            <span className="text-amber">.</span>
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            <ul className="flex items-center gap-6 lg:gap-7">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(pathname, l.href) ? "page" : undefined}
                    className="relative text-sm font-medium text-cream/75 transition-colors duration-500 hover:text-amber aria-[current=page]:text-amber"
                  >
                    {l.label}
                    {isActive(pathname, l.href) && (
                      <motion.span layoutId="nav-active" className="absolute -bottom-1.5 left-0 right-0 h-px bg-amber" transition={{ duration: DURATION.fast, ease: EASE }} />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
            <ButtonLink href="/order" className="!h-10">
              Order now
            </ButtonLink>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="-mr-2 grid size-11 place-items-center rounded-full text-cream lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bg px-6 pb-28 pt-24 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.fast, ease: EASE }}
          >
            <ul className="flex flex-1 flex-col justify-center gap-2">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: DURATION.base, ease: EASE, delay: 0.05 + i * 0.05 }}
                >
                  <Link
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(pathname, l.href) ? "page" : undefined}
                    className="block py-1.5 font-display text-[2.6rem] font-extrabold leading-tight text-cream/92 active:text-amber aria-[current=page]:text-amber"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <a href={telLink()} className="flex items-center gap-3 text-cream/70">
              <PhoneIcon className="size-5 text-amber" /> {siteConfig.phone}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-bg/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:hidden">
        <div className="grid grid-cols-2 gap-3">
          <a href={telLink()} className={buttonClass("secondary", "md", "w-full")}>
            <PhoneIcon className="size-4" /> Call
          </a>
          <Link href="/order" onClick={() => setOpen(false)} className={buttonClass("primary", "md", "w-full")}>
            Order now
          </Link>
        </div>
      </div>
    </>
  );
}
