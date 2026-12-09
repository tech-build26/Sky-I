## S04-B31 — Standalone Sectors, 6 November 2026

Native scrolling and hash links support the chapter index. SkyIReveals animates the elevation, illustration crops and text in finite staggered groups. Action links use opacity entrances and settle immediately on focus. The shared owner handles interruption and reduced motion. [Sectors review](design/skyi-sectors-page-20261106.md).

## S04-B30f — Inward Phantom gaze and size, 5 November 2026

Existing flight clock blends measured reading targets across sections. Opening faces left from the right; active asset/planning copy and questions guide eased body and gimbal yaw during travel. Fine-pointer input can reverse the turn, then eases back after inactivity; clear on leave/focus and shared suspension. The 1.0 display scale replaces 0.9 with corresponding static fallback size. No change to geometry, animation source, path or motion owner. Evidence/limits: docs/design/skyi-external-gaze-20261105/review.md.

## S04-B30e — Supplied Phantom, 5 November 2026

Owner-supplied factory/materials and exact original hover/rotor/blur/LED/stabilized-gimbal behavior replace the reconstructed aircraft. Behavioral parity runs the actual supplied component callback against the native-clock adapter. Existing SkyIReveals lifecycle/flight clock exclusively drives it; no R3F/render loop or dependency addition. Host placement uses 0.9 scale and a three-quarter view; existing scroll/pointer travel remains. Supplied static perspective replaces the rejected fallback. Await badge/first successful draw, dispose stale async results and preserve static access on failure/reduced/no-JS. Source hashes, test/browser evidence and limits: docs/design/skyi-external-phantom-20261105/review.md and JSON/PNGs. Previous model descriptions below are historical.

## S04-B30c — External desktop scene integration, 4 November 2026

Owner accepts mobile and requests removal of empty reserved desktop columns only in Assets/Planning. From 1024px, the existing flight field measures the active image surface and blends its position with neighboring travel. Closed panels contribute no surface; the aircraft does not shrink into a gutter. Vertical clearance accounts for aircraft size. Existing finite content entrances, native choices, single clock, pointer/gimbal and interruption/fallback/disposal paths remain. No new animation owner, loop or asset. Phone flight remains identical in the regression comparison; desktop content now fills the scene. Evidence/limits: docs/design/skyi-external-layout-20261104/review.md.

## S04-B30b — External 3D flight, 4 November 2026

Owner explicitly authorises a continuous external-only 3D aircraft and page-flow redesign, superseding the layered prototype. Latest correction: raised source-based canopy/front sensors, larger scale, stronger whole-aircraft mouse response. Native mesh model has four independent propellers, yaw/pitch gimbal bearings/camera and steady emissive flight lenses. Three.js renderer uses PBR materials, studio environment, directional lighting and self-shadows. Pointer controls body yaw/pitch/bank, proximity lift and independently damped camera aiming. No sprite tilt is described as 3D.

Existing SkyIReveals owns lifecycle and the single flight clock; Three has no separate render loop. Continuous bounded field combines time/scroll with measured free space, alternating reading columns and social/nav clearance; no authored dock/arrival coordinates or wheel interception. Phone reserves an upper strip; short landscape exits after hero. Native Pause/Resume, shared reduced/pause/menu/hidden guards, offscreen cancellation, lazy renderer load, first-draw/context-loss fallback and GPU resource cleanup apply. Original PNG remains the immediate static/no-JS fallback. Three/types pinned 0.187.0; Next.js remains 16.3.8. Current evidence, final correction and source/simulation limits: docs/design/skyi-external-motion-20261104/review.md.

## S03-N38 — Concise Sectors, 2 November 2026

Existing SkyIReveals retains finite scene/aircraft/text/drawing entrances and native disclosure replay. New sector-fade pose uses opacity only for stationary service links, with immediate focus settling; the context text moves separately. Remove duplicate image inset and dense decorative grid/traces. Six native choices, inline phone panels, existing fit/mobile-clearance owners and reduced/no-JS access remain. Native Menu/offscreen pause/resume and settled visible states are verified; hidden/live-preference guards remain source-reviewed. No new loop, timer, owner, dependency or asset. Evidence/limits: docs/design/skyi-sectors-simple-20261102/review.md.

## S04-B24 — Standalone Safety, 30 October 2026

Existing SkyIReveals owns the finite heading/aperture/record/circle/action choreography; no idle effect, independent timer, scroll pinning or dependency. Native radio/CSS controls keep the five conceptual safety diagrams and explanations together on desktop/phone without JavaScript. Focus immediately settles entering content. Root hidden/offscreen/menu/reduced/cleanup paths remain; new header has no overlay. Evidence, source-only lifecycle limits and responsive/native-interaction observations: docs/design/skyi-safety-20261030/review.md.

# Sky I effect ledger

## S03-N27 — Closing transitions, 14 October

