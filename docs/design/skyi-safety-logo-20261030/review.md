# Safety logo consistency — 30 October 2026

S04-B27: owner requests the Safety logo look like the other pages. The original Safety masthead used a smaller unframed image with a separate text lockup. Replace that lockup with the same original image, native company-selection link, image sizing and shared `SkyINavigation.module.css` logo class. This gives the same white circular frame, padding, object-fit and responsive dimensions without duplicating the styling. Remove unused Safety-only brand rules. Keep the distinct in-flow masthead/navigation and page composition; footer, source images, motion ownership and all business content remain.

Final full-project zero-warning lint, isolated Next.js 16.3.8 build with TypeScript and whitespace checks pass. No new tests for a reversible presentation change. Next's incidental build-directory tsconfig additions are removed; original wildcard inclusion remains.

Live in-app Chromium comparison against About: at 1440px both logos are 76 × 76px with 6px padding, a white background, 50% radius and the same source and root destination. At 430px both are 64 × 64px with 5px padding. Additional Safety observations at 320px (56px) and 844 × 390 short landscape (64px) fit without horizontal overflow. Shared responsive rules own those values. Measurements: `checks.json`; actual desktop/phone header captures: `desktop.jpg` and `phone.jpg`. Logo remains a native labelled link with the existing focus treatment. No new reduced-motion, no-JavaScript or failure simulation; source artwork is unchanged and the link is server-rendered.

Exact next task: Ishe reviews `http://localhost:3006/safety/` for logo consistency. Existing Safety document, integrated and release gates remain open. No generation, dependency, commit, deployment, upload or mail.
