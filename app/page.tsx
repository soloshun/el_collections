import Image from "next/image";
import Nav from "./components/Nav";
import Reveal from "./components/Reveal";
import WhatsAppFloat from "./components/WhatsAppFloat";
import { SITE, waLink } from "./site";

const COLLECTIONS = [
  {
    no: "01",
    name: "Resin Art & Crafts",
    desc: "Hand-poured resin keepsakes, trays and décor — each piece set with pigment, petal and a little patience.",
    enquiry: "Hi EJ Collections, I'm interested in your Resin Art & Crafts.",
  },
  {
    no: "02",
    name: "Beaded Bags",
    desc: "Intricately beaded handbags and clutches, strung by hand to carry a quiet kind of statement.",
    enquiry: "Hi EJ Collections, I'd love to see your Beaded Bags.",
  },
  {
    no: "03",
    name: "Ankara Apparel",
    desc: "Ankara t-shirts and pieces that wear heritage with ease — bold prints, tailored calm.",
    enquiry: "Hi EJ Collections, I'm interested in your Ankara Apparel.",
  },
  {
    no: "04",
    name: "Bespoke & More",
    desc: "Custom commissions and gifting. Tell us what you imagine — we'll craft it to order.",
    enquiry: "Hi EJ Collections, I'd like to discuss a bespoke / custom piece.",
  },
];

const STEPS = [
  {
    no: "I",
    title: "Choose your piece",
    desc: "Browse the collections and find the craft that speaks to you.",
  },
  {
    no: "II",
    title: "Message on WhatsApp",
    desc: "Tap to chat with us directly — share your selection, colours and quantity.",
  },
  {
    no: "III",
    title: "Crafted & delivered",
    desc: "We confirm the details, handcraft your order and arrange delivery.",
  },
];