Exterior video shades to charcoal over its last 90px; Confidence adds modest top/bottom breathing room and blends towards blue Contact, which adds top spacing and shades into the footer. Static gradients do not depend on script. Existing reveal owner runs two Contact and six footer groups at 950ms with 12/24px lateral travel, 16/20px rise and 0–220ms delays. Child entrances are consolidated; the background photograph stays outside the animated copy. Focus cancels a group's animation immediately and pre-focused groups skip registration. Existing menu/hidden/offscreen/reduced lifecycle remains. No pin/loop/new runtime. S03-N26's pale closing strip and unused rule role are removed; earlier baseline descriptions below are historical. Evidence and source-only fallback limits: docs/design/skyi-closing-transitions-20261014/review.md.

## S03-N25 — Confidence imagery and complete choreography, 14 October

Three fresh built-in-generated sources replace screenshot/mask rendering. Static vector contour/compass/inspection marks, labels, wireframe tank and baseline accompany independently skewed evidence planes. Existing SkyIReveals now supports scoped confidence-* entry poses: right scene/1.5° roll (1400ms), left photo/-6° roll (1250ms), centre rise/scale, appearance, plane rise/depth stagger (80/200/320ms) and left-origin rule. Text uses left/centre/right stages; no idle loop/new runtime. New roles retain CSS base transform/opacity, so static skew and subdued marks settle without jumps. Existing hidden/offscreen/menu pause, focus completion and live reduced cleanup remain; no-JS is fully visible. 20 desktop/18 phone visible targets settle with no animations; both local environments pass motion/lifecycle/DPR2 and nine-layout checks. Owner default motion expectation recorded in AGENTS.md. Evidence: docs/design/skyi-confidence-rebuild-20261014/review.md. N24 rendering below is rejected/superseded.

## S03-N24 — Supplied Confidence composition, 14 October

Original owner artwork supplies static compass, contours, diagram marks, photo layers and baseline. No simulated live measurements or image motion. Existing SkyIReveals owns one intro and three answer entrances; supersedes N23's photo/reveal grouping. Native enquiry has a 48px blue/dark circle: hover/focus changes fill and briefly rotates its arrow housing -35 degrees/advances the arrow 3px. CSS-only, no loop/timer/listener/dependency; reduced motion removes transitions/transforms. Base text/actions remain available without JS/images. Nine development/production widths and focused keyboard/normal/reduced/no-JS/failure/zoom evidence: docs/design/skyi-confidence-exact-20261014/review.md.

## S03-N21 — Supplied inspection videos, 13 October

SkyIInspectionVideo owns both supplied clips' lazy source attachment, muted inline loops, IntersectionObserver visibility and menu/reduced/hidden pause. About starts only at actual video entry; Impact keeps its 300px preparation margin. Disposed callbacks cannot restart playback. Fresh reduced/save-data/no-JS paths do not fetch video; errors return to the supplied-footage poster. The owner's no-manual-pause override remains. About's former three illustrative-tile parallax/hover owner is retired with its listeners/CSS; one complete 16:9 video takes their place. Existing finite text/partner reveals and hero parallax remain. No video transform, filter, added scroll distance or dependency. Owner's compressed exterior file replaces the 59 MB served source with 11.8 MB. Evidence: docs/design/skyi-perspective-video-20261013/review.md.

## S03-N19 — Services closing, 13 October

Two planning questions and window washing remain native details/summary controls in one compact group. Blue plus icons switch instantly to a static rotated cross when open; no new transition, timer, listener or motion system. Existing inline enquiry arrow feedback, service background/reveal owners and reduced/no-JS access remain. Evidence: docs/design/skyi-services-closing-20261013/review.md.

## S03-N17 — Conversion and spacing, 13 October

S03-N18 owner clarification removes the added hero enquiry button and its entrance target. Original hero service/navigation actions and lower enquiries remain; no motion controller changes.

Rendered sample quote transform loops/Read all control are retired; SkyIConfidence is static with existing once-only section reveals and decorative arcs. Hero enquiry uses the existing entrance/parallax owner, with no new idle loop. Services/Sectors share SkyIDisclosureFit: ResizeObserver/toggle schedules a cancellable one-frame measurement to reserve the greater selected-panel/summary-stack height plus 24px on desktop; mobile uses natural flow and no-JS reserves remain. It does not poll or observe scroll. Native process/FAQ details add no motion controller. Compact mobile About rows, labels and spacing preserve original art and finite entries. Contact's availability probe/submission is bounded network state, not telemetry or a repeating collector. Existing static/reduced/no-JS paths remain. Evidence: docs/design/skyi-conversion-implementation-20261013/review.md. Earlier quote descriptions below are historical.

## S03-N15 — Field photograph sketch frames, 13 October

