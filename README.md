<p align="center">
  <img src="public/brand-kit/buildathon-logo.png" alt="Buildathon by Studio1" width="520" />
</p>

<p align="center">
  The official website for <strong>Buildathon by Studio1</strong>: one week of online hacking, then one day to build it live.
</p>

<p align="center">
  <a href="https://www.studio1hq.com/">Studio1</a> ·
  <a href="https://discord.gg/cCbjnxVhzx">Discord</a> ·
  <a href="#brand-assets">Brand kit</a>
</p>

---

## Overview

The site is a single, statically generated Next.js app. All event copy (dates, timeline, judges, sponsors, FAQ and links) is kept in one file, [`lib/content.ts`](lib/content.ts), so details can be changed without touching the layout.

**Highlights**

- White, centred design set in Figtree and Geist Pixel Square, with 3D voxel artwork drawn as SVG at runtime.
- Animated pixel "Buildathon" wordmark in the footer, with a colour shuffle.
- Responsive layout for small phones through to large desktop screens; respects `prefers-reduced-motion`.
- SEO built in: metadata, Open Graph and Twitter cards, JSON-LD (Organization, WebSite, Hackathon event, FAQ), `robots.txt`, `sitemap.xml`, a web manifest and `llms.txt`.
- Links whose URLs are still placeholders show a "goes live soon" notice instead of opening a dead page.

## Tech stack

| | |
|---|---|
| Framework | [Next.js 15](https://nextjs.org/) (App Router), React 19 |
| Language | TypeScript |
| Styling | Plain CSS ([`app/globals.css`](app/globals.css)) |
| Fonts | Figtree (Google Fonts), Geist Pixel Square ([`geist`](https://www.npmjs.com/package/geist)) |
| Icons | Custom voxel SVGs; [Lucide](https://lucide.dev/) (ISC) |

## Getting started

Requires Node.js 18.18 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

## Project structure

```
app/
  page.tsx                 Landing page
  community-partners/      Community partners page
  brand-kit/               Public brand kit (downloadable logos)
  brand/                   Hidden asset sheet used to export banners and icons (noindex)
  layout.tsx               Fonts, metadata, JSON-LD, top bar
  robots.ts, sitemap.ts, manifest.ts, llms.txt/
  icon.svg, favicon.ico, apple-icon.png
components/
  Logo.tsx                 Wordmark and "by Studio1 | date" lockup
  PixelWordmark.tsx        Brick-built footer wordmark with shuffle
  Voxel.tsx                Voxel SVG renderer and sprites
  Site.tsx                 Top bar, side artwork, footer
  Interactive.tsx          Navigation and scroll reveal
  ClickSound.tsx           Click sound and "goes live soon" notice
lib/
  content.ts               All site copy, dates and links
  seo.ts                   Absolute URLs and structured data
public/                    Logos, sponsor marks, Open Graph image, brand kit files
assets/                    Exported brand assets (form header, social preview, logo, icons)
```

## Editing content

Update [`lib/content.ts`](lib/content.ts) for any event change:

- `site`: name, dates, registration deadline, and the register, rule book, partner form, Discord and Studio1 URLs.
- `siteUrl`: the production domain. It is used for canonical URLs, the sitemap and structured data, so set it before going live.
- `facts`, `timeline`, `judges`, `sponsors`, `faq`: the sections of the landing page.

Any URL containing `your-` is treated as a placeholder and shows a "goes live soon" notice when clicked.

## Brand assets

The transparent logo, the "B" icon and the Studio1 logo can be downloaded from the `/brand-kit` page and are stored in [`public/brand-kit`](public/brand-kit). Banners for Google Forms, the social preview and app icons are in [`assets`](assets); see [`assets/README.md`](assets/README.md) for sizes and uses.

## Deployment

The site builds to static pages and can be deployed to Vercel or any host that runs Next.js. Before launch:

1. Set `siteUrl` and the contact email in `lib/content.ts` to the production domain.
2. Replace the placeholder register, rule book and partner form URLs.
3. Run `npm run build` and check the output for errors.

## License

© 2026 Studio1. All rights reserved. Sponsor and partner logos belong to their respective owners.
