# Standalone Contact — 29 October 2026

Review: http://localhost:3006/contact/

S04-B12 implements the owner’s separate contact page and subsequent unified-imagery request. A supplied industrial panorama, charcoal masks and native connection drawing frame the opening. The original site-team photograph supplies human context beside the enquiry guidance. Shared Cormorant/Jost and exact blue remain; no new images were generated and no original was modified. The settings are not presented as named projects or inspection results.

The page includes direct email/telephone links, the existing dual-recipient enquiry, service-specific prompts, practical FAQs and two native office disclosures. Selecting Midrand or eMalahleni changes the inline address, telephone, Google map and directions together. Both embedded maps returned 200 and rendered in the browser. All office information and directions remain usable without JavaScript; phone maps remain inside their disclosures. Opening hours and response promises are omitted because none are confirmed.

Navigation and migration:

- Header/mobile/footer, About, services, sectors, Confidence and the landing invitation reach `/contact/`. Privacy links reach `/contact/#enquiry-privacy`. The former landing form becomes an invitation.
- All three service enquiries retain their `service` query. Native washing and inspection-planning forms transfer only allowlisted preset choices; personal text stays out of handoff URLs. Native planning choices now also work without JavaScript.
- The inventoried `/home/?service=…` URLs receive 308 redirects with query values preserved. `/contact` normalises to `/contact/`. Legacy `/home/#contact` and `/home/#enquiry-privacy` use replacement navigation because fragments never reach the server; without JavaScript those old anchors retain useful onward links. No speculative old paths are added.
- Canonical, social descriptions, ContactPage/Breadcrumb schema and sitemap use the public contact route. Sister-brand destinations retain the compulsory root pre-landing.

Finite title, photo, panorama, sheet and vector entrances reuse SkyIReveals. Action groups use stationary fades and persistent stacking isolation: otherwise adjacent animated text could cover an action after focus cancelled its opacity. The washing handoff also retains stationary activation. Existing keyboard settlement and menu/preference/visibility/offscreen cleanup remain; no continuous animation or scroll trap is added.

Validation:

- Zero-warning lint, TypeScript/Next.js 16.3.8 production build, 19 deterministic tests and whitespace checks pass. Tests cover all 27 inspection-planning and 27 washing combinations plus rejected query values. Build-generated tsconfig entries were removed while preserving the existing includes.
- Final production HTTP audit: seven pages, 202 local links/fragment targets, three legacy service redirects, slash normalisation, sitemap and metadata/schema checks pass. Unknown service queries still open Home.
- Production layout audit: 35 section records at 320×740, 390×844, 768×1024, 844×390, 1024×768, 1440×1000 and 1920×1080. No horizontal overflow; each hero phrase stays on one line. Geometry uses reduced motion to inspect settled positions. Native touch office selection and image/map-failure onward links pass.
- Production browser interaction checks pass: keyboard office/FAQ controls; Menu/Escape/inert/focus restoration; actual internal service pointer-to-Contact; planning and washing transfer; Back/Forward/refresh; legacy fragments; both draft recipients and retained message; mocked pending/field-error/failure/acceptance; reduced motion; no-JavaScript office switching, navigation clearance and planning submission. Separate early pointer checks pass for all three service heroes.
- Menu pauses all sampled reveal animations. A simulated `document.hidden` override plus visibility event freezes the sampled panorama timeline; resume advances it. This is not an actual background-tab test. Offscreen/unmount behaviour is source-reviewed through the existing owner. Other engines, physical devices and field performance remain unmeasured.

Evidence: `browser-checks.json`, `layout-checks.json`, `http-checks.json`, `lifecycle-checks.json` and the desktop/phone PNGs. Full-page screenshots can omit offscreen cross-origin map painting; `desktop-map.png` and `phone-map.png` show the loaded maps in the viewport.

Online mail remains the owner-deferred SMTP gate. Unconfigured local mode honestly prepares an email draft; sending-state checks use mocked responses and no real mail was sent. Existing legal/entity/host/runtime/release and integrated visual acceptance remain open. No dependency, commit, deployment or upload.

Exact next task: Ishe reviews the complete Contact page, especially the unified industrial hero and team imagery, at http://localhost:3006/contact/ on desktop/phone and directs refinements.
