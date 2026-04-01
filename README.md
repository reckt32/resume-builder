# Resume Builder

A split-screen resume builder built with Next.js 14. Type on the left, see a live-updating, print-ready resume on the right. All data stays in localStorage — no backend, no accounts.

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy

Push to GitHub and import the repo on [vercel.com/new](https://vercel.com/new). No environment variables needed.

## Tech Decisions

- **Next.js 14 (App Router)** — file-based routing, server components where possible, fast builds on Vercel.
- **Tailwind CSS** — utility-first styling for rapid iteration without maintaining separate CSS files.
- **Framer Motion** — smooth collapse/expand, slide transitions, and micro-interactions without manual keyframe management.
- **dnd-kit** — accessible drag-and-drop reordering for experience entries.
- **localStorage** — zero-dependency persistence. Works offline, no sign-up friction.
- **window.print() with @page CSS** — simplest reliable PDF export across browsers.
