# Nawa roastery

Arabic/English static company website. GitHub Pages serves the repository root without a build step.

## Features
- Eight coffees across Ethiopia, Uganda, Colombia, and Costa Rica with country origin filters, tasting-note artwork, and current-lot enquiries.
- Three-question preference finder that formats and sends customer preferences via WhatsApp or clipboard for staff advice.
- Reference-backed hot and iced V60, espresso, upright AeroPress, Chemex, French press, and HARIO bottle cold brew recipes.
- Reference-dose reset, proportional dose calculator, step-by-step guided brewing mode, copyable recipes, and elapsed timer.
- Selection drawer with quantities, grind options, clipboard copy, and direct WhatsApp (`wa.me`) pre-filled enquiry links; no automatic sending or fabricated prices.
- Arabic RTL and English LTR toggle (preserving scroll position), responsive layout, and native `<dialog>` modals.

## Contact channels
- WhatsApp: `+966 59 972 1275` (`https://wa.me/966599721275`)
- Instagram: `@nawa_roastery` (`https://www.instagram.com/nawa_roastery/`)

## Content accuracy
See [AUDIT.md](AUDIT.md) for sources, corrections, and verification limits. Scaled quantities are calculations, not physically tested recipes. Reference recipes need adjustment for beans, equipment, and taste.

Confirm current lots, availability, roast information, pack sizes, and prices via WhatsApp before ordering. The hero is an AI-created illustrative still life, and flavour photos illustrate tasting notes. Google Fonts have system fallbacks.

## Checks and preview
- Automated CI: `.github/workflows/ci.yml` runs `node --check script.js` and `node tests/audit.cjs` on pushes and pull requests to `main`.
- Local checks: run `node --check script.js` and `node tests/audit.cjs` from the repository root.
- Local preview: run `python3 -m http.server 8000` and open `http://localhost:8000`. `tests/viewport.html` provides selectable iframe widths for responsive visual checks.
