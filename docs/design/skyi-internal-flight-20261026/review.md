# Internal inspections — continuous flight and stronger presentation

26 October 2026. Review: http://localhost:3006/services/internal-inspections/

Owner requests continuous scroll travel on mobile and desktop, then an industrial hero image weighted to the left and fading before the Elios, plus more noticeable varied text/image entrances. Earlier continuous hover, opposing rotating globes, repeatable globe presence and no hover pause button remain.

## Changes

S04-B5: remove compact nearest-dock selection, disappearance between docks and pose resets at dock switches/remeasurement. One viewport flight layer contains the tracked aircraft; all four local aircraft remain static fallbacks. Every viewport uses native-scroll interpolation. Desktop changes position, scale and bank; mobile shrinks into a reserved right-side path with visible vertical progression, then expands into each actual image dock. Short desktop windows retain desktop travel. Mobile copy has matching clearance, and foreground text/controls remain above the decorative layer. Flight RAF settles; existing CSS hover/globes continue only while active. The mobile menu explicitly hides the tracked aircraft, pauses activity, then resumes the same scroll position.

S04-B6: reuse the already authorised tank illustration behind the hero's left copy, fade it horizontally before the aircraft and vertically before the mobile aircraft, retain charcoal boundaries and label it illustrative. No original image is edited. Inspection-specific roles provide opposing 64–120px slides, title rise/roll/scale with a small settle, rising actions, image wipes, rolled record planes and staggered vector drawings. These roles do not change the home/About choreography. Closed inspection panels are not registered for image entrances; each selected panel replays through the existing reveal owner. An unanimated image frame triggers its own visible entrance, replacing the broad section trigger that could finish an image's animation offscreen.

## Evidence

- Zero-warning ESLint, TypeScript and isolated Next.js 16.3.8 production build pass. Generated config/type references are restored. Twelve deterministic flight tests pass, including continuous mobile text-gap travel, visible progressive desktop/short-window movement, reverse scroll and remeasurement without a pose reset, plus existing pointer/focus/proximity/suspension/cleanup paths.
- `http-verification.json`: 99 same-origin links across root, Home, About and the service resolve; three native applications, five FAQs, static aircraft, public metadata/share image/sitemap/robots remain. No mail.
- `browser-verification.json`: native scrolling, not section-link jumps. Eight viewport sizes are covered across 320×740, 390×844, 768×1024, 960×720, 1200×500, 1200×900, 1920×1080 and 844×390. All sampled first-leg transitions remain visible with no page overflow. Complete phone and desktop journeys each sample all three legs and reverse through all four actual docks; all 24 full-journey samples remain visible and fit the document width.
- Live menu interruption during phone transit pauses flight/hover, makes main inert, hides the aircraft and restores visibility/travel at the same scroll on Escape. Scrolling past the journey hides the aircraft and pauses hover; scrolling back restores the final dock.
- Development review confirms the left-weighted hero photo, right fade, readable copy and a clear aircraft. Closed image panels have no running/finished image entrance. Native boiler selection shows an entering wipe with a nonzero clip and transform; selecting Tanks then Boilers starts a fresh entering wipe again. Final production spot checks and hero captures are retained alongside earlier flight captures.
- Original root/served Elios hashes match: `73DD954EB18461D33E4E8412F61E87237E95B822DEC57691F12352EEBDC15EAD`. No dependency, new generated asset, commit, deployment or real email.

The broad flight matrix predates only the subsequent hero/image-entrance presentation changes; final production spot checks cover those changes. Hidden/reduced-motion/no-JS/network emulation, other engines, physical touch hardware, actual zoom and field performance are not claimed. Static/reduced fallbacks and lifecycle cleanup are source-reviewed; hidden simulation tests are not live browser visibility tests. Owner visual acceptance and existing integrated/SMTP/legal/runtime/device/release gates remain open.

Exact next task: Ishe reviews continuous flight, the left-fading hero photograph and stronger text/image entrances at the local service route.
