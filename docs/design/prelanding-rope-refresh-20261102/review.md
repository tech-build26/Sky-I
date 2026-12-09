# Rope cutout refresh — 2 November 2026

F04: the owner's root and public `rope-cutout.png` already match (1122 × 1402, 507626 bytes). Preserve both. Import the public PNG statically in prelanding content so Next.js fingerprints replacements automatically and browser/optimiser caches use a fresh URL.

Validation: TypeScript, focused zero-warning ESLint, isolated Next.js 16.3.8 production build and whitespace checks pass. Local root and fingerprinted image return 200; served original bytes match SHA256 `f5816f4123ff04fcc3f4a8a3328a0437acf6753c5041fb845d66ceea9a09ce5a`. Browser reload shows the updated technician and confirms a complete, loaded fingerprinted image. Capture: `preview.png`. No layout/motion/routing change; no source generation or derivative regeneration. Existing unused responsive variants remain historical. Sister application unchanged.

Next: owner reviews http://localhost:3006/; existing Contact and Sectors review tasks and release gates remain open. No deployment or commit.
