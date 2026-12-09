// Application scope: supplied 2026 brochure, reviewed 13 October; findings.md.
// Existing authorised illustrations are context, never inspection evidence.
export const externalInspectionHref = "/services/external-inspections/";
export const externalEnquiryHref = "/contact/?service=external-inspections#contact";

export const externalInspections = {
  title: "External Drone Inspections | Roofs, Facades & Structures | Sky I",
  description: "Explore Sky I external drone inspections for roofs, facades, towers and storage assets. Plan the views, visual documentation and next steps around your site.",
  introduction: "Roofs. Facades. Elevated structures. See the outside of your asset from a different perspective, with an inspection shaped around the detail you need.",
  applications: [
    { id: "buildings", title: "Buildings & roofs", word: "The envelope.", label: "Above the everyday", image: "/images/skyi/sectors/facilities-20261014.png", alt: "Illustration of a commercial building with roof equipment, cladding and glazed exterior surfaces", drawing: "building", heading: "Follow the building’s outer skin.", body: "Bring roof surfaces, exterior connections and areas of visible deterioration into view. Identify the elevations and details your team needs to examine.", areas: ["Roofing & roof edges", "Facades & cladding", "Exterior connections"] },
    { id: "towers", title: "Towers & stacks", word: "The elevation.", label: "A view at height", image: "/images/skyi/inspection-infrastructure.png", alt: "Illustrative industrial exterior with a cooling tower and elevated pipework", drawing: "tower", heading: "See beyond the ground-level view.", body: "Discuss the high-level surfaces, cladding or lagging that need closer examination. The site, structure and available viewpoints define the inspection coverage.", areas: ["Cooling towers", "Smoke & flare stacks", "Cladding & lagging"] },
    { id: "storage", title: "Tanks & storage assets", word: "The surface.", label: "Around the asset", image: "/images/skyi/sectors/petroleum-20261014.png", alt: "Illustration of industrial storage tanks with external steel walls, stairs and roof rails", drawing: "tank", heading: "Put exterior condition in context.", body: "Document the agreed external surfaces of tanks, silos and reservoirs. Connect close views of the areas of concern with their position on the wider asset.", areas: ["Tank & silo exteriors", "Reservoirs & dam walls", "Visible surface condition"] },
  ],
  outputs: [
    { title: "The wider view", body: "Understand where the area sits on the asset. Agree the elevations, surfaces and coverage to document." },
    { title: "The closer detail", body: "Photographs or video of the agreed areas of concern, with the viewpoints and practical limits defined for your site." },
    { title: "The useful record", body: "Asset references and a handover format your maintenance or engineering team can use to brief the next step." },
  ],
  planning: [
    { title: "Start with the question.", body: "Share the site location, asset and condition you need to understand. Existing photographs or drawings help define the area of interest." },
    { title: "Agree the conditions.", body: "Work through access, nearby activity, obstructions, weather and site controls. Equipment and inspection suitability are confirmed for the brief." },
    { title: "Define the handover.", body: "Tell us who will use the material and what decision comes next. Agree the views, references and documentation before the inspection." },
  ],
  questions: [
    { question: "Which external assets can we discuss?", answer: "Building exteriors, roofing, towers, stacks, tanks, silos, reservoirs and dam walls are starting points. Share your particular asset and the area of concern so the team can assess suitability, access and useful coverage." },
    { question: "Can an inspection go ahead in any conditions?", answer: "The site and conditions are assessed before work is scheduled. Weather, visibility, obstacles, nearby operations and the necessary site arrangements can affect whether the proposed inspection is workable." },
    { question: "Is thermal imagery included?", answer: "Thermal imagery is a separate requirement to discuss in the brief. Suitability, equipment, operating conditions and the information needed must be confirmed for the asset; a visual inspection does not automatically include thermal capture or specialist measurements." },
    { question: "Does a visual inspection replace physical testing?", answer: "Visual documentation can help direct closer investigation. It does not automatically establish hidden condition, material thickness or structural integrity. Any specialist testing, engineering assessment or physical access is scoped separately." },
    { question: "What should we send with an enquiry?", answer: "Start with the site location, asset type, surfaces of concern and the decision you need to make. Add access constraints, operating activity and any existing photographs or drawings. We can then work through the proposed views and handover." },
  ],
} as const;
