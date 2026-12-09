# Inspection films — 29 October 2026

Owner approves the read-only placement proposal and requests implementation of all three supplied films, followed by distinctive, engaging layouts and coordinated motion. Window-washing footage will be supplied later; no empty video placeholder is added there.

## Composition and behaviour

- Internal `/services/internal-inspections/#inspection-films`: new **Beyond the access point** viewing room after Aircraft and before Spaces. An editorial two-choice native radio playlist shares one visible projection area. The clean internal camera view leads; the cage-framed downward flight is the companion view. Full frames, raised dark screen, offset blue frame, large mixed-scale typography, captions, visible footage descriptions and an enquiry handoff preserve the existing charcoal/blue/type system. The opaque viewing room sits above the existing flight layer so Elios cannot cover the footage or controls; the four-dock flight implementation is unchanged.
- External `/services/external-inspections/#external-film`: **At the surface** extends the existing context/detail section before planning. A full 8:5 operator display, raised frame, larger title and offset explanatory note retain the original readouts rather than clipping them into the circular illustration. It is a specialist example; equipment/measurement/interpretation are agreed separately. No measurement result, client or equipment-ownership claim is added.
- Home `/home/#services`: Boilers & ducting includes **Watch an internal inspection**, opening the internal viewing room directly. The existing two homepage videos remain.
- Native controls, manual play, fullscreen and direct-file links remain available. Sources declare `preload="none"`; new footage has no autoplay/loop. Reduced-motion visitors can still request playback. Menu, hidden documents, offscreen players and switching films pause playback; return never restarts it automatically. Other inspection players pause when a film begins.
- Existing SkyIReveals owns directional/title entrances, frame-line slides, opacity settlement and repeatable explanatory-note slides on film choice. No extra animation runtime or perpetual section loop. Players/actions stay stationary while notes/frames move; focus settles ancestor entrances. Native radio/CSS choices and native video controls survive without scripts; a `:has` fallback shows both films on older selectors.

## Media preservation

Originals remain untouched in `media/`. Public copies are byte-identical, with hashes and range/length evidence in `http-checks.json`. Gemini/FFmpeg are unavailable. No compression, dependency installation, generation or external upload was attempted. A local WPF decode attempt failed without changing sources; the final JPEG posters are screenshots cropped to the browser-decoded video frame, using the supported browser screenshot API. Approximate capture positions: internal 14.7s, downward 34.8s, external 42.3s. The frame screenshots introduce no invented scene content.

All three MP4s contain video and audio tracks. Playback is muted initially, with native audio controls. Visible descriptions cover the observed visual content; audio has not been transcribed or claimed to be speech-free. Review meaningful speech/caption needs before publication. Footage is not attributed to a named client or treated as proof of a specific commissioned project.

## Validation

- Final Next.js 16.3.8 isolated production build and zero-warning lint pass. TypeScript passes; the production build includes its own final type check. Nineteen existing deterministic flight/brief tests pass.
- `node web/tests/inspection-films-smoke.mjs`: seven production routes / 202 mapped local links, exact placement and homepage fragment, native SSR controls, all three posters, source/public SHA256 equality, and 1KB HTTP 206 range reads pass. Source media total 39,740,164 bytes; playback remains deliberate.
- Production browser measurements at 320×740, 390×844, 768×1024, 1024×768, 1440×900, 1920×1080 and 844×390: both compositions fit without horizontal overflow; actual aspect ratios and `object-fit:contain` retain full frames; idle players remain paused at time zero with `readyState=0`. Final mobile choice-row height correction is rechecked at 320/390px.
- Actual native keyboard ArrowRight/ArrowLeft selects the internal views; play decodes both internal/flight footage and the external 1152×720 film. Mobile Menu pauses active flight footage; Escape restores menu focus; switching does not resume another film. External scrolling to FAQ pauses its offscreen player. Homepage watch activation, Back/Forward and refresh preserve the intended document/fragment.
- Disposable local proxy strips scripts and promotes noscript markup to exercise the progressive path: both radio choices and native keyboard video playback work with no scripts in the document. This is a static fallback simulation, not a claim that the browser scripting setting was disabled. A separate local proxy returns deliberate video 503s: readable error/direct-file/enquiry fallbacks pass. Neither helper is shipped.
- Reduced-motion and document-hidden handling are source-reviewed; the current browser API does not expose live preference/hidden emulation. No physical-device, other-engine, real-host transfer or publication acceptance is claimed. The final browser JSON/captures accompany this note.

## Handoff

Owner reviews the two service compositions and the homepage handoff at localhost:3006. Window-washing video remains intentionally deferred. Existing owner integrated acceptance, audio/caption review, SMTP, legal/entity, actual host/range behaviour, device/performance and release gates remain open. No commit, deployment or mail.