Three static, decorative SVG contours share SkyISketchFrame. Service photographs gain fixed -1.6°/+1.8° angles and bounded spacing/stagger; Safety uses a fixed -.8° angle. No drawing loop, new hover effect, listener or controller. Existing once-only figure entrances, offscreen/hidden/menu suspension and static/no-JS/reduced paths remain. SVG strokes do not scale, are unfocusable/aria-hidden and ignore pointer input. Original photographs and lazy loading remain; measured frame/caption bounds across seven development/production layouts: docs/design/skyi-photo-frames-20261013/review.md.

## S03-N14 — Supplied field photography, 13 October

The two-photo Boilers & ducting figure and single Before we fly photo use the existing SkyIReveals image entrance, once per element. No new controller, timer, hover effect, scroll listener or dependency. Static/reduced/no-JS paths retain all three photos; hidden/menu/offscreen suspension stays with the existing owner. Native-ratio/reserved image geometry and lazy next/image loading preserve the hero's priority. Existing service selection backgrounds/other drawings and live brief behaviour remain. Seven development/production layouts and focused entry/fallback verification: docs/design/skyi-field-photography-20261013/review.md.

## S03-N13 — Lower landing finish, 13 October

Sectors uses native named details as the sole selection state. Existing SkyIReveals owns finite panel entrances; 300–400ms colour/arrow transitions accompany selection. A small toggle listener performs one cancellable animation-frame geometry check on mobile and restores selected-summary header clearance if earlier content collapses above it. Six static content contexts reuse unchanged supplied sky-bg.jpg with static desaturation/gradients. No image loop, timer or replacement artwork.

Before we fly uses native radio groups and three bounded React selections, an accessible live statement and contextual notes. No animation-frame state/telemetry or idle loop. Its action emits a typed in-page event to the existing uncontrolled message field; existing text/length limits and duplicate prevention remain. No storage or network submission. Existing once-only reveals handle section entrances, with reduced/menu/hidden cleanup. Static fallback presents planning questions/direct contact without an inactive chooser/form.

Client confidence retires moving FloatingPathsBackground from rendering. New broad arcs and decorative quotation mark are stationary. Existing 34–96s quote transform loops retain offscreen/hidden/menu/reduced suspension and Read all; each column now accepts keyboard focus to pause as well as hover. Duplicate quote batches remain aria-hidden and disappear in static view. Blue translucent surfaces/rules use no filter animation.

Contact/footer/nav use bounded colour/underline/arrow transitions with reduced-motion cancellation. Safety now targets the planning section; pending Projects gets the same hover treatment with no fabricated route. At footer/end-of-page, floating return yields to the real footer return. No dependency, new controller loop or altered hero/About/Services/Impact motion. Evidence: docs/design/skyi-landing-finish-20261013/review.md.

## S03-N12 — Service background finish, 13 October

Five optimised existing images sit in decorative layers; native :has([id=...][open]) selects the same asset without JavaScript. Five different 950ms clip-path/transform reveals (central band, circular iris, upward reveal, stepped polygon bands, vertical aperture), with 380ms opacity. Rapid changes directly retarget CSS transitions; no timer/state queue or loop. Static image masks and desaturation/grayscale are not animated. A three-layer charcoal/mineral-blue scrim protects the typography and preserves the About boundary. Low-priority eager image requests prepare all choices; no priority/preload promotion over the hero.

One IntersectionObserver plus document visibility and existing motion/menu context sets data-scene-static; hidden/offscreen/menu/reduced changes settle transitions. Menu closure does not replay. Existing SkyIReveals remains the sole foreground entrance owner on separate elements. Backgrounds never carry scans, metrics or actual project/crew/credential claims. No image files are edited or generated. Section spacing/selection rows/schematic height are tightened (matched 1440px captures: 1383 to 1124px), with 530px desktop reserve near 1024px and inline mobile panels. Evidence: docs/design/skyi-services-finish-20261013/review.md.

## S03-N11 — Asset-led service preview, 13 October

Five native name-grouped details replace the service image shutters, automatic 6500ms rotation, preload and transition timers. Selection is visitor-controlled; no idle motion or additional controller. Existing SkyIReveals owns once-only diagram/copy/control entrances (1500ms image; existing text timing), with focus exposure and hidden/offscreen/menu/reduced cleanup. Arrow hover uses 3px transform over 350ms and is disabled for reduced motion. Native static disclosures expose complete scoped copy without JavaScript. Desktop reserves 590px beside the asset list; tablet/mobile use natural inline document flow. Diagrams are static SVG asset illustrations, with no measurements, scan data, equipment substitute or performance claim. Blue is the shared #01b0fc; background starts at About’s #111b20. Back-to-top border/hover follows blue. Earlier service-shutter/autoplay entries are historical. Evidence: docs/design/skyi-services-20261013/review.md.

## S03-N10 / H16 — Reference About and shared blue accents, 13 October

One reserved About composition replaces the earlier ivory/sketch/single-photo/disclosure design. The background is a static mineral-blue gradient; the hero photograph's existing shade ends at #181e20, which exactly matches About's first colour. About ends at Services' existing #111b20. No added background image, animated texture, scroll cover, subject glow or gate. Solution / need / closer / your share #01b0fc.

