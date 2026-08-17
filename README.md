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

https://monika-museiac.netlify.app/
