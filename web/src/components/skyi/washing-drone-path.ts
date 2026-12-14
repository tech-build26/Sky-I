import { clamp, smooth } from "./external-flight-math";

type FlightPoint = { scroll: number; x: number; y: number; size: number; facing: number };
const mix = (from: number, to: number, progress: number) => from + (to - from) * progress;

// Measure the stationary layout once. The animated text and the aircraft's
// previous frame must never decide which side of a section to fly on.
export function measureWashingPath(main: HTMLElement, exhibit: HTMLElement, width: number, height: number,
  header: number, right: number, scroll: number) {
  const compact = width < 768;
  const box = (selector: string) => {
    const rect = main.querySelector(selector)!.getBoundingClientRect();
    return { left: rect.left, top: rect.top + scroll, height: rect.height, bottom: rect.bottom + scroll };
  };
  const hero = exhibit.getBoundingClientRect();
  const facade = box('[data-washing-airspace="facade"]');
  const study = box("#washing-building-study");
  const brief = box("#washing-brief [data-washing-route-column]");
  const questions = box('[data-washing-airspace="questions"]');
  const enquiry = box("#washing-enquiry [data-washing-route-column]");
  const end = main.getBoundingClientRect().bottom + scroll;
  const space = Math.max(1, height - header);
  const level = (fraction: number) => header + space * fraction;
  const points: FlightPoint[] = [];
  function add(at: number, x: number, y: number, size: number, facing: number) {
    size = Math.min(size, space * 1.32, right - 12);
    const radius = size * .30 + 6;
    points.push({
      scroll: Math.max(at, (points.at(-1)?.scroll ?? -80) + 80),
      x: clamp(x, size / 2 + 3, right - size / 2 - 6),
      y: clamp(y, header + radius, height - radius), size, facing,
    });
  }
  function lane(docY: number, fraction: number, edge = study.left) {
    const size = Math.min(edge - (compact ? 8 : 24), 460);
    add(docY - level(fraction), edge * .49, level(fraction), size, .48);
  }

  const home = hero.top + scroll + hero.height / 2;
  const homeSize = compact ? hero.width * .93 : Math.min(hero.width, (right - width * .52) * .94);
  const start = compact ? Math.max(0, home - level(.62)) : 0;
  const homeX = compact ? hero.left + hero.width / 2 : (width * .52 + right) / 2;
  add(start, homeX, compact ? home - start : Math.min(home, level(.58)), homeSize, -.38);

  if (compact) {
    const meta = box('[data-washing-airspace="meta"]');
    lane(meta.top - 125, .36);
    lane(facade.top + 55, .53);
    add(facade.top + 156 - level(.42), study.left * .63, level(.42), study.left * 1.04, .14);
    lane(facade.top + 256, .31);
  } else {
    // Start the crossing low in the viewport, then rise over the façade.
    // This gives the turn more scroll distance without crossing the captions.
    const size = clamp(width * .205, 170, 410);
    add(facade.top - 310 - level(.48), right - size * .56, level(.48), size, -.52);
    add(facade.top + 54 - level(.68), right - size * .56, level(.68), size, -.52);
    lane(facade.bottom - 125, .30);
  }

  lane(study.top + 140, .43);
  const drawing = main.querySelector('details[open] [data-washing-airspace="open-study"]');
  if (drawing) {
    const rect = drawing.getBoundingClientRect();
    const center = rect.top + scroll + rect.height * .53;
    // Leave the labels inside the elevation unobscured.
    add(center - level(.52), study.left * .49, level(.52),
      Math.min(study.left - (compact ? 8 : 12), 460), .26);
  }
  lane(study.bottom - 30, .39);
  lane(brief.top + brief.height * .42, .59, brief.left);
  lane(brief.bottom - 20, .42, brief.left);
  lane(questions.top + 110, .49, questions.left);
  lane(questions.bottom - 44, .37, questions.left);
  lane(enquiry.top + 40, .46, enquiry.left);
  lane(enquiry.bottom - 70, .39, enquiry.left);
  return { points, end };
}

export function washingPathPoint(points: FlightPoint[], scroll: number) {
  const upper = points.findIndex(point => point.scroll > scroll);
  if (upper < 0) return points[points.length - 1];
  if (!upper) {
    const first = points[0];
    return { ...first, y: first.y + first.scroll - scroll };
  }
  const from = points[upper - 1];
  const to = points[upper];
  const progress = smooth((scroll - from.scroll) / (to.scroll - from.scroll));
  return {
    x: mix(from.x, to.x, progress),
    y: mix(from.y, to.y, progress),
    size: mix(from.size, to.size, progress),
    facing: mix(from.facing, to.facing, progress),
  };
}
