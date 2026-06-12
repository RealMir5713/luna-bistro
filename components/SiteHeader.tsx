"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-espresso/10 bg-cream/95 backdrop-blur-lg">
      <div className="shell flex h-20 items-center justify-between lg:h-[88px]">
        <Link href="/" className="group inline-flex items-center gap-3" aria-label="Luna Bistro home">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/60 font-display text-lg text-gold transition group-hover:bg-gold group-hover:text-espresso">L</span>
          <span>
            <span className="block font-display text-xl leading-none tracking-wide">Luna</span>
            <span className="mt-1 block text-[0.55rem] font-semibold uppercase tracking-[0.34em] text-espresso/55">Bistro</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link key={link.href} href={link.href} className={`relative py-2 text-xs font-semibold uppercase tracking-[0.15em] transition hover:text-gold ${active ? "text-gold" : "text-espresso/70"}`}>
                {link.label}
                <span className={`absolute inset-x-0 -bottom-1 mx-auto h-px bg-gold transition-all ${active ? "w-full" : "w-0"}`} />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link href="/reservations" className="button-dark">Book a table</Link>
        </div>

        <button type="button" className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-espresso/15 lg:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label="Toggle navigation">
          <span className={`h-px w-5 bg-espresso transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`h-px w-5 bg-espresso transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </div>

      <div className={`overflow-hidden border-t border-espresso/10 bg-cream transition-[max-height,opacity] duration-300 lg:hidden ${open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"}`}>
        <nav className="shell flex flex-col py-5" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={`border-b border-espresso/10 py-4 font-display text-2xl ${pathname === link.href ? "text-gold" : "text-espresso"}`}>{link.label}</Link>
          ))}
          <Link href="/reservations" className="button-dark mt-5">Book a table</Link>
        </nav>
      </div>
    </header>
  );
}
