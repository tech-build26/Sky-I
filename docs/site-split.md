# Independent-site routing — current local override: 5 November 2026

Owner now requires Sky I at http://localhost:3000/. Both development and production-preview scripts use port 3000. Stop the earlier Sky I port-3006 instance before restarting this same checkout, because it also holds the Next development lock. Run one development instance at a time. The ignored development environment uses Sky I port 3000 and the public Skyriders root https://ropeaccess.co.za/; no sister-server port is reassigned. Verified root, Home and External inspections return HTTP 200, current-brand entry opens `/home/`, and sister links open the public root. The 6 October port allocation below is historical and superseded for this review.

## Original separation record — 6 October 2026

The owner requested independent sites and restored compulsory pre-landings, superseding the 5 October direct-home presentation exception.

| Workspace | Repository | Development origin |
| --- | --- | --- |
| Ropeaccess | tech-build26/Skyriders-Website | http://localhost:3000/ |
| Sky-I Website | tech-build26/Sky-I | http://localhost:3006/ |

Each workspace has its own web/ application, package-lock.json, source, public assets, node_modules and build output. Run npm --prefix web ci once, then npm run dev from the workspace root. Both servers must run for local cross-brand navigation. No brand-selection environment variable or sibling imports are used.

Both roots retain their existing one-scene pre-landings and background photographs. Sky I is left and Skyriders right on Sky I. A current-brand choice opens /home/ in the current site. Every cross-brand link reaches the other site's / first; selecting its current brand then opens its /home/. Direct home, Back, refresh, no JavaScript and reduced motion remain supported.

The 6 October baseline was Next.js and eslint-config-next 16.3.8. Sky I upgraded to 16.4.5 during the 6 November production review to resolve runtime advisories. See the [production review](design/skyi-production-review-20261106.md) for the security and browser evidence. Sky I retains GSAP and Lenis for its home experience.

Local origin overrides exist only in ignored web/.env.development.local. LOCAL_PRESENTATION_DIRECT_HOME was removed and its bypass logic retired. Never commit or package these environment files. Production must use confirmed https://ropeaccess.co.za/ and https://skyi.co.za/ roots and correct canonicals; host capability confirmation, claims review, owner upload and release approval remain required.

Original artwork and research remain preserved in Ropeaccess. Served copies retain original bytes; each application carries both pre-landing subjects and logos. The generated Sky I hero environments remain illustrative. Detached source recovery copies are local-only in Ropeaccess/tmp/site-split-backup. Historical combined-site documents describe earlier work; this document governs current workspace architecture.

Validation evidence: docs/site-split-verification.json. Final visual acceptance remains with Ishe, with R03-A and S03-H/S03-N still open. No deployment is authorised by the source split or GitHub commits.
