"use client";

import { useState, FormEvent, MouseEvent } from "react";

const NAV_LINKS = [
  { label: "About", href: "https://www.museiac.com/about" },
  { label: "Services", href: "https://www.museiac.com/services" },
  { label: "Subscription", href: "https://www.museiac.com/subscription" },
  { label: "Contact", href: "https://www.museiac.com/contact" },
];

const TRACKS = [
  {
    tag: "For labels",
    title: "Roster & Label Partners",
    copy:
      "Manage a full artist roster from one dashboard. Bulk uploads, per-artist royalty splits, and WhatsApp-based intake for artists who'd rather text a track than log into a portal.",
    points: ["Multi-artist dashboard", "Automated split payouts", "Priority onboarding support"],
  },
  {
    tag: "For rights teams",
    title: "Sync & Brand Licensing",
    copy:
      "Get your catalogue in front of music supervisors and brand partners looking to license for film, ads, and content — with clean, verifiable rights data behind every track.",
    points: ["Sync-ready metadata", "Clearance & rights docs on file", "Direct supervisor outreach"],
  },
  {
    tag: "For builders",
    title: "Platform & Technology Partners",
    copy:
      "Building analytics, royalty tooling, or fan-engagement products for independent artists? Integrate with Museiac's catalogue and payout infrastructure via API.",
    points: ["API & webhook access", "Blockchain royalty tracking (BitSong)", "Co-marketing to our artist base"],
  },
];

const STEPS = [
  { n: "01", title: "Apply", copy: "Tell us who you are and what you're looking to do — takes two minutes." },
  { n: "02", title: "Review", copy: "Our partnerships team reviews your catalogue, tools, or brief within 3–5 days." },
  { n: "03", title: "Go live", copy: "We onboard you directly — dashboard access, integration keys, or a signed license." },
];

const PLATFORMS = [
  { label: "S", name: "Streaming (Spotify-class)" },
  { label: "A", name: "Apple Music-class" },
  { label: "J", name: "JioSaavn-class" },
  { label: "Y", name: "YouTube Music-class" },
  { label: "+146", name: "150+ stores worldwide" },
];

