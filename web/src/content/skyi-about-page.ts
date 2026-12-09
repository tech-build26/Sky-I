// The settings are previously authorised illustrations, not project evidence.
export const skyIAboutPage = {
  title: "About Sky I | Industrial Drone Inspection",
  description: "Get to know Sky I: drone inspection of industrial interiors and exteriors, with complementary rope-access expertise from Skyriders.",
  eyebrow: "About Sky I",
  background: "/images/hero-bg.jpg",
  paragraphs: [
    "Sky I uses drone technology to inspect industrial interiors and exteriors, helping you understand difficult-to-reach spaces and plan the next step.",
    "From tanks and stacks to facades and building envelopes, we bring the inspection perspective. When physical access is needed, Skyriders supports the next step with rope-access expertise.",
  ],
  approach: { label: "Our approach", href: "#about-perspective" },
  partner: "Meet Skyriders",
  descriptors: [
    { title: "Drone inspection", detail: "A closer perspective" },
    { title: "Industrial", detail: "Interiors & exteriors" },
    { title: "Rope access", detail: "Skyriders support" },
  ],
  images: {
    main: { src: "/images/skyi/about-stack-20261013.png", alt: "Illustration of a drone beside an industrial stack" },
    interior: { src: "/images/skyi/about-tank-20261013.png", alt: "Illustration of a caged inspection drone inside an industrial tank" },
    access: { src: "/images/skyi/about-rope-20261013.png", alt: "Illustration of a rope-access technician beside an industrial structure" },
  },
} as const;

// Sources: owner-confirmed scope/contact details; profile application review in
// docs/research/findings.md (13 October). No history, credentials or outcomes inferred.
export const skyIAboutStory = {
  navigation: [
    { href: "#about-perspective", label: "Our perspective" },
    { href: "#about-team", label: "Our team" },
    { href: "#about-partnership", label: "Clients" },
  ],
  perspective: {
    eyebrow: "A view with a purpose",
    lead: "See the structure.",
    emphasis: "Focus on what matters.",
    opening: "A hard-to-reach surface. A detail worth documenting. A question your maintenance team needs to explore. That is where we start.",
    image: "/images/skyi/about-purpose-pipework-20261030.webp",
    imageAlt: "Illustrative industrial pipe gallery with a bolted steel junction in the foreground and pipework extending into the structure",
    caption: "Illustrative industrial setting",
    imageNote: "The detail and its context.",
    steps: [
      { title: "Start with the question.", body: "Tell us what you need to understand. The asset, access and operating conditions shape the inspection brief." },
      { title: "Keep the context in view.", body: "Agree the areas to cover and the details to document, from the wider structure to the surface in question." },
      { title: "Make the record useful.", body: "Define a visual record for your team’s maintenance discussions and further investigation." },
    ],
    action: "Explore inspection applications",
  },
} as const;
