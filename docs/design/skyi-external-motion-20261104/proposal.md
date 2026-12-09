# External inspections — flight proposal, 4 November 2026

Status: historical research/concept. The owner approved implementation, then explicitly superseded the layered approach with real 3D geometry and broader left/right travel. The latest correction requires the supplied hero drone's raised rounded canopy, a larger model and stronger whole-aircraft pointer response. Current implementation and validation: [review.md](review.md). Route scope: `/services/external-inspections/` only. Internal and other pages remain outside this work.

## Requested behaviour

Ishe requests visibly turning propellers on the supplied outdoor aircraft, continuous airborne movement, pointer-responsive camera movement in all directions, and native-scroll travel. External must feel different from Internal: no section-to-section docks, predetermined arrival points or repeated transfer animation. He asks for web research and a professional, clean, high-end concept before the next iteration.

## Reference and evidence

The working reference is [drone.riotters.com](https://drone.riotters.com/) (two t characters), titled Aevion. The originally spoken `drone.rioters.com` was not accessible. The reference discloses Three.js/WebGL and describes itself as a technology demo; its equipment, payload and performance copy are not Sky I facts.

Live browser observations on 4 November:

- At the phone opening, a front-facing white quadcopter floats above the lower introduction. At the native desktop opening, blurred propeller sweeps and the separate underslung camera are visible.
- After native downward scrolling at 1440 × 900, the aircraft changes from a front-facing opening to a larger, oblique right-side composition beside the introduction, then continues through Gear with changes in framing, position and attitude. These are observations of its own choreographed composition, not evidence that its path is random.
- Moving the browser pointer through left and right empty-page clicks changed the visible camera orientation independently of the body. The left sample exposed the camera side; the subsequent right sample brought the lens forward again. Clicks supplied pointer positions, not proof of click-triggered behaviour. Exact pointer mapping, damping constants, continuous trajectories and pitch limits are not established by these samples.
- Initial loads and a viewport change briefly showed the text/background before the aircraft appeared. This is a reason for Sky I to retain its immediately available static original, not a measured performance comparison.

Technical research: [Three.js MathUtils.damp](https://threejs.org/docs/pages/MathUtils.html) documents delta-time-based smoothing; [rendering on demand](https://threejs.org/manual/pages/rendering-on-demand.html) explains unnecessary continuous rendering. These support the implementation approach below; they do not require adding Three.js for a layered version. No reference code, model, textures, design or commercial claims are copied.

## Recommended visual direction

One aircraft remains airborne alongside the reading experience. Its travel feels irregular but controlled: broad, slow wandering rather than bouncing or darting. The camera has a quicker, quieter response than the body, making it appear stabilised. Shared charcoal, blue, existing typography and the supplied aircraft remain.

| Element | Proposed behaviour | Starting tuning, subject to prototype review |
| --- | --- | --- |
| Propellers | Four independently pivoted rotors with subdued translucent sweep; no visible stationary blade duplicate beneath a moving layer | Consistent apparent speed, phase variation, correct perspective plane; no invented real RPM claim |
| Body | Smooth low-frequency drift with modest lift, bank and scale depth | Idle translation about ±16px horizontal / ±10px vertical; roll within ±2° at rest |
| Gimbal | Camera/yoke follows left, right, up, down and diagonal pointer directions; body stays comparatively steady | Layered yaw impression about ±10°, pitch about ±7°; 180–280ms perceptual settling target, not a manufacturer travel specification |
| Scroll | Scroll velocity gently pushes the aircraft, induces a small bank and changes depth; it settles into continued drift after scrolling stops | Scroll bank capped around ±4°; no jumping at a section boundary |
| Wider travel | Smooth seeded noise produces a slowly changing target inside a safe flight region; damping preserves momentum | Broad changes over roughly 8–16s, no independently selected random position each frame |

These values describe presentation, not real aircraft limits. Rotor direction and geometry must be checked against the supplied asset before choosing a physical-looking pairing.

## Placement and reading clearance

Desktop: begin in the existing hero's right-hand exhibit, large enough for the propellers and gimbal to read. As the hero naturally leaves, progressively reduce the aircraft into a reserved outer flight margin. It remains present through the page, wandering within that margin with small vertical and depth changes. It does not fly into named section targets or grow at each chapter. The margin keeps it away from the fixed social rail and navigation.

This requires page-local layout clearance, not an aircraft floating across current full-width copy. At widths that cannot accommodate that margin, use the compact treatment below. Protect headings, paragraphs, disclosure summaries, video playback controls, keyboard focus, contact links and the footer. Continuous geometric clearance constraints are allowed; they are not visible destinations or choreography waypoints. If there is no clear region, reduce size/visibility smoothly instead of covering content.

Phone/tablet: retain the large in-flow hero aircraft, then transition continuously into a small edge position only where a reserved clear area exists. Keep the reading column intact at 320px; do not squeeze paragraphs to create an unusable permanent side rail. At narrow or short viewports, keep movement within the hero rather than forcing a page-wide overlay across content. Touch scroll stays native. Without a hover pointer, the camera rests or makes a restrained slow independent look; it must not follow a finger during scrolling or intercept gestures.

The aircraft recedes before the footer. No trails, targets, scan beams, new telemetry or additional page labels accompany the movement.

## Asset feasibility

The current root and served `external-drone.png` are identical 1254 × 1254 flat transparent PNGs. SHA-256: `67fb881174532d36c3d78d988c6abee96242341f61ff964dd216dabf573d305e`.

`SkyIExternalInspections.tsx` renders this one image; its CSS crops transparent space and applies a static tilt. `SkyIReveals.tsx` supplies a finite aircraft arrival. No matching GLB, GLTF, FBX or Blender file was found in the workspace asset inventory. The source also has pale fringe/stray pixels that become noticeable over charcoal.

Recommended first production approach: a carefully separated source-based layered rig. Required parts are body/legs with stationary motor housings, four blades/rotors, camera yoke, and lens/camera body. The gimbal can then give a restrained 2.5D directional impression. This preserves the supplied aircraft and avoids an unnecessary new 3D dependency. It cannot show genuine unseen sides or reproduce the reference's full oblique views.

There is an important feasibility gate: front blades overlap the body, and the existing camera hides parts of the mount. Removing those pixels does not recover what was behind them. Do not fill those gaps with invented equipment or leave holes/duplicate stationary blades. If a clean split cannot be made from owner-supplied artwork, request suitable layered source or a matching authorised rigged model. Full reference-level 3D yaw/pitch needs that model; tilting the whole PNG is not a substitute.

Mechanical asset preparation is assigned to Gemini, following the project's [existing setup/asset handoff](../../handoffs/gemini-setup.md) and the [specific assignment](../../handoffs/gemini-external-drone-rig.md). No callable Gemini agent is available in this session; the assignment is prepared, not executed or claimed complete. Originals must remain unchanged. No generated/substituted aircraft and no copied reference model.

## Implementation contract

Keep the page server-rendered and its original image as the stable fallback. A focused external flight adapter should be created and destroyed by `SkyIReveals`, alongside the existing internal adapter, using the same menu/hidden/reduced-motion lifecycle. Do not share Internal's dock interpolation or put per-frame position into React state.

Use a nested transform hierarchy: world travel → body attitude → fixed motor anchors/rotor planes, plus a separately pivoted yaw yoke → pitch camera. Body motion must not detach the rotors or camera. All spin, flight and camera animation must obey one coordinated clock and suspension state. Time-based damping must behave consistently across different refresh rates; cap resumed frame deltas so returning to the tab cannot leap forward.

Use seeded smooth noise for the drift field and filtered native-scroll velocity for inertia. Scroll distance may gradually change overall scale and entry/exit envelopes, but must never select named waypoints. Measure static layout bounds on resize/content changes, not every frame. Native disclosure changes and video playback can change clearance and should schedule a fresh measurement. Animation elements use `pointer-events:none` and must never receive focus.

Continuous movement is explicitly requested for External. The project motion skill's default requires an accessible pause control; the Internal no-button override is scoped to Internal. For this page, propose one compact `Pause drone motion` / `Resume drone motion` control, not separate rotor/flight toggles. It stops body, blades and gimbal together. Preference changes, hidden document, menu opening, out-of-scope/offscreen and unmount also suspend the clock. Focused controls remain stationary and immediate. Reduced motion and no JavaScript show the original still aircraft with readable content and no functional dependence on animation. Any asset/runtime failure returns to that original.

## Acceptance for implementation

1. Hero close-up proves four rotating propellers without stationary doubles, transparent holes, detached hubs or pale rectangular/fringe artifacts.
2. Pointer checks at all eight directions prove camera-only response, correct sign, stable pivot, restrained bounds and smooth neutral return. Body attitude remains separate.
3. Full native scroll in both directions, fast wheel input and stopping show inertia and continuous drift with no section jumps, docks, resets or scrolling interception.
4. Desktop/phone together, including 320px, short landscape and 200% zoom, prove clear copy, controls, social rail, film and footer. Phone gestures work normally.
5. Pause/resume, menu, hidden return, offscreen return, live reduced motion, no JavaScript and failed images leave stable usable content without orphan loops or jumps. Route navigation does not leave a flight layer on other pages.
6. Appropriate deterministic damping/noise/clearance/lifecycle checks, lint, typecheck, isolated production build and representative browser/performance observations pass. Record actual evidence and limits; design values above are not verification results.

Next: review this concept; Gemini assesses source separation without inventing hidden geometry; then implement a single external-page prototype and tune it visually. Existing Contact/Sectors and publication gates remain open.
