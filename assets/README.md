# Buildathon 2026 brand assets

| File | Size | Use |
|---|---|---|
| google-form-header.png | 1600 x 400 | Google Forms header image (Customise theme > Header > Upload) |
| google-form-header@2x.png | 3200 x 800 | Same, sharper on high-resolution screens |
| id-card-form-header.png | 1600 x 400 | Google Forms header for the participant ID card photo form |
| id-card-form-header@2x.png | 3200 x 800 | Same, sharper on high-resolution screens |
| social-preview.png | 1200 x 630 | Link previews on WhatsApp, LinkedIn, X, Discord (also served as /og.png) |
| buildathon-logo.png | 2400 x 1200, transparent | Logo lockup for posts, slides and partner decks |
| favicon-512.png | 512 x 512, transparent | Favicon / profile picture source |
| apple-icon.png | 180 x 180 | iPhone home-screen icon (also served as /apple-icon.png) |
| notion-cover.png | 3000 x 1200 | Notion page cover (Add cover > Upload). Art stays in the middle band Notion shows |
| winner-plate/*.pdf | 75 mm circle + 2 mm bleed, 3 pages | Round inserts for the winners' plates: Winner, First and Second Runner-up. The final design is `white` (colourful logo); `black-disc` and `clear-black-print` are earlier versions. Also as PNGs |

To regenerate after a design change, run the site and capture
`/brand?asset=form|idform|og|logo|icon|apple|notion` at the sizes above.

## Presentation template

The 7-slide template is served from `/brand-kit` as PPTX and PDF
(`public/brand-kit/Buildathon-2026-Presentation-Template.*`).
Its source is in `deck-source/`: run `python build_deck.py out.pptx`
(needs `python-pptx`), then open it in PowerPoint with Figtree and
Geist Pixel Square installed and save with "Embed fonts" on, and export the PDF.

## Social media posts

Posters, the LinkedIn carousel and the Luma covers are not kept in this repo.
Render them locally from `app/social/page.tsx` (`/social?asset=...`) into
`assets/social/`, which is git-ignored along with their source photos in
`public/social/`.
