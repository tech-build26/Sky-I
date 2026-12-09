# Window-washing building study — 29 October 2026

Review: http://localhost:3006/services/window-washing/#washing-building-study

S04-B10 addresses the owner's rejection of the plain Glass/Ground/Plan rows as simple and generic. A native three-view architectural study now pairs large editorial disclosure titles and specific planning copy with coordinated glazing, ground-area and coverage drawings. Desktop has a shared left drawing area; phones place the selected drawing and explanation inside its disclosure. The final line links to the existing building worksheet. This supersedes B9's open rows only; the cinematic image, its markup/caption/crop and all other page sections remain.

The native vectors depict a conceptual building, never a survey, flight route, measured working area or cleaning result. Existing researched/owner-confirmed scope in `docs/research/findings.md` governs the wording: method, equipment, access/water arrangements and timing are agreed per building. No performance, legal, client, model or treatment claim is added. No new media or dependency. Retained image SHA256: `1FDD4C323691F284B75C3AD9C3EC0083F18AC1146A8E7FD289113A9CBA8E250C`.

## Motion and fallbacks

SkyIReveals remains the sole entrance owner. Existing left/right/rise roles coordinate with two new finite depth/normalised-trace roles; 1350ms with 0–250ms delay. Native details reuse the existing selection reset/replay and closed-choice guards. Drawing frames provide stable observation targets. Focus settles the focused content immediately; no mandatory animation gates a control. Menu interruption leaves sampled opacity/transforms identical and Escape returns focus to Menu.

No-JavaScript is checked through complete production HTML/native `details`/`summary`/anchor semantics and CSS without initial hidden states; reduced preference through the existing matchMedia/provider cleanup and static CSS; hidden/offscreen interruption through the existing visibility/IntersectionObserver pause/resume paths. Live browser emulation for no-JS, reduced preference, hidden documents or failed media is unavailable in this tool surface and is not claimed. Existing tests exercise the unchanged flight lifecycle, not this new drawing's live media-preference behaviour. No continuous motion, scroll trap or new client component.

## Validation

- Zero-warning ESLint, TypeScript and isolated Next.js 16.3.8 production build pass. Temporary generated tsconfig include additions are removed.
- All sixteen existing flight/worksheet tests pass, including every native worksheet combination. No redundant static-copy tests added.
- `production-http.json`: route HTTP 200, three server-rendered native views/one default open, complete copy without scripts, retained illustration/caption, public canonical/output and fourteen resolved local links/anchors. Production server is temporary port 3018; local review remains port 3006.
- `production-responsive.json`: all three views at 320×740, 390×844, 667×375, 768×1024, 1024×768, 1440×1000 and 1920×1080. Exclusive opening, no page overflow, content bounds, large summary targets, correct desktop/inline-phone drawing placement and caption layout clearance pass. Measurements ignore temporary entrance transforms for caption layout.
- Actual native Tab reaches the next summary with visible focus; Enter and Space select Ground/Plan. The new worksheet link reaches `#washing-brief` with the target below the fixed header. Menu/Escape/focus checks are recorded in `browser-interactions.json` and `menu-interruption.json`.
- Desktop/phone visual captures retained here. The shared browser log includes two transient development missing-CSS errors while the component and its stylesheet were written in successive operations; the stylesheet was then created and development/production rendering and builds pass. No production-origin console errors observed. Other engines, physical devices, actual zoom and field performance are not claimed.

Exact next task: Ishe reviews this study on desktop/phone and directs refinements. Owner visual/integrated acceptance and existing SMTP/legal/entity/runtime/device/release gates remain open. No commit, deployment or mail.
