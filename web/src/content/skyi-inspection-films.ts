// Owner-supplied media, reviewed 29 October 2026. No client or result attribution.
export type InspectionFilm = {
  id: string;
  title: string;
  label: string;
  duration: string;
  src: string;
  poster: string;
  width: number;
  height: number;
  description: string;
};

export const internalFootageHref = "/services/internal-inspections/#inspection-films";

export const internalFilms: readonly InspectionFilm[] = [
  {
    id: "internal-view", title: "See what the camera sees.", label: "The inspection view", duration: "0:50",
    src: "/videos/internal-inspection.mp4", poster: "/images/skyi/films/internal-view.jpg", width: 1280, height: 720,
    description: "Move along industrial interior surfaces and circular openings, then follow closer views of their surrounding detail. This is the camera’s view inside the structure.",
  },
  {
    id: "downward-view", title: "Follow the flight.", label: "The flight view", duration: "1:01",
    src: "/videos/downward-inspection.mp4", poster: "/images/skyi/films/downward-view.jpg", width: 1280, height: 720,
    description: "Look through the aircraft’s protective cage as the viewpoint moves through an industrial interior, past vertical members, platforms and openings. The cage stays in the foreground throughout the journey.",
  },
];

export const externalFilm: InspectionFilm = {
  id: "external-operator", title: "The operator’s view.", label: "External inspection footage", duration: "1:26",
  src: "/videos/external-operator-inspection.mp4", poster: "/images/skyi/films/external-operator.jpg", width: 1152, height: 720,
  description: "Follow a close approach along the outside of an industrial structure. A probe is visible above the camera view; the recorded operator display includes a measurement graph and a coloured mapping inset. The flight continues past ladders, steelwork and platforms.",
};
