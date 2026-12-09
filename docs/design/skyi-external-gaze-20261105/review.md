# External inspection Phantom gaze and size

5 November 2026 — S04-B30f. Ishe accepts the supplied Phantom and asks it to face the nearby inspection text by default, with room to turn either way under the mouse. Follow-up requests a slightly larger drone.

The flight owner measures the existing reading columns. The active asset explanation and planning steps provide specific targets inside their full-width scenes; closed asset copy is ignored. The body and gimbal look left from the right-hand opening and aim inward through the existing section crossings. Direction blends using the same section influence and damping as the flight, with a neutral forward view in the phone's stacked layout. Active mouse motion can reverse the default direction; after 900 ms of stillness its influence fades over another 900 ms. Leaving the page area or focusing a control clears pointer influence. No extra timer or animation loop.

The display scale moves from 0.9 to 1.0 (about 11% larger at the same pose); the same supplied perspective fallback scales to match. Source geometry, materials, animation callback behavior, flight path, page layout and shared motion lifecycle are retained.

Zero-warning lint, standalone TypeScript, isolated Next.js 16.3.8 production build, all 45 tests and the local 11-destination/18-link HTTP/SSR audit pass. Tests cover the right-hand opening, reversals, actual copy targets, pointer override/idle/leave/focus, existing lifecycle and original animation parity. Browser evidence shows desktop opening/left gaze, mouse turning and idle return, inward planning/FAQ poses, 430px phone fit, hidden/suspended menu and 844x390 offscreen exit. See `browser-checks.json`, `http-checks.json` and the PNGs. No physical-device, live reduced-motion/JavaScript-disable or performance claim; those fallback paths retain source/SSR and existing deterministic evidence.

Next: Ishe reviews http://localhost:3000/services/external-inspections/ for gaze, mouse handoff and the larger display. Existing publication gates remain open. No dependency, commit or deployment.
