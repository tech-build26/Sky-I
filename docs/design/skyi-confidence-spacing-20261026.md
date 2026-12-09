# Confidence spacing — 26 October 2026

Owner requests restored padding at the start and bottom of Confidence because it feels squashed. The shared `.page main>section[id=testimonials]` rule overrides the section module's padding and falls back to zero when `--section-top-space` / `--section-bottom-space` are absent. Define both existing variables on Confidence as `clamp(56px,6vw,96px)` and use them in its own padding declaration too. This resolves the cascade through the established spacing contract.

Live development browser: actual content insets agree with computed padding at all four widths. 320px and 390px have 56px top/bottom; 1440px has 86.4px each (86.390625 measured); 1920px has 96px each. No horizontal overflow. Composition, colours, imagery, controls and motion remain unchanged. Desktop screenshot: skyi-confidence-spacing-20261026.jpg. Whitespace passes. This small CSS correction uses focused live verification; no new test suite or repeat production build. Earlier N33 production build evidence remains historical, not a build of this spacing change. Owner visual acceptance remains open; no commit or deployment.

Next review: http://localhost:3006/home/#testimonials.