export default function Home() {
  return (
    <>
      <Nav />
      <WhatsAppFloat />

      <main id="top" className="flex flex-1 flex-col">
        {/* ───────────────── HERO ───────────────── */}
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-teal-900 text-cream">
          {/* layered brand gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 120% at 50% -10%, #14564c 0%, #0a3a34 45%, #061f1c 100%)",
            }}
          />
          {/* faint gold ribbons */}
          <div className="pointer-events-none absolute -left-24 top-10 h-[480px] w-[480px] rounded-full bg-gold/10 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 bottom-0 h-[520px] w-[520px] rounded-full bg-teal-500/20 blur-3xl" />

          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            <Reveal>
              <Image
                src="/ej-collection-logo-bg.png"
                alt="EJ Collections"
                width={120}
                height={120}
                priority
                className="mx-auto mb-8 h-24 w-24 object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.4)] md:h-28 md:w-28"
              />
            </Reveal>

            <Reveal delay={120}>
              <p className="eyebrow mb-6 text-gold-soft">
                Handcrafted in Ghana
              </p>
            </Reveal>

            <Reveal delay={200}>
              <h1 className="font-serif text-5xl font-light leading-[0.95] tracking-tight sm:text-6xl md:text-8xl">
                EJ Collections
              </h1>
            </Reveal>

            <Reveal delay={320}>
              <div className="mx-auto my-8 h-px w-24 bg-gold/70" />
            </Reveal>

            <Reveal delay={380}>
              <p className="max-w-xl font-serif text-xl font-light italic text-cream/85 sm:text-2xl">
                Resin art, beaded bags & Ankara — objects made slowly, by hand,
                to be kept.
              </p>
            </Reveal>

            <Reveal delay={480}>
              <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
                <a
                  href={waLink(
                    `Hello ${SITE.name}, I'd like to place an order.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-cream px-9 py-4 text-xs font-medium uppercase tracking-[0.22em] text-teal-900 transition-all hover:bg-gold hover:text-ink"
                >
                  Order on WhatsApp
                </a>
                <a
                  href="#collections"
                  className="rounded-full border border-cream/40 px-9 py-4 text-xs font-medium uppercase tracking-[0.22em] text-cream transition-all hover:border-gold hover:text-gold-soft"
                >
                  View Collections
                </a>
              </div>
            </Reveal>
          </div>

          <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
            <span className="eyebrow text-cream/50">Scroll</span>
          </div>
        </section>

        {/* ───────────────── MARQUEE STRIP ───────────────── */}
        <div className="border-y border-teal-900/10 bg-cream-deep py-5">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6 text-center">
            {[
              "Hand-Poured Resin",
              "Beaded by Hand",
              "Ankara Prints",
              "Made to Order",
              "Ghana · Worldwide",
            ].map((item, i) => (
              <div key={item} className="flex items-center gap-10">
                {i > 0 && (
                  <span className="hidden h-1 w-1 rounded-full bg-gold sm:block" />
                )}
                <span className="eyebrow text-teal-900/70">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ───────────────── ATELIER / ABOUT ───────────────── */}
        <section
          id="atelier"
          className="mx-auto grid max-w-7xl gap-16 px-6 py-28 md:grid-cols-2 md:items-center md:px-10 md:py-36"
        >
          <Reveal className="order-2 md:order-1">
            <div className="relative">
              {/* logo-mark panel in place of a photo */}
              <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-sm bg-teal-900">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(100% 100% at 30% 20%, #14564c 0%, #082420 100%)",
                  }}
                />
                <Image
                  src="/ej-collection-logo-bg.png"
                  alt="EJ Collections monogram"
                  width={260}
                  height={260}
                  className="relative z-10 h-44 w-44 object-contain opacity-95 md:h-56 md:w-56"
                />
                <div className="absolute inset-4 z-10 border border-gold/30" />
              </div>
            </div>
          </Reveal>

          <div className="order-1 md:order-2">
            <Reveal>
              <p className="eyebrow text-gold">The Atelier</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 font-serif text-4xl font-light leading-tight text-teal-900 md:text-5xl">
                Small batches.
                <br />
                Made entirely by hand.
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <div className="rule-gold mt-8 w-20" />
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-8 max-w-md text-lg font-light leading-relaxed text-ink/75">
                EJ Collections began with a simple idea — that everyday objects
                deserve to be beautiful. From hand-poured resin and carefully
                beaded bags to vivid Ankara apparel, every piece is made in
                small numbers and finished with care.
              </p>
            </Reveal>
            <Reveal delay={320}>
              <p className="mt-5 max-w-md text-lg font-light leading-relaxed text-ink/75">
                Nothing is mass-produced. When you order, we craft it for you —
                so each piece carries the quiet character of something made by
                hand.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ───────────────── COLLECTIONS ───────────────── */}
        <section id="collections" className="bg-teal-900 text-cream">
          <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-36">
            <div className="mb-16 text-center">
              <Reveal>
                <p className="eyebrow text-gold-soft">What We Make</p>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="mt-6 font-serif text-4xl font-light md:text-6xl">
                  The Collections
                </h2>
              </Reveal>
            </div>

            <div className="grid gap-px overflow-hidden rounded-sm bg-cream/10 sm:grid-cols-2">
              {COLLECTIONS.map((c, i) => (
                <Reveal key={c.name} delay={i * 90}>
                  <a
                    href={waLink(c.enquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex h-full flex-col justify-between gap-12 bg-teal-900 p-10 transition-colors duration-500 hover:bg-[#0c443c] md:p-14"
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-serif text-2xl font-light text-gold">
                        {c.no}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream/60 transition-all duration-500 group-hover:border-gold group-hover:text-gold">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        >
                          <path
                            d="M7 17 17 7M17 7H8M17 7v9"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </div>
                    <div>
                      <h3 className="font-serif text-3xl font-light md:text-4xl">
                        {c.name}
                      </h3>
                      <p className="mt-4 max-w-sm text-base font-light leading-relaxed text-cream/65">
                        {c.desc}
                      </p>
                      <span className="mt-6 inline-block eyebrow text-cream/50 transition-colors group-hover:text-gold-soft">
                        Enquire →
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────────── SHOWCASE / QUOTE ───────────────── */}
        <section
          id="showcase"
          className="relative overflow-hidden bg-cream py-28 md:py-40"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/5 blur-3xl" />
          <div className="relative mx-auto max-w-4xl px-6 text-center">
            <Reveal>
              <Image
                src="/ej-collection-logo-bg.png"
                alt=""
                aria-hidden
                width={64}
                height={64}
                className="mx-auto mb-10 h-14 w-14 object-contain opacity-80"
              />
            </Reveal>
            <Reveal delay={120}>
              <blockquote className="font-serif text-3xl font-light italic leading-snug text-teal-900 md:text-5xl md:leading-[1.15]">
                “Each piece is made by hand, in small batches — so the thing you
                receive is truly your own.”
              </blockquote>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-10 eyebrow text-gold">EJ Collections</p>
            </Reveal>
          </div>
        </section>

        {/* ───────────────── HOW TO ORDER ───────────────── */}
        <section id="order" className="bg-cream-deep">
          <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-36">
            <div className="mb-16 text-center">
              <Reveal>
                <p className="eyebrow text-gold">Ordering Is Simple</p>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="mt-6 font-serif text-4xl font-light text-teal-900 md:text-6xl">
                  How to Order
                </h2>
              </Reveal>
            </div>

            <div className="grid gap-12 md:grid-cols-3">
              {STEPS.map((s, i) => (
                <Reveal key={s.no} delay={i * 120}>
                  <div className="text-center md:text-left">
                    <span className="font-serif text-5xl font-light text-gold">
                      {s.no}
                    </span>
                    <div className="rule-gold mx-auto mt-5 w-12 md:mx-0" />
                    <h3 className="mt-6 font-serif text-2xl font-medium text-teal-900">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-base font-light leading-relaxed text-ink/70">
                      {s.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={200}>
              <div className="mt-20 flex flex-col items-center gap-6 rounded-sm bg-teal-900 px-8 py-14 text-center text-cream md:px-16">
                <p className="eyebrow text-gold-soft">Ready when you are</p>
                <h3 className="max-w-2xl font-serif text-3xl font-light md:text-4xl">
                  Send us a message and we&apos;ll craft your order
                </h3>
                <a
                  href={waLink(
                    `Hello ${SITE.name}, I'd like to place an order.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-3 rounded-full bg-cream px-9 py-4 text-xs font-medium uppercase tracking-[0.22em] text-teal-900 transition-all hover:bg-gold hover:text-ink"
                >
                  <svg viewBox="0 0 32 32" className="h-4 w-4 fill-current">
                    <path d="M16.004 3C9.383 3 4 8.383 4 15.004c0 2.114.553 4.18 1.605 6.004L4 29l8.18-1.57a11.93 11.93 0 0 0 3.824.63h.004C22.625 28.06 28 22.676 28 16.055 28 9.434 22.625 3 16.004 3Zm0 21.84a9.9 9.9 0 0 1-3.464-.64l-.249-.1-4.852.93.967-4.73-.162-.257a9.86 9.86 0 0 1-1.512-5.79c0-5.46 4.45-9.91 9.92-9.91 5.469 0 9.918 4.45 9.918 9.91 0 5.46-4.453 9.91-9.93 9.91Z" />
                  </svg>
                  {SITE.whatsappDisplay}
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ───────────────── FOOTER ───────────────── */}
      <footer className="bg-ink text-cream/80">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <div className="flex flex-col items-center gap-10 text-center md:flex-row md:items-start md:justify-between md:text-left">
            <div className="max-w-sm">
              <div className="flex items-center justify-center gap-3 md:justify-start">
                <Image
                  src="/ej-collection-logo-bg.png"
                  alt="EJ Collections"
                  width={44}
                  height={44}
                  className="h-10 w-10 object-contain"
                />
                <span className="font-serif text-xl font-semibold tracking-wide text-cream">
                  EJ Collections
                </span>
              </div>
              <p className="mt-5 text-sm font-light leading-relaxed text-cream/60">
                Handcrafted resin art, beaded bags & Ankara apparel. Made by
                hand in Ghana, shipped with care.
              </p>
            </div>

            <div className="flex flex-col items-center gap-4 md:items-end">
              <p className="eyebrow text-gold-soft">Find Us</p>
              <a
                href={waLink(`Hello ${SITE.name}, I'd like to place an order.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-light text-cream transition-colors hover:text-gold"
              >
                WhatsApp · {SITE.whatsappDisplay}
              </a>
              <div className="mt-2 flex items-center gap-5">
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/60 transition-colors hover:text-gold"
                  aria-label="Instagram"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 1.62c-3.15 0-3.5.01-4.74.07-1.14.05-1.76.24-2.17.4-.55.21-.94.47-1.35.88-.41.41-.67.8-.88 1.35-.16.41-.35 1.03-.4 2.17-.06 1.24-.07 1.59-.07 4.74s.01 3.5.07 4.74c.05 1.14.24 1.76.4 2.17.21.55.47.94.88 1.35.41.41.8.67 1.35.88.41.16 1.03.35 2.17.4 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c1.14-.05 1.76-.24 2.17-.4.55-.21.94-.47 1.35-.88.41-.41.67-.8.88-1.35.16-.41.35-1.03.4-2.17.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.05-1.14-.24-1.76-.4-2.17a3.6 3.6 0 0 0-.88-1.35 3.6 3.6 0 0 0-1.35-.88c-.41-.16-1.03-.35-2.17-.4-1.24-.06-1.59-.07-4.74-.07Zm0 2.76a5.46 5.46 0 1 1 0 10.92 5.46 5.46 0 0 1 0-10.92Zm0 9a3.54 3.54 0 1 0 0-7.08 3.54 3.54 0 0 0 0 7.08Zm5.68-9.23a1.27 1.27 0 1 1-2.55 0 1.27 1.27 0 0 1 2.55 0Z" />
                  </svg>
                </a>
                <a
                  href={SITE.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/60 transition-colors hover:text-gold"
                  aria-label="Facebook"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                    <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
                  </svg>
                </a>
                <a
                  href={SITE.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/60 transition-colors hover:text-gold"
                  aria-label="TikTok"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                    <path d="M16.6 5.82a4.28 4.28 0 0 1-1.04-2.82h-3.1v12.4a2.52 2.52 0 0 1-2.52 2.42 2.52 2.52 0 1 1 .7-4.94v-3.16a5.62 5.62 0 0 0-.7-.04A5.66 5.66 0 1 0 15.6 15.4V9.01a7.33 7.33 0 0 0 4.4 1.46V7.36a4.28 4.28 0 0 1-3.4-1.54Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-8 text-xs tracking-wide text-cream/40 md:flex-row">
            <p>© {2026} EJ Collections. All rights reserved.</p>
            <p>Handcrafted in Ghana · Made to order</p>
          </div>
        </div>
      </footer>
    </>
  );
}
