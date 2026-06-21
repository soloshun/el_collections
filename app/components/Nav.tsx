"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SITE, waLink } from "../site";

const LINKS = [
  { href: "#collections", label: "Collections" },
  { href: "#atelier", label: "The Atelier" },
  { href: "#showcase", label: "Showcase" },
  { href: "#order", label: "Order" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/90 backdrop-blur-md shadow-[0_1px_0_rgba(10,31,29,0.08)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-3" aria-label={SITE.name}>
          <Image
            src="/ej-collection-logo-bg.png"
            alt="EJ Collections logo"
            width={48}
            height={48}
            className="h-11 w-11 object-contain"
            priority
          />
          <span className="font-serif text-xl font-semibold tracking-wide text-teal-900">
            EJ Collections
          </span>
        </a>

        <div className="hidden items-center gap-10 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="eyebrow text-teal-900/80 transition-colors hover:text-gold"
            >
              {l.label}
            </a>
          ))}
          <a
            href={waLink(`Hello ${SITE.name}, I'd like to place an order.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-teal-900 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-teal-900 transition-all hover:bg-teal-900 hover:text-cream"
          >
            Order on WhatsApp
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-[6px] md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span
            className={`block h-px w-7 bg-teal-900 transition-all duration-300 ${
              open ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-7 bg-teal-900 transition-all duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-px w-7 bg-teal-900 transition-all duration-300 ${
              open ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-cream transition-all duration-500 md:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="font-serif text-3xl font-light text-teal-900"
          >
            {l.label}
          </a>
        ))}
        <a
          href={waLink(`Hello ${SITE.name}, I'd like to place an order.`)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
          className="mt-4 rounded-full bg-teal-900 px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] text-cream"
        >
          Order on WhatsApp
        </a>
      </div>
    </header>
  );
}
