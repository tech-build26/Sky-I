// Profile page 8 supports indoor/outdoor, photo/video and thermal applications.
// Site planning questions are editorial guidance, not a safety certification.
export const skyIPlanning = [
  { name: "view", label: "Where do you need a view?", description: "Choose the location that best matches your inspection needs.", options: ["Inside an asset", "Outside a structure", "Let’s establish it"], notes: ["Tell us the entry points, internal dimensions and area of concern.", "Identify the structure, surrounding activity and surfaces to examine.", "A site description or existing photographs are a useful starting point."] },
  { name: "conditions", label: "What are the site conditions?", description: "Tell us the operational context.", options: ["In operation", "Planned downtime", "To be confirmed"], notes: ["Share the operating conditions and any limits on access. Suitability needs assessment.", "Share the available inspection window and the site’s access requirements.", "The team can discuss the information needed to scope the work."] },
  { name: "evidence", label: "What will help your next decision?", description: "Define the details and wider views your team needs to review.", options: ["Photographs", "Video", "Discuss thermal"], notes: ["Define the details and wider views your team needs to review.", "Describe the area or route you need recorded and how you intend to use it.", "Thermal suitability and available equipment are agreed for the specific brief."] },
] as const;

// Only predefined choices cross page boundaries; no free text in these URLs.
export function getInspectionPlanningBrief(params: URLSearchParams) {
  const selected = skyIPlanning.map(group => group.options.find(option => option === params.get(group.name)));
  if (!selected.every(Boolean)) return "";
  return `Inspection area: ${selected[0]}\nSite conditions: ${selected[1]}\nEvidence to discuss: ${selected[2]}\n\nSite / asset:\nArea of concern:\nPreferred timing:`;
}
