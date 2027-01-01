# Website content and functional audit

Last reviewed: 1 January 2027 (initial review: 27 September 2026). This is an editorial and software review, not a sensory certification or a guarantee of zero defects.

## January 2027 updates
- **Catalog & origin styling:** Expanded to 8 coffees (including Uganda Natural Simba and Ethiopia Washed Sheba) with supplier-confirmed tasting notes, flavour photos, and a dedicated `[data-origin="UG"]` accent style in `style.css`.
- **Contact & conversion links:** Updated the footer Instagram handle from `@roastery.ksa` to a clickable `@nawa_roastery` link (`rel="noopener noreferrer"`), and added direct `wa.me/966599721275` WhatsApp links in the contact banner, order enquiry drawer, and coffee finder results (pre-filled with the customer's selection or preferences).
- **Branding & state cleanup:** Removed legacy `samra-*` `localStorage` keys in favor of `nawa-language` and `nawa-cart`, fixed mixed-case English section eyebrows, and removed the unused `assets/mark.svg` asset.
- **UX, RTL & layout fixes:** Preserved vertical scroll position when toggling between Arabic and English, cleared stale toast messages on language switch, added visual confirmation feedback when adding a coffee from the detail dialog, aligned coffee card action rows on a shared baseline, handled odd-count dialog metadata grids cleanly, tightened footer wordmark asterisk spacing, and added initial Arabic `alt` text to `hero-bloom.webp` and `flavour-shalshali.webp`.
- **CI & automated checks:** Added `.github/workflows/ci.yml` to run `node --check script.js` and `node tests/audit.cjs` on pushes and pull requests to `main`, and expanded `tests/audit.cjs` to enforce zero legacy `samra` references, `[data-origin="UG"]` coverage, zero orphaned assets, `noopener noreferrer` on external links, and strict allowlisting of only Nawa Roastery's own external URLs.

## September 2026 baseline corrections
- Replaced unattributed V60 taste presets with identified hot and iced reference recipes.
- Corrected iced coffee to distinguish hot brewing water from ice, including copied recipes.
- Separated calculated dose scaling from reference-dose timings, and added a reference-dose reset.
- Aligned upright AeroPress steps and timing with Fuglen's reference.
- Replaced unsupported cold-brew concentrate/dilution instructions with the fixed HARIO bottle recipe.
- Clarified espresso output versus input water, brewing capacity, and the scope of paper-filter lessons.

## Recipe sources
These are adapted summaries; the sources do not endorse Nawa roastery. Reference quantities are shown below.

| Method | Reference | Quantities |
| --- | --- | --- |
| Hot V60 | Baratza · V60 | 20 g coffee / 320 g water |
| Iced V60 | Vibrant Coffee Roasters · Iced V60 | 21 g coffee / 215 g hot water / 150 g ice |
| Espresso | La Marzocco · Espresso ratios | 18 g coffee / 36 g espresso output |
| Upright AeroPress | Fuglen · Upright AeroPress | 15 g coffee / 200 g water |
| Chemex | Baratza · Chemex | 50 g coffee / 800 g water |
| French press | Stumptown · French press | 56 g coffee / 850 g water |
| Cold-brew bottle | HARIO · Cold brew bottle | 55 g coffee / about 700 ml water; eight hours refrigerated |

## Automated verification
`node --check script.js` and `node tests/audit.cjs` verify bilingual recipes, dose scaling, copy text, all 8 coffee cards and origin filters (`ET`, `UG`, `CO`, `CR`), all 64 finder answer combinations, cart/WhatsApp enquiry formatting, unique HTML IDs, internal anchors, referenced assets with zero orphans, external link allowlisting (`wa.me/966599721275` and `instagram.com/nawa_roastery`), and brand consistency.
