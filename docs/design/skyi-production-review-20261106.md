# Sky I production review · 6 November 2026

Client preview at http://localhost:3000/. The nine public routes are company selection, Home, About, Sectors, Safety, Contact, Internal inspections, External inspections and Window washing.

## Motion and access

- Service choices request the destination on activation. The shortened aircraft handoff uses its current pose when the service page arrives. A delayed route clears the decorative stage after 650 ms while the Home page stays readable. Keyboard activation goes directly to the service. A cross-route link leaving a section fragment uses browser navigation so Back restores both the URL and the correct document.
- The pre-landing choices work on first paint. Skyline motion accompanies same-brand navigation. Home has a single readable headline from first paint. Below-fold entrances use the shared motion owner and leave text and controls visible before they start.
- The persistent Reduce motion preference covers the pre-landing ticker, About logo strip, footage and shared motion. The device setting and script-disabled paths also work. Approved logos remain on About. The fictional testimonial cards are omitted from the public page pending approved quotes.

## Local evidence

- Chrome, Firefox and WebKit covered all nine routes and a real 404. Chrome also covered 320 px, 844 × 390 landscape, a 720 × 450 reflow proxy for 200% desktop zoom and script-disabled mobile. Across 100 route and viewport checks there was zero horizontal page overflow, no captured runtime or failed local resource requests, and one primary heading per page. The desktop axe scan reported zero violations in its selected WCAG and best-practice rules. These checks use browser emulation and automated rules. Physical-device and assistive-technology sign-off remains open.
- A Chrome interaction run exercised mouse and touch entry, keyboard service activation, Back after ordinary and fragment navigation, Escape and focus return in the mobile menu, Contact service selection, office disclosures, the persistent motion preference, script-disabled native controls, failed images and a delayed route request. The final local desktop measurement was 64–83 ms from service activation to its visible heading. The live Phantom canvas transferred into External inspections at 390 and 1440 px.
- All nine routes have unique titles and descriptions, HTTPS self-canonicals and social previews. The local crawl checked 370 link occurrences, five distinct preview images, schema parsing, nine sitemap entries, robots, the legacy enquiry redirect and a noindex 404. Restricted client names and sample testimonials were absent from checked HTML and restricted names were absent from public filenames. The sister destination was configured as the public Skyriders root, which returned HTTPS 200. [Google canonical guidance](https://developers.google.com/search/docs/crawling-indexing/canonicalization).
- The three supplied inspection films match the originals byte-for-byte and accept HTTP 206 range requests. Chrome decoded two silent audio channels for each film with zero peak and RMS over the full duration. Visible descriptions accompany the native players.
- Production build, ESLint, standalone TypeScript, 45 deterministic tests and the internal, external and film HTTP smoke scripts passed on Node 24.13.1. The production dependency audit returned zero vulnerabilities after updating Next.js to 16.4.5 and Nodemailer to 10.3.1. The full audit retains a moderate minimatch advisory chain in the development-only TypeScript ESLint tooling. [Next image optimiser advisory](https://github.com/vercel/next.js/security/advisories/GHSA-2464-fhr4-w9xw), [Next cache advisory](https://github.com/vercel/next.js/security/advisories/GHSA-673q-mjm6-r5xr), [Nodemailer advisory](https://github.com/nodemailer/nodemailer/security/advisories/GHSA-8c8m-p3m8-cjg8).

## Local performance sample

Headless Chrome at 390 × 844 with a fresh context per route, unthrottled localhost and third-party requests blocked. Transfer is from the Resource Timing API over the initial sample, including prefetched resources.

| Route | LCP | CLS | Resource transfer |
| --- | ---: | ---: | ---: |
| Company selection | 56 ms | 0.001 | 0.70 MB |
| Home | 136 ms | 0 | 1.71 MB |
| Internal inspections | 132 ms | 0.002 | 0.90 MB |
| External inspections | 120 ms | 0.002 | 0.88 MB |
| About | 168 ms | 0.078 | 0.91 MB |
| Contact | 156 ms | 0.002 | 0.61 MB |

The two Phantom routes still recorded a 173–178 ms 3D initialisation task in this sample, down from 248–252 ms. The static artwork is visible while shaders compile. These numbers describe the local browser only. Field Core Web Vitals, including INP, require deployed traffic.

## Publication gates

- A direct TLS connection to `skyi.co.za` returned `CERT_HAS_EXPIRED` for a certificate with a 27 November 2022 expiry. Renew the public certificate and verify both hostnames, the canonical routes and cross-brand entry after upload.
- Confirm the Afrihost Node and reverse-proxy setup before packaging. Live SMTP delivery to both mailboxes and Reply-To remain unverified. The local form offers a dual-recipient email draft and the API reports unavailable. Origin rejection, media-type rejection, body-size validation, invalid email and honeypot rejection were exercised without sending.
- Owner confirmation of launch copy and enquiry privacy handling, including the operating identity, remains open. See [enquiry delivery](../enquiry-delivery.md) and [the release task list](../../alpha.md#completion-and-release).
