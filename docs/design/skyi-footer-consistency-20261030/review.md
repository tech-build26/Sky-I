# Footer consistency — 30 October 2026

Use `/home/` as the footer standard for all existing full pages. Every page already renders `SkyIFooter`; differences came from ancestor page heading rules. Contact's double-class heading selector overrode footer label typography; inspection heading margins enlarged the directory; washing heading rules changed its font/line spacing.

Scope those rules, including their responsive overrides, to `:where(main)`. The zero-specificity wrapper preserves content heading precedence while excluding the sibling footer. Scope the shared editorial heading defaults the same way. The standard footer markup/styles, content, responsive breakpoints, native links and existing reveal owner are retained; no fixed height or clipping is introduced.

## Validation

- Zero-warning ESLint and isolated Next.js 16.3.8 production build, including TypeScript, pass. Whitespace checks pass. Build-added redundant tsconfig includes are removed; existing wildcard paths remain.
- `footer-audit.json`: production HTML and compiled CSS for Home, About, Contact and the three service pages. Each footer has the same 72-element structure and ordered matching visual/layout declarations, retaining every media condition. The audit normalises interaction/vendor/pseudo-element selectors and excludes animation/transition/scroll properties; it does not calculate pixel dimensions or emulate browser interaction states. Common provider typography and layout tokens remain shared.
- Every footer retains 19 links. Services, Sectors and Before we fly use local fragments on Home and `/home/#…` elsewhere. Back to top remains the current page's `#opening`. The company-selection pre-landing retains its existing footer-free scene.
- A native desktop observation was available during diagnosis. Further automation stopped when the browser reported concurrent user input. No fresh settled desktop/mobile/landscape, keyboard, reduced-motion or JavaScript-disabled browser pass is claimed. Existing responsive footer rules and fallback/motion code are unchanged; integrated visual/device acceptance remains open.

No new asset, dependency, source-media change, commit or deployment. Next task remains owner-led Sectors review at `http://localhost:3006/home/#industries`.