export default function PartnershipsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [orgType, setOrgType] = useState("Label");
  const [heroPos, setHeroPos] = useState({ x: "50%", y: "30%" });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  function handleHeroMouseMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setHeroPos({ x: `${px * 100}%`, y: `${py * 100}%` });
    setTilt({ rx: (px - 0.5) * 18, ry: (py - 0.5) * -18 });
  }

  function handleHeroMouseLeave() {
    setTilt({ rx: 0, ry: 0 });
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Demo-only: no backend wired up yet. In production this would POST
    // to an API route (e.g. /api/partnerships) that emails the partnerships
    // team and stores the lead in Postgres alongside subscription data.
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-20 border-b border-line/70 bg-ink/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="https://www.museiac.com" className="font-display text-lg font-semibold tracking-tight text-paper">
            Museiac
          </a>
          <div className="hidden items-center gap-8 text-sm text-mute md:flex">
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} className="transition-colors hover:text-paper">
                {l.label}
              </a>
            ))}
          </div>
          <a
            href="#apply"
            className="rounded-full bg-signal px-4 py-2 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
          >
            Partner with us
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="hero-gradient relative overflow-hidden px-6 pb-28 pt-24 md:pt-32"
        style={{ ["--x" as string]: heroPos.x, ["--y" as string]: heroPos.y }}
      >
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="mb-5 inline-block rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-widest text-electric backdrop-blur-sm">
            Partnerships
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-paper md:text-6xl">
            Your catalogue.<br />Our infrastructure.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80">
            Labels, sync teams, and platforms partner with Museiac to distribute, license, and pay out
            music across 150+ stores worldwide — with a royalty split you can actually see.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="#apply"
              className="rounded-full bg-signal px-6 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
            >
              Apply to partner
            </a>
            <a
              href="#tracks"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-paper transition-colors hover:border-electric hover:text-electric"
            >
              See partnership types
            </a>
          </div>
        </div>

        {/* Signature element: a 3D orbit scene — your catalogue at the center,
            150+ distribution partners orbiting it, tilting with the cursor. */}
        <div className="scene mx-auto mt-20 hidden h-[380px] w-full max-w-lg md:block">
          <div
            className="scene-inner relative h-full w-full"
            style={{ ["--rx" as string]: `${tilt.rx}deg`, ["--ry" as string]: `${tilt.ry}deg` }}
          >
            {/* Orbit rings, largest to smallest, each spinning independently */}
            <div className="orbit-ring absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2">
              <div className="orbit-track" style={{ animationDuration: "26s" }}>
                {PLATFORMS.map((p, i) => {
                  const angle = (360 / PLATFORMS.length) * i;
                  return (
                    <div
                      key={p.label}
                      className="orbit-node"
                      style={{ transform: `rotate(${angle}deg) translateX(170px)` }}
                    >
                      <div
                        className="orbit-node-face flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xs font-semibold text-paper backdrop-blur-md"
                        style={{ animationDuration: "26s" }}
                        title={p.name}
                      >
                        {p.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="orbit-ring absolute left-1/2 top-1/2 h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 opacity-70">
              <div className="orbit-track reverse" style={{ animationDuration: "18s" }} />
            </div>

            {/* Ambient glow behind the core card */}
            <div
              className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/40 blur-3xl"
              style={{ animation: "pulse-glow 4s ease-in-out infinite" }}
            />

            {/* Core card: the "your catalogue" dashboard */}
            <div className="core-card absolute left-1/2 top-1/2 w-64 -translate-x-1/2 -translate-y-1/2 rounded-xl2 border border-white/15 bg-ink/70 p-5 backdrop-blur-xl">
              <p className="text-[10px] font-medium uppercase tracking-widest text-paper/60">Your catalogue</p>
              <p className="font-display mt-1 text-lg font-semibold text-paper">Live in 150+ stores</p>
              <div className="mt-4 flex h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[80%] bg-signal" />
                <div className="h-full w-[20%] bg-white/20" />
              </div>
              <div className="mt-2 flex justify-between text-[11px]">
                <span className="font-semibold text-signal">80% to you</span>
                <span className="text-paper/60">20% covers the rest</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile fallback: the flat 80/20 card, no 3D scene (kept light for small screens) */}
        <div className="mx-auto mt-14 w-full max-w-md rounded-xl2 border border-white/15 bg-white/5 p-6 backdrop-blur-sm md:hidden">
          <p className="text-xs font-medium uppercase tracking-widest text-paper/70">Every partnership, same math</p>
          <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-ink/60">
            <div className="h-full w-[80%] bg-signal" />
            <div className="h-full w-[20%] bg-white/20" />
          </div>
          <div className="mt-3 flex justify-between text-sm">
            <span className="font-semibold text-signal">80% to you</span>
            <span className="text-paper/70">20% covers distribution, rights &amp; payouts</span>
          </div>
        </div>
      </section>

      {/* Partnership tracks */}
      <section id="tracks" className="border-t border-line/70 bg-surface/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="font-display text-2xl font-semibold text-paper md:text-3xl">
            Three ways to build with Museiac
          </h2>
          <p className="mt-3 max-w-xl text-mute">
            Pick the track that matches what you're bringing — a roster, a rights desk, or a product.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TRACKS.map((t) => (
              <div
                key={t.title}
                className="flex flex-col rounded-xl2 border border-line bg-ink p-6 transition-colors hover:border-signal/60"
              >
                <span className="text-xs font-medium uppercase tracking-widest text-signal">{t.tag}</span>
                <h3 className="font-display mt-3 text-lg font-semibold text-paper">{t.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{t.copy}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {t.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-paper">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-2xl font-semibold text-paper md:text-3xl">How partnering works</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n}>
              <span className="font-display text-3xl font-semibold text-signal/80">{s.n}</span>
              <h3 className="font-display mt-3 text-lg font-semibold text-paper">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{s.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Apply form */}
      <section id="apply" className="border-t border-line/70 bg-surface/40">
        <div className="mx-auto max-w-2xl px-6 py-20">
          <h2 className="font-display text-2xl font-semibold text-paper md:text-3xl">Apply to partner</h2>
          <p className="mt-3 text-mute">Tell us a bit about you — we'll follow up within 3–5 business days.</p>

          {submitted ? (
            <div className="mt-8 rounded-xl2 border border-signal/40 bg-signalDim/20 p-6">
              <p className="font-semibold text-signal">Application received.</p>
              <p className="mt-1 text-sm text-mute">
                Thanks — our partnerships team will reach out at the email you provided.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-sm font-medium text-paper">
                    Name
                  </label>
                  <input
                    id="name"
                    required
                    type="text"
                    className="mt-2 w-full rounded-lg border border-line bg-ink px-4 py-2.5 text-sm text-paper outline-none focus:border-signal"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium text-paper">
                    Email
                  </label>
                  <input
                    id="email"
                    required
                    type="email"
                    className="mt-2 w-full rounded-lg border border-line bg-ink px-4 py-2.5 text-sm text-paper outline-none focus:border-signal"
                    placeholder="you@label.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="orgType" className="text-sm font-medium text-paper">
                  I'm applying as a
                </label>
                <select
                  id="orgType"
                  value={orgType}
                  onChange={(e) => setOrgType(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-line bg-ink px-4 py-2.5 text-sm text-paper outline-none focus:border-signal"
                >
                  <option>Label</option>
                  <option>Sync / brand licensing team</option>
                  <option>Platform or technology partner</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="text-sm font-medium text-paper">
                  A bit about what you're looking to do
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="mt-2 w-full resize-none rounded-lg border border-line bg-ink px-4 py-2.5 text-sm text-paper outline-none focus:border-signal"
                  placeholder="Roster size, catalogue, or the product you're building"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-signal px-6 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.01]"
              >
                Submit application
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line/70">
        <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-mute">
          <div className="flex flex-col justify-between gap-4 sm:flex-row">
            <p>© {new Date().getFullYear()} Museiac. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="mailto:contact@museiac.com" className="hover:text-paper">
                contact@museiac.com
              </a>
              <a href="https://wa.me/919211541101" className="hover:text-paper">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
