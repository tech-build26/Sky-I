// Scope: owner brief, 26 October 2026; brochure application review in findings.md.
// Platform design only: flyability.com/elios-3, checked 26 October 2026.
// Images are temporary generated illustrations, never inspection evidence.
export const internalInspectionHref = "/services/internal-inspections/";
export const internalEnquiryHref = "/contact/?service=internal-inspections#contact";

export const internalInspections = {
  title: "Internal Drone Inspections | Elios 3 | Sky I",
  description: "Explore internal drone inspections with Sky I and the Elios 3. Views inside tanks, silos, boilers and ducting, with visual documentation scoped to your asset.",
  introduction: "Meet the Elios 3. A caged inspection drone for closer views inside tanks, boilers and enclosed industrial spaces.",
  features: [
    { title: "A protective cage", body: "A distinctive cage surrounds the aircraft for close inspection in confined surroundings." },
    { title: "Built for the interior", body: "Designed for flight where satellite positioning is unavailable, with onboard lighting to bring surfaces into view." },
    { title: "Your question comes first", body: "We agree the access, conditions and views needed before defining the inspection." },
  ],
  applications: [
    { id: "tanks", title: "Tanks & silos", label: "Inside the vessel", image: "/images/skyi/internal-tank-illustration-20261026.png", alt: "Generated illustration of the curved steel walls and roof ribs inside an empty industrial tank", heading: "See the surfaces within.", body: "Look at internal walls, joints and areas of visible deterioration. Agree the surfaces and obstructions to document before planning closer investigation.", areas: ["Storage tank interiors", "Silo walls & connections", "Reservoir interiors"], drawing: "tank" },
    { id: "boilers", title: "Boilers & furnaces", label: "Inside the process", image: "/images/skyi/internal-boiler-illustration-20261026.png", alt: "Generated illustration of tube banks inside a shut-down industrial boiler furnace", heading: "Follow the detail, deeper inside.", body: "Bring furnace walls, elements and boiler internals into view. The inspection brief identifies the components of concern and the conditions needed to examine them.", areas: ["Furnace walls & elements", "Burners & wall blowers", "Vacuum furnaces"], drawing: "boiler" },
    { id: "ducting", title: "Ducting & enclosed spaces", label: "Beyond the opening", image: "/images/skyi/internal-duct-illustration-20261026.png", alt: "Generated illustration looking along an enclosed industrial steel duct with structural ribs", heading: "Look beyond the access point.", body: "Explore the sections of enclosed ducting and process spaces that need a closer look. Openings, internal geometry and operating conditions shape what can be covered.", areas: ["Back-pass ducting", "Enclosed process spaces", "Internal connections"], drawing: "duct" },
  ],
  outputs: [
    { title: "The views you need", body: "Photographs and video of the agreed surfaces, components and areas of concern." },
    { title: "The context to use them", body: "Asset references, inspection coverage and observations in the handover format agreed with your team." },
    { title: "A practical next step", body: "Use the visual record to brief further investigation or plan access for maintenance. Specialist measurements are scoped separately." },
  ],
  questions: [
    { question: "Can every enclosed asset be inspected by drone?", answer: "Suitability is assessed for the specific asset. Entry openings, internal geometry, obstructions, atmosphere, visibility and operating conditions all influence access and coverage. Share the asset details so the team can discuss a workable scope." },
    { question: "Does a drone inspection replace site preparation?", answer: "Site preparation remains part of planning. The relevant operating conditions, isolation, access arrangements and site controls need to be agreed before an inspection. Drone access does not make an unsuitable environment suitable." },
    { question: "What will we receive after the inspection?", answer: "The visual record, coverage and handover format are agreed in advance. Tell us who will use the material and what decision they need to make, so the inspection is scoped around useful views and asset references." },
    { question: "Can we request thermal imagery or measurements?", answer: "Discuss the information you need when briefing the team. Equipment, payload availability, measurement requirements and suitability must be confirmed for the particular inspection; the aircraft platform alone does not establish what is included." },
    { question: "What if the inspection identifies an area needing physical access?", answer: "The findings can inform a separate access or maintenance brief. Where rope access is relevant, Skyriders is our sister company. Any follow-up work is assessed and agreed as its own scope." },
  ],
} as const;
