# Museiac — Partnerships Page

Part B submission for the Full-Stack Web Developer Intern technical assignment.
A landing page for labels, sync/licensing teams, and platform partners to apply
to work with Museiac.

## Why this page

Museiac's homepage sells the platform to individual artists (upload music,
keep 80%). It doesn't currently speak to the three other audiences the
"partnerships" idea implies — labels managing a roster, sync/brand teams
looking to license the catalogue, and other products wanting to build on
Museiac's API. This page gives each of those three a track of their own,
plus a single application form that routes them all in.

The 80/20 royalty split is the one number Museiac already leads with on its
real site, so it's used here as the page's signature visual (a simple split
bar) rather than a generic stat block.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS, with brand tokens (`ink`, `surface`, `signal`, etc.) defined
  in `tailwind.config.ts` and pulled from Museiac's real theme color (`#0f172a`)
- No backend — the application form is a client-side demo (see note below)

## Setup

```bash
npm install
npm run dev      # local dev server at http://localhost:3000
npm run build    # production build
```

## Deploy

Import this repo into Vercel or Netlify — zero config needed, it's a
standard Next.js app.

## Notes / what I'd do with more time

- **Wire the form to a real backend.** Right now `handleSubmit` in
  `app/page.tsx` just flips local state to show a success message. In
  production this would POST to an API route that emails the partnerships
  team and writes the lead into the same Postgres database as subscriptions,
  so partner applications show up next to regular signups.
- **Swap the font stack for real display/body fonts** (e.g. Space Grotesk +
  Inter via `next/font/google`). I built this in a sandboxed environment
  without outbound access to Google Fonts, so I used a system-font fallback
  to keep the build 100% reliable. The `--font-display` / `--font-body`
  variables in `app/globals.css` are the only thing to change.
- **Add real logos/testimonials** for the label/sync/platform sections once
  Museiac has partners to name.
- **Dependency freshness**: this uses Next.js 14.2.x (matches the job
  listing's stated stack). A few Next.js advisories apply to features this
  page doesn't use (middleware, i18n, Server Actions, WebSocket upgrades) —
  worth an upgrade to Next 15/16 before this goes to production.
