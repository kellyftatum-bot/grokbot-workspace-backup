# Site color change spec — patchworkhelp.com (for Blake to stage; do NOT publish without Kelly's grok.com go-live)
Live CSS tokens (same as staged site-seo-staged-2026-10-23/styles.css): paper #f6f1e8, paper-2 #efe7db, card #fffdf8, ink #1a1224, muted #62586c, line #e2d8cb, purple #6c2bd9, purple-deep #3a1574, purple-soft #efe6fb, lime #8ee04a, lime-deep #2f7a18, lime-soft #e9f8d8. Fonts Bricolage Grotesque + Outfit.

All existing tokens match Marley's palette — no hex swaps needed. Change = add dark tokens and apply them to the hero/Assistant section:

| Add token | Hex | Apply to |
|---|---|---|
| --color-navy | #161446 | "2:00 AM / New lead" phone card background |
| --color-alert | #f05460 | missed-call / "Broken link" accent (optional) |
| --color-muted-dark | #beb4e6 | small labels on dark |
| --font-serif | "Instrument Serif", italic | second line of h1 |
| hero bg | linear-gradient(135deg,#1e1a5c 0%,#481c96 45%,#08060e 100%) | top "PatchWork Assistant" hero |

Hero on dark: h1/body color paper #f6f1e8; primary CTA background lime #8ee04a, text ink #1a1224, rounded-full; secondary link paper underline. Rest of page stays paper/light.
Check: logo on gradient, focus rings visible on dark, no lime text on paper. Separate pending items (pricing lines, www cert, SEO files) unchanged by this.
