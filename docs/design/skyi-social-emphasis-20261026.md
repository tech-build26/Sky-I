# Social rail emphasis — 26 October 2026

Owner asks the right-hand Facebook/LinkedIn links to pop. Scoped SkyINavigation CSS replaces transparent controls with #1877f2 / #0a66c2 circular backgrounds, white 25px icons, fine light borders and dark shadows. Desktop hit areas grow to 48px; widths 1024–1279px use 44px controls/23px icons and 6px right inset. Hover/focus lifts 3px and displays a compact platform label; focus has a white 2px outline with 4px offset. Reduced motion removes the lift and transitions. No idle animation, new motion owner or dependency.

The same navigation serves Home and About. Original social destinations, accessible names, external-link protection, mobile menu and footer hiding are preserved. Root/footer/menu link styles remain unchanged. CSS labels are supplementary; existing aria-labels identify the destinations without hover or JavaScript.

Lint without warnings, TypeScript/isolated Next.js 16.3.8 build and whitespace pass. Build-generated tsconfig paths restored. Six live sizes (1920,1440,1280,1201,1024,390) have no horizontal overflow; computed platform backgrounds and white icon fills verified. Visible rail controls are 48px or 44px as intended. Actual keyboard Tab reaches LinkedIn with its visible name label and white focus outline. At 390px the rail is hidden and both social links remain in Menu; Escape returns. Source-reviewed hover/reduced/no-JS behavior was not separately live-emulated. No outbound social navigation, posting, commit or deployment.

Evidence: skyi-social-emphasis-20261026.jpg and skyi-social-emphasis-20261026.json. Owner review: http://localhost:3006/home/.