Existing SkyIReveals owns opposing masked title/paragraph entries, three photographic aperture entries (1500ms, 100/230/360ms explicit delay), native About action and the visible partner panel's copy/image/link. There is no second entrance controller. Native scroll writes one CSS variable for at most 10px photographic depth either side of rest; original pointer-depth/paragraph-read state and expanding-story animation are retired. Fine-pointer hover increases image scale 1.055 -> 1.095 over 700ms; the circular arrow fills blue and moves 3px on hover/focus. Reduced motion cancels transforms/transitions; menu/hidden/offscreen lifecycle follows the existing shared controller and native-depth cleanup.

The bottom panel stays visible; More about Sky I uses a native fragment/focus target with 120px clearance. The partner image is independently framed so the helmet stays inside the desktop panel and the image gets a lower area on mobile. Internal gallery-bound/gap tests cover aspect-ratio stretching rather than relying only on document overflow. No loop, new library, manual pause UI or modified original artwork. Evidence: docs/design/skyi-about-revamp-20261013/verification.json and PNGs.

## S03-H15 — Finite opening message, 13 October

The existing SkyIHeroMotion WAAPI owner adds one intro panel swap after the skyline handoff permits entry. Initial tracked-Jost text uses the existing directional hero arrivals, holds until 3200ms from start, then exits upward 36px/opacity to zero for 650ms. Question eyebrow/title/description enter from left/up/right (48/64px), 1150ms with 0/80/160ms delay, finishing at roughly 4510ms. No repeated sequence, new controller or dependency. Both panels occupy one reserved grid cell; drone geometry does not change when text swaps.

The question remains the sole h1; initial presentation text is aria-hidden. Reduced/no-JS paths show the final question immediately. Focus-within provides a pre-hydration CSS fallback; runtime focus cancels intro effects. Menu/hidden/offscreen/blur settle; completed intros do not replay. Owner screenshot source is untouched. See docs/design/skyi-hero-intro-20261013/review.md and verification.json.

## S03-H14 — Blue hero finish and standalone icons, 13 October

Supersedes the quiet H12 hero motion; preserves the supplied drone PNGs and existing floor. One WAAPI owner fades/slides text for 1350ms and art for 1750ms with cubic-bezier(.2,.75,.25,1). Desktop art travels up to 150px horizontally or 90px vertically from scale .86; mobile horizontal travel is 64px. Text travels 80px desktop / 42px mobile horizontally or 48–64px vertically. Finite staggering ends with the four benefit groups/signoff (last delay 1010ms). Headline/service spans use clipped parent masks; title padding preserves descenders at rest. No idle loop, word scramble, new library or animation of the backdrop.

Hover/focus moves original drone art inside its separate entrance wrapper: translateY(-16px), scale(1.045), rotate(+/-1.5deg); 650ms easing. Shadows shrink to .88/opacity .65; arrows enlarge 8% and translate 4px; captions move 3px. Icon groups shrink 6% over 400ms on fine-pointer hover. No fake propeller movement or 3D claim. Reduced motion cancels entrances and all transforms/transitions; focus settles temporary entrance masks immediately, hidden/offscreen/menu paths settle, and menu closure does not replay completed targets. Banner fill/border were explicitly removed; vectors/text remain on the original hero background. Evidence: docs/design/skyi-hero-20261013/verification.json and PNGs.

## S03-H12 — Approved quiet hero, 12 October

Replaces hero photography/slideshow, layered lettering, scrambling, magnetic Explore controls and idle drone loops. Three original images use one WAAPI controller: 1050ms transform-only arrival, 90ms stagger, 22px maximum horizontal / 18px vertical travel, scale .97 to 1. It waits for the existing skyline reveal and does not replay on menu closure. Labels/links never wait for motion. Focus settles the selected artwork; hidden/offscreen/menu/reduced paths cancel entrance. Fine-pointer hover lifts only artwork 9px and translates the arrow 2px; reduced motion disables both transitions. No dependency added. Existing lower-page motion and skyline remain. See docs/design/skyi-hero-20261012/review.md.

## S03-N9 — Client confidence / brief preload polish, 7 October

Supersedes H9's luminous skyline/reflection/sweep and N8's whole-window pause. BrandEntry now has 220ms departure, 650ms ready-home hold and 420ms coordinated reveal; no photograph filter or added glow. Hero starts under the reveal as before. Escape, reduced preference and bounded failure release remain.

