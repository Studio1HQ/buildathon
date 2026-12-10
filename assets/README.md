# Buildathon 2026 brand assets

| File | Size | Use |
|---|---|---|
| google-form-header.png | 1600 x 400 | Google Forms header image (Customise theme > Header > Upload) |
| google-form-header@2x.png | 3200 x 800 | Same, sharper on high-resolution screens |
| social-preview.png | 1200 x 630 | Link previews on WhatsApp, LinkedIn, X, Discord (also served as /og.png) |
| buildathon-logo.png | 2400 x 1200, transparent | Logo lockup for posts, slides and partner decks |
| favicon-512.png | 512 x 512, transparent | Favicon / profile picture source |
| apple-icon.png | 180 x 180 | iPhone home-screen icon (also served as /apple-icon.png) |
| notion-cover.png | 3000 x 1200 | Notion page cover (Add cover > Upload). Art stays in the middle band Notion shows |

To regenerate after a design change, run the site and capture
`/brand?asset=form|og|logo|icon|apple|notion` at the sizes above.

## Presentation template

The 7-slide template is served from `/brand-kit` as PPTX and PDF
(`public/brand-kit/Buildathon-2026-Presentation-Template.*`).
Its source is in `deck-source/`: run `python build_deck.py out.pptx`
(needs `python-pptx`), then open it in PowerPoint with Figtree and
Geist Pixel Square installed and save with "Embed fonts" on, and export the PDF.

## LinkedIn and Instagram carousel

Six slides, 1080 x 1350 (4:5), exported at 2x in `social/carousel/`:
01 cover, 02 what is Buildathon, 03 why take part, 04 perks, 05 timeline, 06 register.

- **LinkedIn:** post `Buildathon-2026-Carousel-LinkedIn.pdf` as a document.
- **Instagram:** upload the six PNGs in order.

Source: `app/social/page.tsx` (`/social?asset=c1` … `c6`). Copy comes from `lib/content.ts`, so dates and the timeline stay in sync with the site.
