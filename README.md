# Manikanta Dabbati (`Mr. J3`) — Portfolio

> Personal developer portfolio built with **TanStack Start**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Cloudflare Workers** config.

[![React 19](https://img.shields.io/badge/React-19-61DAFB.svg?logo=react&logoColor=black)](package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6.svg?logo=typescript&logoColor=white)](tsconfig.json)
[![TanStack Start](https://img.shields.io/badge/TanStack-Start%20%2F%20Router-FF4154.svg)](src/router.tsx)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4.svg?logo=tailwindcss&logoColor=white)](src/styles.css)

## Highlights
- **Interactive Hero & Particles:** Typing animation, HTML5 canvas particle network, smooth Framer Motion transitions, and downloadable PDF resume (`public/ManikantaDabbati_Resume.pdf`).
- **Featured Projects Showcase:** Directly links to verified repositories — **MindQ**, **Retail Shelf Monitoring**, **Telangana Atlas** (with downloadable `v1.0.0` offline release), **FixMate**, and **AI Personal Examiner**.
- **Full Developer Profile:** About stats, animated skill bars, education/experience timeline, certifications, SEO/OpenGraph metadata with Person JSON-LD, and a `mailto:` contact form.
- **SSR & Edge Ready:** Configured with TanStack Start server entry (`src/server.ts`) and Cloudflare Wrangler (`wrangler.jsonc`).

## Quick Start (Desktop & LAN)

```bash
npm install
# Desktop + phones/tablets on same Wi-Fi/Hotspot:
npx vite dev --host 0.0.0.0 --port 5173
```
- **Desktop:** `http://localhost:5173/`
- **Phone / LAN:** `http://<your-PC-LAN-IP>:5173/`

### Build & Type-Check
```bash
npx tsc --noEmit
npm run build
```

## Notes
- Initially scaffolded with TanStack Start + `shadcn/ui` template via Lovable, then customized in `src/components/portfolio/` with personal data, verified project links, and resume asset.
- The contact form opens the visitor's default email client (`mailto:`) — no backend mail service is required.