Client confidence retains seamless CSS columns and existing tile hover lift, with loop durations 34/39/44s desktop, 55/61s tablet and 96s mobile. Only the hovered/focused column stops; hidden/offscreen/menu/reduced states suspend all tracks. Read all exposes nine unique static samples. Two decorative SVG layers use the owner's supplied path geometry, bronze/ink, 26/32s transform-only drift and no pointer interaction; expanded/offscreen/hidden/menu/reduced/no-JS states stop movement. Browser review caught disappearing content with per-stroke SVG animation; moving two complete layers instead preserves rendered content and avoids stroke repaint work. Deterministic geometry/timing removes random server/client divergence; no dependency added.

Floating return-to-top appears at the hero's actual bottom, with native anchor navigation/focus and menu isolation; it uses a static arrow and standard hover colour. Contact's information icon opens a bounded tooltip on hover/focus/touch, remains hoverable and dismisses with Escape/blur. Existing finite entrance owner covers its wrapper; text has no scramble. Evidence: docs/design/skyi-confidence-20261007/review.md and verification.json.

## S03-H9 / S03-N8 — Skyline handoff and continuous section motion, 7 October

Supersedes the H8 after-cover startup and the lower-page 650ms grouped recipes. BrandEntry covers the route with supplied skyline artwork and bounded CSS perspective flight, luminous type, orbital line, sweep/reflection; holds about 1.95s after arrival and exits over 820ms. A reveal event starts hero keyframes under the first opaque portion of that exit, so no static hero is exposed before choreography. Scene rotation starts at reveal. Direct home prepaint opacity has a 7.5s CSS failsafe, and runtime handoffs have bounded fallback plus Escape/reduced preference release. No new motion dependency, generated image or image editing; original skyline bytes unchanged.

SkyIReveals owns finite entrances for all lower sections and footer: directionally opposed copy, masked headline lines, photo aperture, Impact artwork/drone, native summaries/links, form labels and footer address/contact units. Durations 1250ms copy/controls, 1650ms photo/drone, generally 100ms spacing capped at 400ms; existing Impact explicit delays up to 440ms remain. WAAPI is prepared before intersection to avoid a static-first reveal. Stable figure/section geometry drives clipped photo/testimonial entries. Menu/hidden/offscreen states pause, completed targets do not replay, focus cancels a control's temporary entrance immediately and reduced preference removes finite animation styles. About/Impact controllers now own scroll depth/emphasis only. The retired Look closer threshold is not rendered; photograph controls and About bands are removed.

The fixed main logo fades over 700ms as the final hero footprint leaves its space (last 20% of viewport, capped at 180px); its link becomes unfocusable/aria-hidden and mobile slot contracts. Reversal restores it; footer retains its own identity. Supplied photograph appearance/sketch remain.

Testimonials adapt the supplied React example with nine explicitly labelled owner-authorised design samples. Compact tiles have no profile assets; motion uses the existing motion/react hover response and CSS seamless duplicated tracks. Three/two/one responsive columns run roughly 40–52s / 64–71s / 112s per loop. Hover/focus on the quote window, menu, hidden/offscreen and reduced preference stop tracks. Read all nine disables masks/loops and hides duplicates; no-JS/reduced paths are static with all nine originals. Real approved quotes are a publication gate. Final evidence: docs/design/skyi-cinematic-20261007/review.md.

## S03-N7 — Mobile hierarchy and Contact, 7 October

Compact mobile/tablet header follows a boolean native-scroll threshold (180px) through the existing scheduled frame, and resets at the opening. Mobile GSAP logo scaling is retired; desktop scaling remains. Header uses a stable compact geometry without a second scroll animation or persistent About backing layer. Existing footer yielding and menu isolation remain.

Mobile service choices use natural stacked flow with enlarged supplied artwork, clear static titles/captions/actions and the existing bounded drone entrance/hover lifecycle. Desktop layered words, entry recipes and three-column presentation remain. Sector selection is a controlled native details disclosure: desktop content sits beside the choices; mobile detail opens in normal flow beneath its selected summary. No additional reveal/idle loop or motion dependency. Without hydration native disclosures work; source static layout places their content in flow.

Contact's two editorial/form groups retain the existing finite in-view recipe. Ivory surface/underline fields remain static. Submit arrow has a small hover/focus response, disabled by reduced-motion styles. Four-field draft generation replaces the stateful brief preview/download; no new network submission or synthetic success. Evidence: docs/design/skyi-landing-polish-20261007/review.md.

## S03-N6 — Compact footer closing, 7 October

Footer remains static/server-rendered; no entrance gate, scroll stage, loop or new runtime. Small bronze arrow displacement and return-arrow lift respond only to hover/keyboard focus, with transitions/displacement disabled under reduced motion. Existing social icon interactions remain. Supplied logo bytes remain intact. The header yields either at the footer reading line or at the document end, accommodating the reduced footer height; moving back into a section restores normal navigation. No-JS links and absolute header placement remain available. Evidence: docs/design/skyi-footer-20261007/review.md.

## S03-N5 — Impact CTA and page finish, 6 October

