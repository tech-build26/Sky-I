# External desktop layout correction

4 November 2026, S04-B30c. Owner accepts the mobile animation and requests a desktop correction only for Different structures / Specific questions and A good inspection starts on the ground. The reserved flight columns make these sections too empty; the rest of the page is accepted for this pass.

At 1024px and above, both sections now use the full content width with tighter vertical spacing. The asset explorer becomes a wide panorama with a left title/copy, right imagery/drawing and three full-width native choices. Planning places its heading and drone over the industrial setting on the left, with three clear numbered explanation rows on the right and a shared enquiry row below. Existing words, illustrative media and finite entrances remain. Mobile/tablet styling below 1024px is retained.

The continuous flight field measures the active image surface in these two scenes instead of reserving an empty outer column. It blends their horizontal/vertical space with existing travel, retains drift/pointer/gimbal motion and keeps the aircraft clear of the viewport edges. Closed asset surfaces are ignored; closing all choices does not reduce the aircraft to the outer gutter. There are no new authored arrival stops, motion loops, libraries or assets. Other sections retain their existing layout and flight treatment.

## Evidence

- Final zero-warning lint, TypeScript, isolated Next.js 16.3.8 production build and whitespace checks pass. All 38 deterministic tests pass. The new flight regression checks active-versus-closed surfaces, meaningful model size when all choices are shut, and identical phone poses with and without desktop scene integration. Existing pause/hidden/menu/offscreen/failure/disposal tests remain green.
- Production HTTP/SSR audit passes 11 destinations and 18 mapped links, canonical/Contact service handoff, original fallback, sitemap and route isolation. Recorded in http-checks.json. No message or enquiry was sent.
- Native 1440x900 and 1024x768 observations show full-width scenes, readable text, native keyboard choice activation, scene switching and drone/image clearance. At 1440px the asset content width is approximately 1298px; its section is approximately 1114px tall, and planning approximately 771px tall. Screenshots: desktop-assets.png and desktop-planning.png.
- 430x932 retains the original stacked planning, native asset disclosures and upper flight strip; the new desktop surfaces have display:none. Short 844x390 landscape retains hero-only flight/offscreen opacity 0. No horizontal overflow was observed in the checked views. Phone screenshots and measurements are in this folder; browser-checks.json records dimensions and exact limits.

These are desktop browser viewport observations, not physical-device testing. Reduced-motion/no-JavaScript and shared interruption guards are preserved with source/SSR and deterministic evidence; this pass did not toggle browser scripting or OS settings. No new performance/FPS claim is made. Original aircraft/media and the sister application are unchanged. No commit, deployment or upload.

Next: Ishe reviews http://localhost:3006/services/external-inspections/#external-assets and #external-planning for the revised desktop density. Existing integrated/publication gates remain open.
