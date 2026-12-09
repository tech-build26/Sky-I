import { externalInspectionHref } from "./skyi-external-inspections";
import { internalInspectionHref } from "./skyi-internal-inspections";

export const sectorsHref = "/sectors/";

// Application examples from the supplied company profile and the official
// drone-inspection inventory. See docs/research/findings.md for scope and sources.
export const skyISectors = {
  title: "Industrial Drone Inspections by Sector | Sky I",
  description: "Explore Sky I drone inspections for power generation, mining and petroleum assets in South Africa, and what to confirm about site isolation before a flight.",
  industries: [
    {
      id: "power-generation",
      number: "01",
      title: "Power generation",
      label: "Boilers, ducting & stacks",
      description: "During a planned outage, a visual flight can document agreed areas of furnace walls, burner banks and back-pass ducting. Exterior views can give the maintenance team a closer look at elevated surfaces on stacks and cooling towers.",
      brief: "Share the unit, the areas you need to see and the available outage window.",
      image: {
        src: "/images/skyi/sectors/power-20261014.png",
        alt: "Boiler hall with tall tube banks and elevated ductwork",
        caption: "Boiler hall",
        position: "50% 50%",
      },
      services: [
        { href: internalInspectionHref, label: "Internal inspections" },
        { href: externalInspectionHref, label: "External inspections" },
      ],
    },
    {
      id: "mining",
      number: "02",
      title: "Mining",
      label: "Silos, shafts & processing structures",
      description: "Inside a silo or access shaft, footage can show visible build-up or wear in agreed areas. Outside, aerial views can place elevated steelwork and conveyor structures in context for the maintenance team.",
      brief: "Identify the part of the plant, the areas of concern and any restrictions around operating equipment.",
      image: {
        src: "/images/skyi/sectors/mining-20261014.png",
        alt: "Mine processing silo beside a conveyor tower and steel access structure",
        caption: "Mine processing plant",
        position: "60% 45%",
      },
      services: [
        { href: internalInspectionHref, label: "Internal inspections" },
        { href: externalInspectionHref, label: "External inspections" },
      ],
    },
    {
      id: "petroleum",
      number: "03",
      title: "Petroleum",
      label: "Storage tanks & flare stacks",
      description: "External footage can put close views of tank shells, roof fittings and flare structures in context. For a prepared tank, an internal visual inspection can document agreed surfaces and details where site conditions permit a flight.",
      brief: "Share the tank type, current or previous contents, target surfaces and site restrictions.",
      image: {
        src: "/images/skyi/sectors/petroleum-20261014.png",
        alt: "Industrial storage tanks with external access stairs and roof rails",
        caption: "Bulk storage terminal",
        position: "62% 48%",
      },
      services: [
        { href: externalInspectionHref, label: "External inspections" },
        { href: internalInspectionHref, label: "Internal inspections" },
      ],
    },
  ],
  isolation: {
    id: "isolation",
    number: "04",
    title: "Isolation",
    label: "Before the flight",
    description: "Isolation is part of preparing an asset for inspection. The site’s authorised team determines and verifies the required isolation. Sky I uses the confirmed site conditions to assess whether a drone inspection is suitable.",
    discussion: [
      { title: "Asset and operating status", description: "Which equipment is in scope, and what nearby systems remain in operation?" },
      { title: "Site requirements", description: "What isolation, permits and atmosphere checks does the site require?" },
      { title: "Handover and changes", description: "Who confirms readiness, and how will the flight team be told if conditions change?" },
    ],
  },
} as const;

export type SkyIIndustry = (typeof skyISectors.industries)[number];