SkyIImpact owns finite WAAPI entries through per-element intersection observation: opposing masked headline slides, staggered left copy/action, right photographic arrival and the supplied Elios emerging from the right with a small scale/roll correction. A single queued native-scroll frame drives at most 16px drone displacement either side of rest, reversibly. The photograph alone is clipped at the owner-requested right-slanting edge; the drone remains an independent transparent foreground layer over both surfaces. The dark-to-light gradient is static. Mobile gives copy its own full-width flow above a separate overlapping stage. No new carousel, idle loop, generated asset, added dependency or subject glow.

Reduced motion disables entries/depth; menu/hidden/offscreen state suspends motion and cleanup clears animations/listeners/variables. Content/action stay visible without JavaScript and failed art does not hide the CTA. The custom inline CTA has a bronze underline, circular arrow fill/turn and small label movement on hover or keyboard focus. Footer uses restrained CSS link/return-arrow interactions with existing reduced-motion rules; supplied logos remain unmodified.

Final footer polish: navigation geometry includes/resizes with the footer. Once it reaches the header reading line, fixed logo/navigation/menu/sister/social elements become hidden and unfocusable through CSS visibility; the footer owns navigation/contact links. Back to top restores the original header state. No-JS logos/socials use absolute placement so they do not remain over the footer. No fixed backing layer is introduced.

Deleted sections' styles/reveal recipes and the old footer styles are retired. Services preserves the existing twelve-column shutter transition, with automatic rotation now restricted to visible/unfocused/unhovered sections while the document is visible and the menu is closed. Reduced motion keeps manual instant selection, all timers clean up, accordion close state is synchronised, and service targets have their own anchor clearance. Evidence: docs/design/skyi-impact-20261006/review.md.

## S03-N4 — Reversible editorial aperture / navigation repair

SkyIThreshold owns the hero/About boundary: connected ivory curve opens from native scroll while oversized “Look closer” text shifts horizontally and inverts contrast across the surface. Two SVG paths/one CSS variable update in one queued frame on scroll/size/visibility events. No idle loop, pinning or intercepted wheel. Offscreen/hidden/menu/reduced paths suspend runtime; static geometry/text remain. Existing hero/About entrances retain their owners. About top spacing joins the bridge; outer photo sketch increases from 1.4px to 3.4px.

The N1 fixed ivory header backing is removed, superseding its earlier record. Section state now measures actual ordered section positions, including the hero, in either direction and after resize/content changes/pageshow. This repairs stale About highlight/social-rim colour and the white layer. No fixed decorative transition/header overlay remains. Evidence: docs/design/skyi-about-20261006/review.md and scroll-verification.json.

6 October S03-N3 photograph finish: decorative sketch SVG shares the existing photo wrapper's aperture/slide entrance. Layered shadow deepens on figure hover/focus through a CSS transition, disabled by existing reduced-motion styles. No additional motion loop or change to crop/scroll interactions.

6 October S03-N2 UI refinement: shared pre-landing social rail replaces the home fixed family link. Home uses the existing native right-entry recipe with no inherited pre-landing CSS animation; icons remain static and keep original hover/focus styling. Mobile menu renders the same vertical rail; background copy is inert while the menu opens. No section-motion changes.

## S03-N1 — About editorial introduction, 6 October

SkyIAbout replaces the old single lateral About reveal. Each visible element owns one finite native WAAPI entry: masked title lines slide from opposing sides, lead paragraph enters left, subsequent paragraphs/invitation/sign-off lift, and the supplied photograph slides in through a vertical aperture. Individual IntersectionObservers ensure mobile elements animate on arrival rather than finishing offscreen. Native scroll drives bounded opposing headline displacement, image travel and readable paragraph colour emphasis; no pinning or scroll capture. Fine-pointer image depth stays within 6px and resets on leave/focus. No word scrambling is added to this section.

Two plain text crop controls provide keyboard/touch equivalence. The circular-arrow story invitation rotates its partial outline/fills on hover or focus, then opens a native details preview with a finite upward fade. Ishe explicitly chose this temporary story preview; a future About route replaces it after the page is built. Server HTML keeps the complete narrative/disclosure. Reduced motion cancels script motion and CSS transitions/entries; hidden/offscreen/menu state suspends the native section runtime. No idle loop, manual pause control, dependency or new artwork. Section numbers and mobile-menu numbers are removed. Technical/visual review evidence: docs/design/skyi-about-20261006/review.md; owner visual acceptance remains separate.

Current authority: 6 October owner pre-landing entry correction and restricted word-effect policy, including explicit removal of manual pause controls. S03-H8 below supersedes earlier hover/pause allocations; 24px drone lift remains.

## S03-H8 current policy — entry and restricted word effects

Hero introduction defers past the Strict Mode preliminary effect pass and the BrandEntry cover; readiness event/DOM check plus bounded fallback handle entry races. Saved manual pause is retired and all manual pause UI removed by explicit owner instruction. Reduced-motion/static and hidden/offscreen/menu/keyboard suspension stay automatic.

