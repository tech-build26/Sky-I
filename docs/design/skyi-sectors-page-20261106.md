# Standalone Sectors review

6 November 2026 · S04-B31 · http://localhost:3000/sectors/

## Index removal

The owner requested removal of the “On this page” index. The four chapters now use the masthead width, with image sizes adjusted for the wider desktop composition. Existing chapter fragments continue to support direct links.

Chrome verified chapter alignment, no horizontal overflow, direct Petroleum links and keyboard service navigation with Back at 1897, 1024, 390 and 844 px, including script-disabled landscape. Lint, TypeScript and the isolated production build pass.

## Initial page design

The desktop field guide keeps its chapter index alongside the article. Phones and tablets get a two- or four-column index above the chapters. Power generation opens with a panorama. Mining and Petroleum alternate the image and text columns. The fourth chapter uses a conceptual boundary drawing and frames isolation as preparation led by the site's authorised team.

The existing company profile and published service inventory informed application scope. The manufacturer examples and HSE research were used for application context and isolation terminology. See the [research record](../research/findings.md#standalone-sectors--6-november-2026).

## Verification

- Chrome production layouts at 1440 × 1000, 1024 × 768, 768 × 1024, 390 × 844, 320 × 700 and 844 × 390. All four chapter targets reached visible headings without horizontal overflow. The three illustrations used reserved geometry and lazy, responsive image candidates.
- The full desktop and mobile menus and shared footer point to `/sectors/`. Home has no Sectors section. Checked keyboard chapter activation, service navigation and Back with JavaScript disabled at 1440, 390 and 320 px. Also checked mobile menu selection, Escape and the old Home hash with query preservation and refresh.
- The isolated Next.js 16.3.8 build prerenders the page and its social preview. The production check covers canonical and social URLs, image response, breadcrumb JSON-LD, sitemap and robots. All 45 existing tests passed.
- Chrome verified that the finite entrances pause when offscreen or when Menu opens, resume on return and settle under a live reduced-motion change. A simulated hidden document also paused and resumed. The masthead and chapter links remained usable with blocked scripts and a failed illustration request.
- An unthrottled local production sample recorded the Power generation illustration as the LCP element at 1440 px and the H1 at 390 px, with CLS of 0 and 0.002 respectively. The image optimiser returned the illustration at about 99 KB and 55 KB for those viewports. The entry-only skyline previously transferred about 340 KB on this route. It now loads only on the pre-landing and Home. The production browser check verified the transition from company selection into Home after the change. These are local browser measurements.

Browser verification used desktop Chrome emulation. Owner visual acceptance and public release remain open.
