# Compact team — 30 October 2026

Owner rejects the section's height and requests a smaller, sleek treatment while preserving its connected layout.

Replace the 650px minimum diagram and 112px minimum rows with a 200px desktop hub and five 50px rows separated by 6px. Tighten the heading, section padding and closing action. Names and confirmed roles remain; individual descriptions, repeated hub explanation/arrow and repeated closing paragraph are removed. The architectural background, common spine, staggered row offsets, native Contact link and existing finite motion remain. The spine's endpoints and hub connector are recalculated for the new geometry.

Phones use a 66px hub signature and compact connected rows; below 400px, roles sit beneath names. No fixed section height, text clipping, portraits, new assets or runtime are introduced.

Validation: zero-warning full-project lint, TypeScript/isolated Next.js 16.3.8 production build and whitespace pass. `ssr-checks.json` verifies all five names/roles, one primary heading, no portraits/video, section placement and the existing Contact enquiry target. `browser-checks.json` records live development geometry:

| Viewport | Section height | Row height | Horizontal overflow |
| --- | ---: | ---: | --- |
| 1440×900 | 525px | 50px | None |
| 1200×900 | 525px | 50px | None |
| 844×390 | 575px | 54.5px | None |
| 430×932 | 691px | 62.5px | None |
| 320×844 | 720px | 63.5px | None |

Phone/landscape names and roles do not overlap; the enquiry action remains 44px high. Desktop visual evidence: `desktop.png`. Readable server markup, CSS responsive behavior and unchanged reduced-motion/focus/offscreen/Menu/hidden lifecycle are source-reviewed; no fresh live reduced/no-JS/hidden/Menu test, other-engine/device or performance claim. Existing tests are not rerun for this bounded presentation/copy condensation.

Owner visual acceptance remains open. Next: review `http://localhost:3006/about/#about-team`. No commit, deployment or mail.