Hover/focus word shuffle belongs only to navigation controls/links and drone selection labels. Eyebrow/title/description words run on scene introduction; intro/vertical and bottom benefit/outcome words run once on home introduction. Bottom words do not repeat for hover, menu or slide changes. Buttons retain fill/roll/magnetic treatment with stable letters. Native slide/aircraft choreography and 24px lift remain. Evidence: docs/design/skyi-entry-policy-20261006/review.md. Older allocations below are superseded where they differ.

| Effect | Sole allocation | Status |
| --- | --- | --- |
| Point-cloud assembly | Boot intro | Deferred; no loader added |
| Tilt, bounded drag, soft hover, alpha-masked scan, native hotspots | Hero aircraft | Implemented; stopped offscreen, hidden, paused, reduced-motion, menu-open or hotspot focus/open |
| Per-letter rise / blur-to-sharp | Statement | Reserved; hero entrances animate complete lines, not letters |
| Pinned horizontal flight path / SVG draw | The Pair | Reserved |
| Isometric stroke reveal | The Plant | Reserved |
| Z-axis rings | Inside | Reserved |
| Drag-scrub comparison | Time | Reserved; unrelated to hero aircraft positioning |
| Digit-roll HUD | Aircraft section | Reserved; no unverified specs in hero |
| WebGL points | The Data | Reserved; no Three.js in initial build |
| Dual-row continuous marquee | Industries | Reserved within Sky I home; existing shared pre-landing remains unchanged |
| Typed checklist | Pre-flight | Reserved |
| Magnetic attraction | Primary CTA / future Request form | Implemented on hero primary CTA; fine pointer only, disabled by pause/reduced-motion |
| Outline-to-fill | Footer wordmark | Reserved; hero outlined text is static |
| Section boundary wipes | Future boundaries | Unassigned until sections exist |
| UI motion | Detached navigation / mobile overlay | Travelling indicator and staggered menu; separate from section signatures |
| Entrance choreography | Hero only | Eyebrow enters left, headline lines rise, copy lifts a shorter distance, aircraft scales/fades; static no-JS/reduced-motion path |

Independent wordmark contracts to 70% through the initial scroll range using scoped GSAP ScrollTrigger. Lenis runs only for fine-pointer desktop scrolling and is removed on pause, menu-open or reduced motion. No inter-section flight is implemented before there is a following section.

## S03-H19 — four-layer parallax, 13 October

Latest hero/About allocation: owner-pasted reference adapted to original backdrop/headline/drone/approach wrappers, with 70/55/40/10 rate ratios and bounded travel. Hero frame holds/fades without scale/tilt; About rises in normal flow. One scoped GSAP timeline/ScrollTrigger replaces H18's frame loop. Existing `SkyIProvider` exclusively owns Lenis and its ticker; never create a second smoother, remove all page triggers or change global ticker timing for a local section effect. `gsap.context` reverts only this scope. Nested entrances/hover remain separate. Native focus/fragment/menu/reduced/no-JS and hidden/offscreen safeguards remain. Seven development/production widths and layered/reverse/stationary/frame/height, resize/cleanup/access/fallback checks pass. Evidence: docs/design/skyi-parallax-20261013/review.md and verification.json. Owner visual acceptance remains open.

## S03-H18 — held hero / rising About, 13 October (historical)

Supersedes H17: hero holds vertically and fades from 1 to 0 with native scroll, with subtle scale/tilt around the visible centre (.935/−2.5° desktop, .97/−1° mobile). About rises in normal flow on a higher layer; shared/hero vertical translation is retired. Full tall-hero access, native geometry for fragments/focus/menu/reduced/no-JS, no extra scroll distance and no final reappearance. Navigation uses the natural boundary. Evidence: docs/design/skyi-hero-perspective-20261013/review.md and verification.json. Owner visual acceptance remains open.

## S03-H17 — hero/About camera descent, 13 October (historical)

Sole allocation: hero → Inspection Perspective boundary. One shared set receives native-scroll translation, reversible pullback and small X tilt, then restores normal flow. Desktop scale .895 / tilt 3°, mobile .955 / 1°. No duplicate scene, extra scroll range, snap or new dependency. Existing entrances/artwork hover/photo depth remain on nested elements. Focus/fragments/direct hash/menu/live reduced/no-JS use native geometry; deliberate scroll resumes; hidden/offscreen frames suspend. Seven production Chrome widths, matching reverse poses, no idle changes, constant page height, navigation/focus/menu/resumption and fallback paths pass. Owner visual acceptance remains open. Evidence: docs/design/skyi-camera-descent-20261013/review.md and verification.json.

## S03-H4 superseding allocation

