// Editorial overview drawn from the two owner-supplied internal inspection
// assessments (24 pages each), reviewed 30 October 2026. Source mapping and
// unresolved document issues: docs/design/skyi-safety-20261030/source-review.md.
// These are planning considerations, not a current approved operating procedure.
export const safetyHref = "/safety/";

export const skyISafety = {
  title: "Safety & Preparation | Sky I Drone Inspections",
  description: "Explore the people, site conditions, equipment limits and preparation considered when planning a Sky I drone inspection. Discuss your site-specific requirements.",
  image: "/images/skyi/safety-threshold-20261030.webp",
  closingImage: "/images/skyi/safety-site-background-20261030.webp",
  preparationImage: "/images/skyi/safety-preparation-background-20261030.webp",
  topics: [
    {
      id: "people", label: "People", title: "The people around the flight.",
      question: "Who shares this space?",
      hazards: "Open hatches, work at height, falling material, moving equipment and other trades can affect the team before the aircraft takes off.",
      controls: "Agree the working area, access and escape routes, exclusion arrangements and coordination with other work. Confirm task-appropriate competence, induction and protective equipment.",
      note: "The launch position is part of the assessment.", source: "Access / people / surrounding work",
    },
    {
      id: "atmosphere", label: "Environment", title: "The conditions you cannot see.",
      question: "What is inside the space?",
      hazards: "Atmosphere, dust, heat, moisture, poor lighting and natural draughts can affect both people and equipment. An apparently empty vessel may still present serious hazards.",
      controls: "Establish the asset's contents and operating history. The site assessment determines any testing, monitoring, ventilation and access restrictions, alongside the aircraft's operating limits.",
      note: "An open hatch does not establish a suitable atmosphere.", source: "Atmosphere / temperature / visibility",
    },
    {
      id: "energy", label: "Plant", title: "Know what can still move.",
      question: "What remains connected?",
      hazards: "Electrical, mechanical, thermal or process energy, connected systems and simultaneous operations can change the conditions within an inspection area.",
      controls: "Identify relevant systems with the site authority. Agree the required isolation, verification, permits and handover before the work, including how a change in plant status will be communicated.",
      note: "An agreed boundary must also be understood by the site team.", source: "Plant status / isolation / interfaces",
    },
    {
      id: "aircraft", label: "Aircraft", title: "The aircraft has limits, too.",
      question: "Does the equipment fit the task?",
      hazards: "Protrusions, signal interruption, draughts, wet conditions, battery condition and moving propellers all belong in the flight assessment.",
      controls: "Review the route, communications, equipment condition and battery arrangements against current manufacturer instructions. Agree launch, landing, contingency and equipment-recovery arrangements before flight.",
      note: "A protective cage does not remove the need to assess collision risk.", source: "Flight route / signal / batteries",
    },
    {
      id: "response", label: "Response", title: "Plan beyond the intended flight.",
      question: "What happens if conditions change?",
      hazards: "A blocked exit, site alarm, equipment fault, fire or lost aircraft can create a new situation that the original flight plan did not cover.",
      controls: "Confirm site emergency contacts, communication, escape routes and appropriate response arrangements. Any personnel entry or aircraft retrieval needs its own assessed and authorised method.",
      note: "Retrieving an aircraft is never a reason for unplanned entry.", source: "Emergency arrangements / recovery / review",
    },
  ],
  stages: [
    { title: "Define", record: "Scope & site context", text: "Identify the asset, inspection objective, operating status and areas to be viewed. Establish who controls the site and the proposed work." },
    { title: "Coordinate", record: "Assessment & method", text: "Review the task-specific risks, proposed method, responsibilities and emergency arrangements with the relevant site and inspection personnel." },
    { title: "Verify", record: "Permissions & conditions", text: "Confirm applicable permits, isolation and any required atmosphere checks. Check access, the working area and equipment against the agreed plan." },
    { title: "Brief", record: "People & communication", text: "Discuss the actual conditions at the worksite, individual roles, communication and stop criteria. Revisit the plan when the task or conditions change." },
  ],
  stopReasons: [
    { title: "The environment changes", text: "Unexpected atmosphere, heat, water, draughts or plant activity." },
    { title: "A control is missing", text: "An unresolved permission, isolation, exclusion or access requirement." },
    { title: "Equipment raises a concern", text: "An aircraft, battery, communication or control issue." },
    { title: "The area is no longer clear", text: "Someone enters the working zone, or an escape route is obstructed." },
  ],
} as const;

export type SafetyTopic = (typeof skyISafety.topics)[number]["id"];
