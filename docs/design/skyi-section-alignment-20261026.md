# Landing content alignment — 26 October 2026

Owner requests a consistent left edge for contained landing sections, using Exterior Inspection as the preferred reference. Full-width Confidence composition is outside this correction.

Added one shared `--content-width` token: `min(calc(100% - 2 * var(--gutter)), 1440px)`. Inspection Perspective, Services, Sectors, Exterior Inspection, Before we fly, Contact and footer use it. Perspective previously capped at 1560px; Sectors at 1280px with additional horizontal padding. Removed only Sectors' horizontal container padding and phone width override; retained vertical spacing, internal editorial layout, imagery, controls and existing motion owners. No new animation or runtime dependency.

At a 1920px browser viewport before correction, Perspective content began at x=172.5, Services/Exterior at x=232.5, Sectors at x=356.5. All six section containers now begin at x=232.5 and are 1440px wide. Coordinates account for the browser's scrollbar.

## Validation

ESLint with zero warnings, isolated Next.js 16.3.8 production build including TypeScript, and whitespace checks pass. Build-generated tsconfig paths restored.

Live development measurements for Perspective, Services, Sectors, Exterior, Before we fly and Contact match across each row below, with zero horizontal page overflow and zero horizontal container padding:

| Browser viewport | Shared left edge | Shared content width |
| --- | ---: | ---: |
| 1920 × 1080 | 232.5 | 1440 |
| 1440 × 900 | 72 | 1281 |
| 1024 × 768 | 51.203125 | 906.59375 |
| 844 × 390 | 42.203125 | 744.59375 |
| 390 × 844 | 20 | 335 |
| 320 × 740 | 20 | 265 |

All six Sectors choices at 1440px and 320px retain one-open disclosure behavior and no page overflow. Desktop panel widths are 679px; phone panels 265px. Five desktop Services choices reserve 24px more height than their selected panel. Keyboard Enter selects Mining, retains focus on SUMMARY with a solid outline and exposes readable context. Desktop Perspective, Services/Sectors boundary and Sectors, plus narrow-phone Sectors, visually inspected in the local browser. Temporary viewport override reset.

Static sizing and existing reduced-motion/no-JavaScript paths remain in source; live reduced-motion/no-JavaScript emulation, hidden/menu interruption and production browser repetition were not performed for this CSS-only correction. No changed motion code. Physical-device and integrated owner acceptance remain open. No commit or deployment.

Next: owner reviews http://localhost:3006/home/#about through Services, Sectors and Exterior Inspection for the shared alignment, then completes About visual acceptance and directs remaining pages. Existing SMTP and release gates remain open.