Owner removed the equipment focus. Hero tilt/drag/hotspots/scan and Syne entrances are retired from active source. Hero now owns a restrained two-scene photographic opacity fade and one whole-copy entrance, with Cormorant/Jost and Skyriders colours. Model-specific future effects are reserved only if the owner later approves appropriate current equipment. Existing pre-landing effects remain unchanged. UI menu, navigation indicator and initial wordmark shrink remain scoped to their existing UI roles. No other landing sections are implemented.

## S03-H5 active allocation (supersedes H4)

| Area | Signature and useful interaction |
| --- | --- |
| Hero scene 1 | Lateral dissolve and slight scale; original supplied panorama |
| Hero scene 2 | Circular aperture reveal into generated interior |
| Hero scene 3 | Vertical inset reveal into generated infrastructure |
| Decorative desktop drone | Slow hover/roll and bounded fine-pointer perspective; unlabelled; stopped hidden/offscreen/menu/paused/reduced-motion |
| Gallery UI | Previous/next and direct scene selection, global pause, failure-aware progression, keyboard focus suspension; no live announcements for automatic rotation |
| About | Short lateral editorial entry |
| Services | Vertical entry and native details disclosures |
| Industries | Opposite lateral entry; keyboard/touch sector context selection |
| Approach | Subtle scale entry; static ordered editorial text, no graphical timeline |
| Contact | Slight rotation/uplift entry; live asset/location/question summary and validated draft/download |
| Existing UI | Floating nav indicator/mobile overlay and scroll-shrinking wordmark retained |

No new motion dependency. Section entries use native WAAPI/IntersectionObserver; useful content is visible without script. Reduced motion presents static sections and manual instantaneous slide selection. Full global pause removes active WAAPI work, desktop smooth scrolling and decorative drone movement. Pre-landing and protected Skyriders motion are unchanged.

## S03-H6 active allocation — 6 October

Hero photographs keep lateral/aperture/vertical reveal families; synchronized message and centre/right/offset-left placements now accompany them. Scene 1 is the requested generated SC35 illustration. Previous/next/numbered UI retired. Automatic rotation and its bounded reveal cancel on pause, menu, hidden/offscreen or visible keyboard focus. Reduced motion/no JS use scene one. Failed photography falls back through surviving scenes, then solid charcoal with readable copy.

## S03-H7 active allocation — hero choreography and spacing

Native WAAPI entry waves cover logo image/top, nav shell/right, alternating nav links/top-bottom, masked headline/rise-fall or lateral, eyebrow/top, description/opposing side, three aircraft/left-up-right, layered service words, button wrappers, benefit icons/text, vertical label and sister rail. Each photograph's mounted message gets new choreography. Camera scale/translation and irregular drone drift remain transform-only CSS; existing nav UI and scroll-logo logic retain their owners. Hover gives bounded drone pointer depth, layered label movement, caption slide, button fill/text roll/arrow/magnetism and icon response.

Whole-word scramble/resolve is hero/header-scoped. Fixed measured word boxes and separate original accessible text prevent changing layout or assistive names. Only visual ink shuffles; no typing. Punctuation/case slots and full character count remain. One throttled frame loop, no React per-frame state. Hover/focus equivalence, pause/reduced/static paths, menu/hidden/offscreen cleanup and a discrete nav motion icon apply. No new dependency or alteration of supplied artwork. The 24px upward translation of the whole service group creates a gap above benefits without moving the benefit row down. Technical evidence and owner-review gate: docs/design/skyi-hero-motion-20261006/review.md.

Three transparent service drones: CSS transform-only drift/roll, independent phases; stop hidden/offscreen/menu/paused/reduced-motion and for focused service controls. Hover grows the image slightly, raises the foreground service word and reveals the caption; keyboard focus is equivalent. Touch/no JS always show captions. Label layering is actual z-order around preserved cutouts, not a 3D model. MotionButton owns one bronze fill/vertical text roll/arrow-turn interaction; no additional dependency. Labels and buttons navigate to native service disclosures pending dedicated routes. Clean benefit icons are static. Larger fixed logo retains the independent scroll contraction without increasing navigation height. Existing lower-section motion/pre-landing remains intact.

S03-N11 final touch refinement: explicit asset selections on widths below 1024px retain the selected summary below the header when closing its preceding disclosure shifts it above the viewport. Initial hydration/direct unrelated anchors do not trigger this correction. Production five-asset tap sequence passes at 390px with summary clearance, alongside final lint/typecheck/build. Evidence: docs/design/skyi-services-20261013/touch-selection.json and touch-selection.png.

## 6 November production review

The pre-landing starts normal link navigation immediately and uses a brief, non-interactive skyline overlay. The Home headline settles in place. The Home service takeoff starts route navigation in the click handler, transfers the current aircraft pose into the destination and clears the departure when the route is slow. A link leaving an existing fragment uses browser navigation to preserve Back history.

SkyIReveals starts finite entrances at intersection, leaves server content readable and settles active entrances when focus or lifecycle interruptions require it. The industry strip and approved client-logo strip honour the persistent Reduce motion preference, alongside the device setting.
