# Pre-landing introduction removal — 20 October 2026

Owner instruction: remove the entire cycling title and description section, including all three messages. Applies to this independent Sky I repository.

Removed `RotatingIntro` rendering/component, its message data and unused intro CSS/keyframes. No replacement heading or reserved intro spacing. Remaining subject and industry animations retain their existing owners.

Validation:

- ESLint with `--max-warnings=0`, TypeScript and `git diff --check` pass.
- Isolated Next.js 16.3.8 production build (`NEXT_BUILD_DIR=.next-prelanding-removal`) passes; automatic tsconfig additions restored.
- Development root returns HTTP 200. Development response and generated production root HTML contain no intro/message text and retain both brand choices, supplied subject image paths, company navigation, social rail and industry track.
- Same-brand `/home/` retained. Sister root is `http://localhost:3000/` in development and `https://ropeaccess.co.za/` in production HTML.
- No remaining `RotatingIntro`, `introductions`, `intro-message`, `intro-summary` or `intro-change-in` references in application source.

Limits: no fresh browser/physical-device, reduced-motion or no-JavaScript session performed for this removal. Static HTML retains native links; release P06/P07 and owner visual review remain open. Existing About changes preserved. No commit or deployment.
