import { clamp, damp, smooth, wander, gimbalTarget } from "./external-flight-math";
import type { DronePose, createExternalRenderer } from "./external-drone-renderer";
import { expectPhantom } from "./phantom-handoff";

type Renderer = Awaited<ReturnType<typeof createExternalRenderer>>;
type RendererModule = { createExternalRenderer: typeof createExternalRenderer };

// The shared reveal owner starts/stops this clock. Three has no separate loop.
export function createExternalFlight(root: HTMLElement, loadRenderer: () => Promise<RendererModule> = () => import("./external-drone-renderer")) {
  const aircraft = root.querySelector<HTMLElement>("[data-external-aircraft]");
  const placeholder = aircraft?.querySelector<HTMLCanvasElement>("canvas");
  const slot = root.querySelector<HTMLElement>("[data-external-slot]");
  const main = root.querySelector<HTMLElement>("main");
  const opening = root.querySelector<HTMLElement>("#opening");
  const button = root.querySelector<HTMLButtonElement>("[data-external-pause]");
  if (!aircraft || !placeholder || !slot || !main || !opening || !button) return;
  let canvas = placeholder;
  let releaseRenderer: (() => void) | undefined;
  const fine = matchMedia("(hover:hover) and (pointer:fine)");
  let renderer: Renderer | undefined;
  let disposed = false, blocked = false, manual = false, unavailable = false;
  let frame = 0, measureFrame = 0, last = 0, clock = 0, previousScroll = window.scrollY, velocity = 0;
  let pointer: { x: number; y: number; updatedAt: number } | undefined;
  let width = innerWidth, height = innerHeight, header = 104;
  let home = { x: 0, y: 0, width: 0 }, heroBottom = 0, end = 0;
  let homeLookX = width / 2;
  let spaces: { top: number; bottom: number; x: number; room: number; lookX: number; surfaceY?: number }[] = [];
  let current: DronePose | undefined;

  const schedule = () => { if (!disposed && renderer && !blocked && !frame) frame = requestAnimationFrame(tick); };
  const resetClock = () => { last = 0; previousScroll = window.scrollY; velocity = 0; };
  const measure = () => {
    measureFrame = 0;
    width = innerWidth; height = innerHeight;
    header = root.querySelector("header")?.getBoundingClientRect().height || (width < 768 ? 85 : 104);
    const scroll = window.scrollY, rect = slot.getBoundingClientRect();
    home = { x: rect.left + rect.width / 2, y: rect.top + scroll + rect.height / 2, width: rect.width };
    heroBottom = opening.getBoundingClientRect().bottom + scroll;
    end = main.getBoundingClientRect().bottom + scroll;
    // Derive free space from the actual reading columns, including open disclosures.
    // There are no authored flight poses, arrival stops or scroll locks.
    spaces = Array.from(main.querySelectorAll<HTMLElement>("section > [data-external-reading]")).flatMap(node => {
      const r = node.getBoundingClientRect();
      // Full-width scenes have a specific reading column; closed disclosures
      // contribute no look target. Plain sections use their reading container.
      const copy = Array.from(node.querySelectorAll<HTMLElement>("[data-external-look]"))
        .map(element => element.getBoundingClientRect()).find(rect => rect.width > 0 && rect.height > 0);
      const lookX = copy ? copy.left + copy.width / 2 : (r.left + r.right) / 2;
      const surfaces = width >= 1024 ? Array.from(node.querySelectorAll<HTMLElement>("[data-external-airspace]")) : [];
      const surface = surfaces.map(element => element.getBoundingClientRect()).find(rect => rect.width > 0 && rect.height > 0);
      if (surface) return [{ top: r.top + scroll, bottom: r.bottom + scroll, x: surface.left + surface.width / 2, room: surface.width, lookX, surfaceY: surface.top + scroll + surface.height / 2 }];
      // A collapsed explorer contributes no flight surface, rather than shrinking
      // the aircraft to the full-width section's narrow outer gutter.
      if (surfaces.length) return [];
      const left = r.left, right = Math.max(0, width - r.right - (width >= 1024 ? 90 : 0)), room = Math.max(left, right);
      return [{ top: r.top + scroll, bottom: r.bottom + scroll, x: left > right ? left / 2 : r.right + right / 2, room, lookX }];
    });
    homeLookX = spaces[0]?.lookX ?? width / 2;
    renderer?.resize(width, height);
    schedule();
  };
  const resize = () => { if (!disposed && !measureFrame) measureFrame = requestAnimationFrame(measure); };
  const tick = (now: number) => {
    frame = 0;
    if (disposed || !renderer || blocked) return;
    const dt = last ? Math.min((now - last) / 1000, .05) : 1 / 60;
    last = now;
    const scroll = window.scrollY, delta = scroll - previousScroll;
    previousScroll = scroll;
    velocity = damp(velocity, clamp(delta / Math.max(dt, .001), -2200, 2200), 4, dt);
    const mobile = width < 768, short = height < 540;
    const transition = short ? 0 : smooth((scroll - Math.max(0, home.y - header - home.width * .6)) / Math.max(140, home.width * .6));
    const fade = short ? 1 - smooth((scroll - heroBottom + 160) / 160) : 1 - smooth((scroll - end + height) / (height * .25));
    const visible = scroll < end - header && fade > .001;
    if (visible && !manual) clock += dt;
    const drift = wander(clock);
    let cruiseY = mobile ? header + 60 : height * .49 + drift.y * Math.min(height * .1, 75);
    let cruiseX = width * (.5 + Math.sin(clock * .22 + scroll * .0012) * .22), room = width * .35;
    let cruiseLookX = width / 2;
    if (!mobile && spaces.length) {
      let weight = 0, totalX = 0, totalRoom = 0, totalY = 0, totalLookX = 0;
      for (const space of spaces) {
        const distance = Math.max(space.top - scroll - cruiseY, scroll + cruiseY - space.bottom, 0);
        const influence = Math.exp(-(Math.min(distance / 145, 20) ** 2));
        weight += influence; totalX += space.x * influence; totalRoom += space.room * influence;
        totalLookX += space.lookX * influence;
        const surfaceInset = Math.min(space.room * .86, 480) * .4;
        const surfaceY = space.surfaceY === undefined ? cruiseY : clamp(space.surfaceY - scroll + drift.y * 34, header + surfaceInset, height - surfaceInset - 24);
        totalY += surfaceY * influence;
      }
      if (weight > .00001) { cruiseX = totalX / weight; room = totalRoom / weight; cruiseY = totalY / weight; cruiseLookX = totalLookX / weight; }
      cruiseX += drift.x * Math.min(42, room * .075);
    }
    const cruiseSize = mobile ? Math.min(width * .43, 175) : Math.min(room * .86, 480);
    cruiseX = clamp(cruiseX, cruiseSize * .54 + 14, width - cruiseSize * .58 - (width < 1024 ? 14 : 90));
    const x = home.x * (1 - transition) + cruiseX * transition + drift.x * 10 * (1 - transition);
    const baseY = (home.y - scroll) * (1 - transition) + cruiseY * transition - clamp(velocity * .009, -18, 18);
    // Give active mouse input the full turn range, then return to the copy.
    // Use this existing clock instead of adding a timeout or animation owner.
    const pointerWeight = pointer && !manual ? 1 - smooth((now - pointer.updatedAt - 900) / 900) : 0;
    const cursorX = pointer ? clamp((pointer.x - width / 2) / (width / 2), -1, 1) * pointerWeight : 0;
    const cursorY = pointer ? clamp((pointer.y - height / 2) / (height / 2), -1, 1) * pointerWeight : 0;
    const proximity = pointer ? smooth(1 - Math.hypot(pointer.x - x, pointer.y - baseY) / (cruiseSize * .9)) * pointerWeight : 0;
    const y = baseY - proximity * 10;
    const aim = pointer ? gimbalTarget(pointer.x, pointer.y, x, y, width, height) : { yaw: 0, pitch: 0 };
    const lookX = homeLookX * (1 - transition) + cruiseLookX * transition;
    const readingYaw = mobile ? 0 : clamp(Math.atan2(lookX - (current?.x ?? x), width * .65), -.7, .7);
    const horizontal = current ? clamp((x - current.x) / width, -.2, .2) : 0;
    const target: DronePose = {
      x, y, size: (home.width * (1 - transition) + cruiseSize * transition) * (1 + proximity * .045),
      roll: -horizontal * .5 + drift.x * .025 - cursorX * .075,
      bodyYaw: readingYaw * (1 - pointerWeight) + aim.yaw / 12 * .95 * pointerWeight + drift.x * .04 + horizontal * .6,
      pitch: .28 + drift.y * .035 + cursorY * .15,
      yaw: readingYaw * .2 * (1 - pointerWeight) + aim.yaw * Math.PI / 180 * 3.3 * pointerWeight,
      cameraPitch: -aim.pitch * Math.PI / 180 * 3.2 * pointerWeight,
      time: clock, opacity: visible ? fade : 0,
    };
    if (!current) current = target;
    else {
      for (const key of ["x", "y", "size", "roll", "bodyYaw", "pitch", "yaw", "cameraPitch"] as const) {
        current[key] = damp(current[key], target[key], key === "yaw" || key === "cameraPitch" ? 11 : key === "x" ? 4.5 : 7, dt);
      }
      current.time = clock; current.opacity = target.opacity;
    }
    try { renderer.draw(current); } catch { fallback(); return; }
    root.dataset.externalEnhanced = "true"; button.hidden = false;
    root.style.setProperty("--external-band", mobile && !short ? String(transition * fade) : "0");
    root.dataset.externalFlight = manual ? "paused" : visible ? "flying" : "offscreen";
    if (visible && !manual || Math.abs(delta) > .1) schedule();
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || !fine.matches || manual || document.activeElement?.matches(":focus-visible")) return;
    pointer = { x: event.clientX, y: event.clientY, updatedAt: performance.now() }; schedule();
  };
  const clear = () => { pointer = undefined; schedule(); };
  const pause = () => {
    manual = !manual; button.textContent = manual ? "Resume drone motion" : "Pause drone motion";
    button.setAttribute("aria-pressed", String(manual)); pointer = undefined; resetClock(); schedule();
  };
  const fallback = () => {
    unavailable = true;
    cancelAnimationFrame(frame); cancelAnimationFrame(measureFrame); frame = 0; measureFrame = 0;
    const previous = renderer;
    renderer = undefined;
    if (releaseRenderer) {
      const release = releaseRenderer;
      releaseRenderer = undefined;
      release();
    } else previous?.dispose();
    delete root.dataset.externalEnhanced; delete root.dataset.externalFlight;
    root.style.removeProperty("--external-band"); button.hidden = true;
  };
  const observer = new ResizeObserver(resize);
  observer.observe(main); observer.observe(slot);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", resize); window.addEventListener("pageshow", resize); window.addEventListener("blur", clear);
  root.addEventListener("pointermove", move, { passive: true }); root.addEventListener("pointerleave", clear);
  root.addEventListener("focusin", clear); root.addEventListener("toggle", resize, true);
  button.addEventListener("click", pause); canvas.addEventListener("webglcontextlost", fallback);
  const activateRenderer = (loaded: Renderer) => {
    if (disposed || unavailable) { loaded.dispose(); return; }
    try {
      renderer = loaded;
      measure(); resetClock();
      cancelAnimationFrame(frame); frame = 0;
      // Render successfully before replacing the supplied Phantom reference.
      if (!blocked) tick(performance.now());
    } catch { fallback(); }
  };
  const createRenderer = () => {
    loadRenderer().then(async module => {
      if (!disposed && !unavailable) activateRenderer(await module.createExternalRenderer(canvas));
    }).catch(fallback);
  };
  const cancelHandoff = expectPhantom(phantom => {
    if (!phantom) { createRenderer(); return; }
    canvas.removeEventListener("webglcontextlost", fallback);
    placeholder.style.display = "none";
    placeholder.removeAttribute("data-external-rig");
    canvas = phantom.canvas;
    canvas.className = placeholder.className;
    canvas.dataset.externalRig = "";
    aircraft.append(canvas);
    canvas.addEventListener("webglcontextlost", fallback);
    releaseRenderer = phantom.dispose;
    activateRenderer(phantom.renderer);
  });
  if (!cancelHandoff) createRenderer();
  return {
    sync(suspended: boolean) {
      blocked = suspended; cancelAnimationFrame(frame); frame = 0; resetClock(); pointer = undefined;
      if (suspended) root.dataset.externalFlight = "suspended"; else resize();
    },
    destroy() {
      disposed = true; observer.disconnect(); cancelAnimationFrame(measureFrame);
      cancelHandoff?.();
      canvas.removeEventListener("webglcontextlost", fallback); fallback();
      window.removeEventListener("scroll", schedule); window.removeEventListener("resize", resize); window.removeEventListener("pageshow", resize); window.removeEventListener("blur", clear);
      root.removeEventListener("pointermove", move); root.removeEventListener("pointerleave", clear); root.removeEventListener("focusin", clear); root.removeEventListener("toggle", resize, true); button.removeEventListener("click", pause);
      button.textContent = "Pause drone motion"; button.setAttribute("aria-pressed", "false");
    },
  };
}
