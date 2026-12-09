// Installed and suspended by SkyIReveals: one lifecycle for page motion.
// Native scroll chooses a reversible pose. RAF only runs while input settles.
type Pose = { x: number; y: number; width: number; roll: number; time: number; node: HTMLElement };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const smooth = (value: number) => { const t = clamp(value, 0, 1); return t * t * (3 - 2 * t); };

export function createInspectionFlight(root: HTMLElement, onArrival?: (dock: HTMLElement) => void) {
  const journey = root.querySelector<HTMLElement>("[data-inspection-journey]");
  const aircraft = journey?.querySelector<HTMLElement>("[data-inspection-aircraft]");
  if (!journey || !aircraft) return;
  const docks = Array.from(journey.querySelectorAll<HTMLElement>("[data-inspection-dock]"));
  let poses: Pose[] = [];
  let frame = 0;
  let measureFrame = 0;
  let blocked = false;
  let compact = false;
  let entrance = performance.now();
  let pointerX = 0, pointerY = 0;
  let current: { x: number; y: number; width: number; roll: number; yaw: number } | undefined;
  let selectedChoice: HTMLDetailsElement | undefined;
  const arrived = new WeakSet<HTMLElement>();

  const settings = (present: boolean, entry = 0) => {
    poses.forEach(pose => {
      const wasNear = pose.node.dataset.inspectionProximity === "near";
      const distance = current ? Math.hypot(current.x - pose.x, current.y - (pose.y - window.scrollY)) : Infinity;
      // Hysteresis prevents the globe flickering at the edge of a landing.
      // Presence is reversible; text / record entrances still run only once.
      const near = present && entry > .12 && distance < pose.width * (wasNear ? .85 : .65);
      const proximity = near ? "near" : "away";
      const motion = near && !blocked && !document.hidden ? "running" : "paused";
      if (pose.node.dataset.inspectionProximity !== proximity) pose.node.dataset.inspectionProximity = proximity;
      if (pose.node.dataset.inspectionOrbitMotion !== motion) pose.node.dataset.inspectionOrbitMotion = motion;
      if (near && !arrived.has(pose.node)) { arrived.add(pose.node); onArrival?.(pose.node); }
    });
  };

  const targetPose = () => {
    const scroll = window.scrollY;
    let from = poses[0], to = poses[poses.length - 1];
    if (!from || !to) return;
    if (scroll <= from.time) to = from;
    else if (scroll >= to.time) from = to;
    else {
      const index = poses.findIndex(pose => pose.time > scroll);
      from = poses[index - 1]; to = poses[index];
    }
    const t = from === to ? 0 : clamp((scroll - from.time) / (to.time - from.time), 0, 1);
    const eased = smooth(t);
    const span = to.time - from.time;
    const handoff = span > 0 ? Math.min(.28, 160 / span) : 0;
    const transit = from === to ? 0 : smooth(t / handoff) * (1 - smooth((t - 1 + handoff) / handoff));
    const width = mix(from.width, to.width, eased);
    const dockX = mix(from.x, to.x, eased);
    const travelWidth = compact ? clamp(innerWidth * .16, 56, 76) : Math.min(width * .78, innerHeight * .48);
    // One continuous pose at every scroll position. Compact flight follows a
    // reserved right-hand lane, then expands back into the next artwork.
    const railX = innerWidth - 25 - travelWidth / 2;
    const arc = compact ? Math.sin(t * Math.PI * 2) * Math.min(90, innerHeight * .1) * transit : -Math.sin(t * Math.PI) * 42;
    // Linear document Y keeps the aircraft near the reading line; side/scale
    // ease between reserved docks. The first/last pose leaves in natural flow.
    return { x: compact ? mix(dockX, railX, transit) : dockX, y: mix(from.y, to.y, t) - scroll + arc, width: mix(width, travelWidth, transit), roll: mix(from.roll, to.roll, eased) + Math.sin(t * Math.PI) * (compact ? -4 : 7), transit, node: t < .5 ? from.node : to.node };
  };
  const tick = (now: number) => {
    frame = 0;
    if (blocked || document.hidden) return;
    const target = targetPose();
    const halfHeight = target ? target.width * 730 / 881 / 2 + 12 : 0;
    if (!target || target.y + halfHeight < 75 || target.y - halfHeight > innerHeight) {
      aircraft.style.visibility = "hidden";
      root.dataset.inspectionHover = "paused";
      root.dataset.inspectionFlightState = "offscreen";
      current = undefined;
      settings(false);
      return;
    }
    const arriving = clamp((now - entrance) / 1100, 0, 1);
    const entry = 1 - Math.pow(1 - arriving, 3);
    const desired = { x: target.x + pointerX + (compact ? 55 : 150) * (1 - entry), y: target.y + pointerY + 22 * (1 - entry), width: target.width * (.91 + .09 * entry), roll: target.roll - 4 * (1 - entry), yaw: pointerX * .25 };
    if (!current) current = { ...desired };
    let remaining = 0;
    (Object.keys(desired) as (keyof typeof desired)[]).forEach(key => {
      current![key] = mix(current![key], desired[key], .22);
      remaining += Math.abs(current![key] - desired[key]);
    });
    if (remaining <= .1 && arriving >= 1) current = { ...desired };
    const scale = current.width / 500;
    aircraft.style.transform = `translate3d(${current.x - 250}px,${current.y - 250 * 730 / 881}px,0) perspective(1000px) rotateY(${current.yaw}deg) rotate(${current.roll}deg) scale(${scale})`;
    aircraft.style.opacity = String(entry);
    aircraft.style.visibility = "visible";
    root.dataset.inspectionHover = "running";
    settings(true, entry);
    root.dataset.inspectionFlightState = remaining > .1 || arriving < 1 ? "moving" : "settled";
    root.dataset.inspectionFlightDock = target.node.closest("section")?.id || "";
    root.dataset.inspectionFlightPhase = target.transit > .05 ? "travelling" : "docked";
    if (remaining > .1 || arriving < 1) frame = requestAnimationFrame(tick);
  };
  const schedule = () => { if (!frame && !blocked && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => {
    measureFrame = 0;
    compact = innerWidth < 960;
    const readingLine = Math.max(180, innerHeight * .55);
    poses = docks.flatMap(node => {
      let rect = node.getBoundingClientRect();
      let horizontal = .5;
      let vertical = Number(node.dataset.flightY || ".5");
      let width = Math.min(rect.width * .84 * Number(node.dataset.flightDepth || 1), rect.height * Number(node.dataset.flightFit || ".88") * 881 / 730, innerHeight * .85, 530);
      if (!rect.width || !rect.height) return [];
      if (compact && node.closest("#inspection-spaces")) {
        const scene = journey.querySelector<HTMLElement>("[data-inspection-choice][open] figure");
        if (!scene) return [];
        // Read the layout box, not the scene's temporary entrance transform.
        // Otherwise a one-time 50px scene slide becomes a permanent flight offset.
        const parent = scene.offsetParent?.getBoundingClientRect();
        rect = { left:(parent?.left || 0) + scene.offsetLeft, top:(parent?.top || 0) + scene.offsetTop, width:scene.offsetWidth, height:scene.offsetHeight } as DOMRect;
        horizontal = .58; vertical = .45;
        width = Math.min(rect.width * .68, 400);
      }
      const y = rect.top + window.scrollY + rect.height * vertical;
      // The first pose belongs to scroll zero even when its centre is above
      // the reading line. A negative time used to send it toward dock two
      // immediately on entry, below the hero drawing and across its caption.
      return [{ x: rect.left + rect.width * horizontal, y, width, roll: Number(node.dataset.flightRoll || 0), time: Math.max(0, y - readingLine), node }];
    });
    schedule();
  };
  const resize = () => { if (!measureFrame) measureFrame = requestAnimationFrame(measure); };
  const clearPointer = () => { pointerX = 0; pointerY = 0; schedule(); };
  const pointer = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || !matchMedia("(hover:hover) and (pointer:fine)").matches || !current || document.activeElement?.matches(":focus-visible")) return;
    const bounds = journey.getBoundingClientRect();
    if (bounds.bottom <= 0 || bounds.top >= innerHeight) return;
    pointerX = clamp((event.clientX - current.x) * .025, -10, 10);
    pointerY = clamp((event.clientY - current.y) * .02, -6, 6);
    schedule();
  };
  const focus = () => {
    if (performance.now() - entrance < 1100) current = undefined;
    entrance = performance.now() - 1100; clearPointer();
  };
  const choose = (event: MouseEvent) => {
    const summary = event.target instanceof Element ? event.target.closest("summary") : null;
    const detail = summary?.parentElement;
    if (detail instanceof HTMLDetailsElement && detail.hasAttribute("data-inspection-choice")) selectedChoice = detail.open ? undefined : detail;
  };
  const toggle = (event: Event) => {
    if (!(event.target instanceof HTMLDetailsElement) || !event.target.hasAttribute("data-inspection-choice")) return;
    if (event.target === selectedChoice && event.target.open) {
      const summary = event.target.querySelector("summary");
      const header = root.querySelector("header")?.getBoundingClientRect().height || 104;
      if (summary && summary.getBoundingClientRect().top < header + 16) summary.scrollIntoView({ block:"start", behavior:"instant" });
      selectedChoice = undefined;
    }
    resize();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(journey);
  docks.forEach(node => observer.observe(node));
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", resize);
  window.addEventListener("pageshow", resize);
  window.addEventListener("blur", clearPointer);
  root.addEventListener("pointermove", pointer, { passive: true });
  root.addEventListener("pointerleave", clearPointer);
  root.addEventListener("focusin", focus);
  root.addEventListener("toggle", toggle, true);
  root.addEventListener("click", choose);
  aircraft.style.visibility = "hidden";
  measure();
  cancelAnimationFrame(frame); frame = 0;
  tick(performance.now());
  root.dataset.inspectionEnhanced = "true";
  return {
    sync(suspended: boolean) {
      blocked = suspended;
      if (suspended) {
        cancelAnimationFrame(frame); frame = 0; pointerX = 0; pointerY = 0;
        root.dataset.inspectionFlightState = "paused"; root.dataset.inspectionHover = "paused";
        docks.forEach(node => { node.dataset.inspectionOrbitMotion = "paused"; });
      }
      else resize();
    },
    destroy() {
      cancelAnimationFrame(frame); cancelAnimationFrame(measureFrame); observer.disconnect();
      window.removeEventListener("scroll", schedule); window.removeEventListener("resize", resize);
      window.removeEventListener("pageshow", resize); window.removeEventListener("blur", clearPointer);
      root.removeEventListener("pointermove", pointer); root.removeEventListener("pointerleave", clearPointer);
      root.removeEventListener("focusin", focus); root.removeEventListener("toggle", toggle, true);
      root.removeEventListener("click", choose);
      aircraft.style.removeProperty("transform"); aircraft.style.removeProperty("opacity"); aircraft.style.removeProperty("visibility");
      delete root.dataset.inspectionEnhanced; delete root.dataset.inspectionFlightState; delete root.dataset.inspectionFlightDock;
      delete root.dataset.inspectionFlightPhase;
      delete root.dataset.inspectionHover;
      docks.forEach(node => { delete node.dataset.inspectionProximity; delete node.dataset.inspectionOrbitMotion; });
    },
  };
}
