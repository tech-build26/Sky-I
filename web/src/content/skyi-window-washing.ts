// Owner-confirmed service. No model, pressure, treatment or performance inferred.
export const windowWashingHref = "/services/window-washing/";
export const windowWashingEnquiryHref = "/contact/?service=window-washing#contact";
export const windowWashing = {
  title: "Drone Window Washing | Glazing & Building Exteriors | Sky I",
  description: "Discuss drone window washing with Sky I. Start with your building, exterior glazing and cleaning requirements, then agree a site-specific approach.",
  image: "/images/skyi/window-washing-cinematic-20261006.webp",
  enquiry: {
    image: "/images/skyi/about-facade-20261013.png",
    description: "The location. The glass. The cleaning requirement.",
    invitation: "Bring us the starting point — we’ll take it from there.",
    notes: [
      ["Commercial &", "high-rise buildings"],
      ["Glazing, frames &", "facade details"],
      ["An approach shaped", "around your building"],
    ],
  },
  considerations: [
    { id: "surface", word: "Surface.", label: "The material", title: "Read the glass.", body: "A glazed facade is more than a sheet of glass. Frames, joints, coatings and existing condition shape the cleaning brief. Bring the care instructions and show us where attention is needed.", prompt: "What belongs in the brief?", note: "Glazing type · Frames & joints · Coatings & care", drawing: "Glazing and facade details", takeaway: "The surface sets the starting point." },
    { id: "ground", word: "Context.", label: "The surroundings", title: "Look around.", body: "Follow the elevation down to the entrance, the walkway and the space people use. Access, nearby activity, water and drainage arrangements belong in the conversation alongside the glass.", prompt: "What happens around the building?", note: "Entrances & routes · Working area · Water & drainage", drawing: "Building use and the working area", takeaway: "The space below shapes the work above." },
    { id: "plan", word: "Approach.", label: "The whole picture", title: "Bring it together.", body: "Put the surface and setting into one brief. Agree what needs cleaning, then work through equipment, method, weather and timing with the team. The approach is confirmed for your building.", prompt: "What needs to be agreed?", note: "Coverage · Equipment & method · Timing", drawing: "Coverage and a proposed sequence", takeaway: "One building. One considered brief." },
  ],
  brief: [
    { name: "glazing", label: "Surface to discuss", options: ["Exterior windows", "Glazed facades", "Mixed exterior surfaces"] },
    { name: "surroundings", label: "Building setting", options: ["An occupied building", "A managed commercial site", "A site with restricted access"] },
    { name: "frequency", label: "Cleaning requirement", options: ["A one-off clean", "A recurring cleaning plan", "Advice on the right approach"] },
  ],
  questions: [
    { question: "Is drone washing suitable for every building?", answer: "Suitability is assessed for the building and the proposed work. Glazing, coatings, facade details, height, obstructions, ground access and surrounding activity all inform the approach. Share photographs and the cleaning requirement so the team can discuss the practical options." },
    { question: "Can the building remain in use?", answer: "Tell us about entrances, occupied areas, public routes and operating hours. The working area and any arrangements for people or nearby operations need to be agreed before work is scheduled." },
    { question: "What cleaning method and water supply are used?", answer: "The method, equipment, water arrangements and any products are confirmed against the surface and site requirements. Include known coatings, manufacturer care instructions and water or drainage constraints in the brief." },
    { question: "Can we discuss recurring window cleaning?", answer: "Yes. Share the building, cleaning priorities and preferred frequency. The team can discuss a proposed schedule once suitability, coverage and site arrangements have been assessed." },
    { question: "What should we send first?", answer: "Start with the site location, approximate building height, photographs of the elevations and the surfaces that need attention. Add building-use hours, access restrictions, water arrangements and preferred timing where known." },
  ],
} as const;

// Accept only the native worksheet's known choices when seeding Contact.
export function getWindowWashingBrief(params: URLSearchParams) {
  if (params.get("service") !== "window-washing") return "";
  const values = windowWashing.brief.map(group => group.options.find(option => option === params.get(group.name)));
  if (!values.every(Boolean)) return "";
  return `Window washing enquiry\nSurface: ${values[0]}\nBuilding setting: ${values[1]}\nRequirement: ${values[2]}\n\nSite location:\nApproximate building height:\nAccess / water arrangements:\nPreferred timing:`;
}
