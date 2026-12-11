# Muhammad Saad · Portfolio

Personal portfolio and service site: fast websites, booking systems and automations for small businesses.

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS 4 · static export-friendly (every route is prerendered).

Design based on ["Personal website | Portfolio" by Mahmood Fazile](https://www.figma.com/community/file/1351551318943737601/personal-website-portfolio) (CC BY 4.0), recoloured to match the MS logo.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
```

On this Windows machine the build needs telemetry off (`NEXT_TELEMETRY_DISABLED=1`), because Next.js can't write its config file otherwise.

## Where things are

| What | File |
|---|---|
| **All text, links, projects, prices** | `src/data/site.ts` (edit this, not the components) |
| Page sections | `src/components/Sections.tsx` |
| Placeholder project "screenshots" | `src/components/Visuals.tsx` |
| Logo (vector MS mark) | `src/components/Logo.tsx`, favicon in `src/app/icon.svg` |
| Colours, layout, responsive rules | `src/app/globals.css` (`--accent` is the logo blue) |
| SEO: title, description, Person schema | `src/app/layout.tsx` |
| Link-preview image (LinkedIn/WhatsApp) | `src/app/opengraph-image.tsx` |
| Sitemap / robots | `src/app/sitemap.ts`, `src/app/robots.ts` |
| Photo | `public/images/muhammad-saad.webp` |

## Before going live (TODO)

- [ ] Buy the domain, then set `site.url` in `src/data/site.ts`
- [ ] Create a Cal.com/Calendly link and set `site.bookingUrl` (it's a mailto link for now)
- [ ] Add a public CV **without your phone number** at `public/Muhammad-Saad-CV.pdf` and set `site.cvUrl` (the "Download CV" button appears automatically)
- [ ] Replace placeholder visuals with real screenshots (check what HERN/Techtronix allow for CarBee and MinWalaModel)
- [ ] Build the two demo sites, then add their `href` in `demoSites`
- [ ] Deploy to Vercel, connect the domain, submit the sitemap in Google Search Console
- [ ] Run Lighthouse on mobile and fix anything under 90
