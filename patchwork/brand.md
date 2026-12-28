# PatchWork brand (from live site https://patchwork.grok.me, styles-CN10m-8D.css, fetched 2026-10-16)

## Colors (CSS custom properties)
| Role | Token | Hex |
|---|---|---|
| Page background | --color-paper | #f6f1e8 |
| Alt background | --color-paper-2 | #efe7db |
| Card surface | --color-card | #fffdf8 |
| Main text | --color-ink | #1a1224 |
| Secondary text | --color-muted | #62586c |
| Borders / rules | --color-line | #e2d8cb |
| Primary accent (buttons, links, numbers) | --color-purple | #6c2bd9 |
| Deep purple (emphasis text) | --color-purple-deep | #3a1574 |
| Soft purple (tinted panels) | --color-purple-soft | #efe6fb |
| Secondary accent (shapes, highlights) | --color-lime | #8ee04a |
| Lime text on lime-soft pills | --color-lime-deep | #2f7a18 |
| Soft lime (pills) | --color-lime-soft | #e9f8d8 |

Text on purple uses paper (#f6f1e8). Never put lime text on paper (too low contrast); use lime-deep.

## Dark mode (added 2026-10-30, from Marley's Assistant ads)
Gradient #1E1A5C → #481C96 → #08060E; navy #161446; alert red #F05460; muted-on-dark #BEB4E6. CTA = lime pill, ink text. Full spec: brand/patchwork-brand-colors.md

## Fonts (Google Fonts)
- Display / headings: **Bricolage Grotesque**, bold (site loads weights 560 & 720). Box path: /usr/share/fonts/truetype/sand-box/google/Bricolage Grotesque/ (axes order: opsz, wght, wdth).
- Headline second line (2026-10-30): **Instrument Serif Italic**, /usr/share/fonts/truetype/sand-box/google/Instrument Serif/
- Body: **Outfit** 400/500/600. Box path: /usr/share/fonts/truetype/sand-box/google/Outfit/

## Logo (OFFICIAL, provided by Kelly 2026-10-16)
- Official logo: a purple/lime splash oval with a white "PatchWork" wordmark.
  - Original: /workspace/patchwork/logo/patchwork-logo-official.jpg (white background)
  - Transparent cutout: /workspace/patchwork/logo/patchwork-logo.png (use this one on colored backgrounds)
- **Use the official logo on all PatchWork assets** (YouTube, TikTok, posts, site). It replaces the old split-circle "PW" mark. Don't recreate, recolor, stretch or redraw it, and don't invent another symbol.
- Keep clear space around the oval. For circular crops (avatars), scale it so the whole oval fits inside the circle.
- **Official banner background** (provided by Kelly 2026-10-16): /workspace/patchwork/logo/banner-background-official.jpg (1168×784; purple splash left, green splash right, white center). Use it for all PatchWork banners: scale to cover (LANCZOS), center-crop, keep the splashes at the sides, and place content in the white center. No extra decorative circles on banners.
- Legacy: /workspace/patchwork/logo-mark.svg (the plain split circle) is the old site favicon only. /__grok/icon-180.png is a generic app-builder icon, NOT PatchWork's; don't use it.

## Shapes / feel
Rounded-full pills and buttons, rounded cards (about 24 px radius) on paper, thin line borders, large lime circles as decoration.

## Tone & rules
- Big warm hello, friendly, neighborly, not salesy. Local: West Jordan & Salt Lake City, UT.
- Offer: simple, phone-friendly websites for local businesses (fixing broken links, "not secure" warnings, bad-on-phone sites, or no site at all); the client sees a preview first.
- PatchWork Assistant: "When a lead comes in, it answers, writes it down, and books a time. Even at 2 a.m."
- Line: "Phone-friendly sites, plus an assistant that books your leads even at 2 a.m."
- NO prices, client names, results, or testimonials. Always include https://patchworkhelp.com (never patchwork.grok.me, per Jared Dec 4, 2026).
- Keep visually distinct from Bonneville (Kubota orange) and DefenseStack (charcoal/red).
