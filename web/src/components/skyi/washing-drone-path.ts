import { smooth } from "./external-flight-math";

type Box = { left: number; right: number; top: number; bottom: number; width: number; height: number };
type FlightPoint = { x: number; y: number; size: number; lookX: number; lookY: number; steering: number };

function documentBox(element: Element, scroll: number): Box {
  const { left, right, top, bottom, width, height } = element.getBoundingClientRect();
  return { left, right, top: top + scroll, bottom: bottom + scroll, width, height };
}

const mix = (from: number, to: number, progress: number) => from + (to - from) * progress;

export function measureWashingPath(main: HTMLElement, exhibit: HTMLElement, width: number, scroll: number) {
  const compact = width < 768;
  const hero = documentBox(exhibit, scroll);
  const homeX = hero.left + hero.width / 2;
  const homeY = hero.top + hero.height / 2;
  const points: FlightPoint[] = [{
    x: homeX, y: homeY, size: hero.width, lookX: compact ? homeX - hero.width * .28 : hero.left * .56,
    lookY: homeY - hero.height * .18, steering: 1,
  }];
  const columns = Array.from(main.querySelectorAll("[data-washing-route-column]"), column => documentBox(column, scroll).left);
  const margin = Math.min(...columns, width * .22);
  const carry = (y: number, lookY: number, edge = margin) => {
    points.push({ x: edge * .5, y, size: Math.min(edge - 14, 190), lookX: edge + 120, lookY, steering: .20 });
  };

  function airspace(name: string) {
    const scope = name === "open-study" ? "details[open] " : "";
    const element = main.querySelector(`${scope}[data-washing-airspace="${name}"]`);
    if (!element) return;
    const box = documentBox(element, scroll);
    if (box.width && box.height) return box;
  }

  const facade = airspace("facade");
  if (facade) points.push({
    x: facade.left + facade.width * .73, y: facade.top + facade.height * .40,
    size: Math.min(facade.width * (compact ? .58 : .36), 455),
    lookX: facade.left + facade.width * .36, lookY: facade.top + facade.height * .34, steering: 1,
  });

  const studyHeading = airspace("study-heading");
  if (studyHeading) {
    carry(studyHeading.top - 30, studyHeading.top + 24);
    carry(studyHeading.bottom + 24, studyHeading.bottom);
  }
  const study = airspace("open-study") ?? airspace("study");
  if (study) points.push({
    x: study.left + study.width * .55, y: study.top + study.height * .59,
    size: Math.min(study.width * (compact ? .61 : .75), 370),
    lookX: compact ? study.left + study.width * .30 : Math.min(width * .75, study.right + 180),
    lookY: study.top + study.height * .45, steering: .8,
  });

  const context = airspace("context-link");
  if (context) {
    carry(context.top - 36, context.top);
    carry(context.bottom + 28, context.bottom);
  }
  const brief = airspace("brief");
  if (brief) {
    carry(brief.top - 32, brief.top);
    points.push({
      x: brief.left + brief.width * .52, y: brief.top + brief.height * .53,
      size: Math.min(brief.width * 1.10, brief.height * 1.52, 250),
      lookX: brief.right + 100, lookY: brief.top + brief.height * .45, steering: .45,
    });
    carry(brief.bottom + 42, brief.bottom);
  }

  const questions = airspace("questions");
  if (questions) {
    carry(questions.top - 34, questions.top + 32, questions.left);
    carry(questions.bottom - 38, questions.bottom - 48, questions.left);
  }

  const enquiry = airspace("enquiry");
  if (enquiry) {
    carry(enquiry.top + 24, enquiry.top + Math.min(enquiry.height * .32, 220));
    if (compact) carry(enquiry.top + enquiry.height * .82, enquiry.top + enquiry.height * .65);
    else points.push({
      x: enquiry.left + enquiry.width * .87, y: enquiry.top + enquiry.height * .54,
      size: Math.min(enquiry.width * .25, 365),
      lookX: enquiry.left + enquiry.width * .53, lookY: enquiry.top + enquiry.height * .49, steering: .8,
    });
  }

  const reading = Array.from(main.querySelectorAll("[data-washing-flight-clear]"))
    .filter(element => element.matches("summary") || !element.closest("details:not([open])"))
    .map(element => documentBox(element, scroll))
    .filter(box => box.width && box.height);
  return {
    points: points.sort((a, b) => a.y - b.y),
    reading,
    end: documentBox(main, scroll).bottom,
  };
}

export function washingPathPoint(points: FlightPoint[], scroll: number, height: number): FlightPoint {
  const cruise = scroll + height * .49;
  const upper = points.findIndex(point => point.y > cruise);
  if (upper < 1) {
    const point = points[upper === 0 ? 0 : points.length - 1];
    const exitRise = height * .13;
    const y = upper === 0 ? point.y - scroll : height * .49 - exitRise * (1 - Math.exp((point.y - cruise) / exitRise));
    return { ...point, y, lookY: point.lookY - scroll };
  }
  const from = points[upper - 1];
  const to = points[upper];
  const progress = (cruise - from.y) / (to.y - from.y);
  const ease = smooth(progress);
  const arc = Math.sin(Math.PI * progress) ** 2;
  return {
    x: mix(from.x, to.x, ease),
    y: mix(from.y, to.y, progress) - scroll - arc * Math.min(40, (to.y - from.y) * .11),
    size: mix(from.size, to.size, ease),
    lookX: mix(from.lookX, to.lookX, ease),
    lookY: mix(from.lookY, to.lookY, ease) - scroll,
    steering: mix(from.steering, to.steering, ease),
  };
}

export function washingSteeringRoom(reading: Box[], x: number, y: number, size: number) {
  const halfWidth = size * .43;
  const halfHeight = size * .22;
  let room = 1;
  for (const box of reading) {
    const overlapX = Math.min(x + halfWidth, box.right + 12) - Math.max(x - halfWidth, box.left - 12);
    const overlapY = Math.min(y + halfHeight, box.bottom + 12) - Math.max(y - halfHeight, box.top - 12);
    if (overlapX > 0 && overlapY > 0) {
      room = Math.min(room, 1 - smooth(Math.min(overlapX / (size * .17), overlapY / (size * .14))));
    }
  }
  return room;
}

export function fitWashingAircraft(reading: Box[], x: number, y: number, size: number, right: number) {
  const clearance = 8;
  const halfWidth = .5;
  const halfHeight = .301; // The full 1234 × 741 canvas, including rotors.
  const laneEdge = Math.min(right / 2, 34);
  const limitAt = (center: number) => {
    let available = Math.min(size, (center - 3) / halfWidth, (right - center - 3) / halfWidth);
    for (const box of reading) {
      const across = Math.max(box.left - center, center - box.right, 0) - clearance;
      const above = Math.max(box.top - y, y - box.bottom, 0) - clearance;
      available = Math.min(available, Math.max(across / halfWidth, above / halfHeight));
    }
    return Math.max(available, 0);
  };
  const localSize = limitAt(x);
  if (localSize >= Math.min(size, 28)) return { x, size: localSize };
  // Preserve a visible path at narrow passages where the preferred centre crosses copy.
  const lanes = [laneEdge, right - laneEdge].map(center => ({ x: center, size: limitAt(center) }));
  return lanes.filter(lane => lane.size >= Math.min(size, 28))
    .sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0] ?? { x, size: localSize };
}
