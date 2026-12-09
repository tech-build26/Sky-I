// Owner-directed About section, 30 October 2026. Scope and sister relationship:
// docs/research/findings.md. No founding date, awards or project totals inferred.
export const skyIAboutIdentity = {
  eyebrow: "The thinking behind the view",
  heading: "The detail matters.",
  continuation: "So does",
  emphasis: "what’s next.",
  images: {
    operator: {
      src: "/images/skyi/about-identity-operator-20261030.webp",
      alt: "Illustration of a technician preparing an Elios 3 caged inspection drone beside an industrial vessel access hatch",
    },
    interior: {
      src: "/images/skyi/about-identity-interior-20261030.webp",
      alt: "Illustration looking up at the curved steel walls, welded seams and roof supports inside an empty industrial vessel",
    },
  },
  perspectives: [
    {
      id: "history",
      label: "Our history",
      title: "A practical connection.",
      body: "Sky I’s story is connected to Skyriders: bringing a drone’s view to industrial questions, alongside the expertise to reach what needs attention.",
      points: [
        "Drone inspection for industrial interiors and exteriors.",
        "Complementary rope-access expertise through Skyriders.",
        "Each scope agreed around the needs of your site.",
      ],
    },
    {
      id: "mission",
      label: "Our mission",
      title: "Make the view useful.",
      body: "We start with the question your team needs to answer. Then we discuss the views, access and visual record that can help you plan a practical next step.",
      points: [
        "Understand the asset and the area of concern.",
        "Agree the details that need a closer look.",
        "Bring those views into your maintenance conversation.",
      ],
    },
    {
      id: "vision",
      label: "Our vision",
      title: "A clearer path forward.",
      body: "Our vision is a closer connection between what can be seen and what can be done — bringing inspection, maintenance planning and the right access expertise into the same conversation.",
      points: [
        "A clearer understanding of hard-to-reach spaces.",
        "Inspection shaped around the decisions ahead.",
        "The right expertise for the work that follows.",
      ],
    },
  ],
  action: { label: "Bring your project into view", href: "/contact/#contact" },
  scopes: [
    { title: "Inside.", detail: "Enclosed industrial spaces" },
    { title: "Outside.", detail: "Structures & surfaces" },
    { title: "In view.", detail: "A useful visual record" },
    { title: "What’s next.", detail: "A brief built around your site" },
  ],
} as const;
