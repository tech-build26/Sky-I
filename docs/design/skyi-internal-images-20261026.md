# Internal inspections — subtle section imagery

26 October 2026. Review: http://localhost:3006/services/internal-inspections/

Owner accepts the hero image treatment and requests relevant, subtle imagery in the aircraft, Spaces / A view within and Record / Ready for the next step sections. A few useful questions must remain unchanged.

## Composition

- Reuse the three already authorised, independent generic industrial illustrations. The original files and supplied Elios artwork remain untouched; no new generation or equipment imagery.
- Aircraft: duct interior behind the left exhibit, fading out before the right copy. Spaces: a restrained vessel-roof image behind the introduction; existing native scene-specific photographs/drawings remain. Record: a more visible boiler interior fading left-to-right, with a brighter matching boiler crop in the existing record plane.
- Phone backgrounds use a darker gradient behind copy and more visible detail around the image dock. Decorative layers ignore pointer input. Captions are separated from the existing diagram/record captions; the existing Spaces illustration note covers that backdrop. Extra phone aircraft bottom spacing reserves its caption.
- Reuse finite `inspection-backdrop` / `inspection-panorama` entrances in SkyIReveals. The unchanged outer image frame supplies the observer target. No motion runtime, loops, flight logic, enquiry, hero or FAQ changes.

## Validation

- Full zero-warning ESLint passes; focused ESLint passes after the caption refinement. TypeScript and final isolated Next.js 16.3.8 production build pass. Temporary generated configuration references are restored. Whitespace passes.
- Existing twelve deterministic flight tests pass. `skyi-internal-images-20261026-http.json` records 99 production HTTP/SSR links, three native applications, five FAQs, static aircraft, public canonical/share image/sitemap/robots and absent restricted client names. The final follow-up changes only optional decorative caption rendering/spacing.
- Final production browser: 320×740, 390×844, 768×1024, 960×720, 1440×900, 1920×1080 and 844×390 all have no horizontal document overflow. All new backdrops ignore pointer input; both added captions clear the foreground caption at every size; FAQ image count remains zero. Measurements: `skyi-internal-images-20261026-browser.json`.
- Desktop aircraft/Spaces/Record and phone Record composition visually inspected. Record images load, new backdrop entrance settles, and the existing aircraft remains visible in its phone side lane. Native keyboard selection of all three scenes gives exactly one open panel and the matching image. Menu pauses flight, Escape closes it and restores a non-inert main and settled flight. Native record CTA focus remains visible.

No-JavaScript/reduced-motion/hidden/offscreen behavior is source-reviewed through the existing owner and static HTML/CSS, not newly emulated in a live browser. Browser screenshots were inspected during the session; no durable screenshot files are claimed. Other engines, physical devices and field performance remain open. No dependency, commit, deployment or email.

Exact next task: Ishe reviews the aircraft, Spaces and Record imagery at the local service route. Owner visual acceptance and existing remaining-page/integrated/SMTP/legal/runtime/device/release gates remain open.
