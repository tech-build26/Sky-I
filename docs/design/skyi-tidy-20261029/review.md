# Site tidy-up — 29 October 2026

Owner accepts the inspection-film direction, requests **Play** alone on every new video overlay and removal of the overlay duration, followed by a bounded site tidy-up before returning to Sectors.

The shared player now renders only Play beside its icon. Remove the unused overlay `small` styles at desktop/phone sizes. Accessible contextual names, native seeking/time/fullscreen/audio controls and the existing playlist/captions remain; the request concerns the overlay itself. No original media or approved layout is replaced. No additional functional defect was observed in this pass, so unrelated compositions and Sectors remain unchanged.

## Checks

- Zero-warning lint, TypeScript, isolated Next.js 16.3.8 production build and whitespace checks pass. Nineteen deterministic flight and brief tests pass. Build-added redundant tsconfig paths are removed; existing wildcard includes remain.
- Seven routes: Home, company selection, About, three service pages and Contact. The server audit verifies 202 mapped local links/fragments, 70 distinct image/poster/script/style/font/video assets, unique IDs, six full-page primary headings, public sitemap entries and legacy service-query redirects. The company-selection introduction/heading remains absent under the explicit 20 October removal instruction.
- Invalid enquiry requests return 400 (empty JSON), 415 (content type) and 403 (foreign origin). These deliberately invalid requests do not send mail. The native empty form focuses required Name; no completed enquiry or email draft is submitted.
- Inspection smoke checks pass: original/public hashes, all posters, all three HTTP 206 seek ranges and native manual controls. Every new overlay reads Play and contains no duration child. On the 320px phone, the simplified button measures approximately 98×56px.
- Fresh production layout pass: 21 page/viewport records and 108 section boxes at 1200×900, 390×844 and 844×390, without horizontal document overflow. No failed image already marked complete was observed; this is not a claim that every lazy/offscreen image decoded in every pass.
- Native interactions: all three Home hero service links and Back; About FAQ; both window-washing study choices and the actual three-select worksheet-to-Contact handoff; inspection planning selection-to-Contact handoff; Contact office/map selection, FAQ, required focus, narrow help disclosure, Menu/Escape/focus restoration; both internal-film radio choices, all three film playback controls, switch/menu pausing. The earlier 320px enquiry-help collision does not recur: its help button opens successfully and the floating return is suppressed beside the form.

Evidence: `http-checks.json`, `browser-checks.json` and the updated Play-button review captures in this folder. The existing inspection-film HTTP smoke evidence is refreshed in its original folder. Prior static/script-free, deliberate-failure and source-reviewed reduced/hidden guards are retained; this pass does not claim fresh browser preference/JavaScript-disabled/hidden emulation. Physical devices, other engines, audio/caption review, actual SMTP, legal/entity, host/runtime and release remain separate gates.

## Next

Resume with Ishe’s Sectors review/direction. Window-washing video remains deferred until supplied. No new dependency, generation, source-media alteration, commit, deployment or external upload.
