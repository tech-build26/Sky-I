import type { HeroPhantom } from "./useHeroPhantom";
import { reservePhantom } from "./phantom-handoff";
import styles from "./ServiceTakeoff.module.css";

const departureMs = 460;
const arrivalMs = 420;
const flightEase = "cubic-bezier(.36,.08,.32,1)";
const gustDirections: Record<string, [number, number]> = {
  left: [-1, -.12], right: [1, -.18], northwest: [-.74, -.74], up: [.08, -1], down: [.18, 1],
};

let launching = false;

export function startServiceTakeoff(
  link: HTMLAnchorElement,
  service: string,
  navigate: () => void,
  preview: HeroPhantom | null,
) {
  if (launching) return true;
  const opening = link.closest<HTMLElement>("#opening");
  const page = opening?.closest<HTMLElement>(".sky-i-foundation");
  const artSlot = link.querySelector<HTMLElement>("[data-hero-art]");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  if (!opening || !page || !artSlot || document.hidden || reduced.matches ||
      page.dataset.menuOpen === "true" || typeof artSlot.animate !== "function") return false;

  const hero = opening;
  const source = artSlot;
  const image = source.querySelector("img");
  if (source.dataset.phantomReady !== "true" && (!image?.complete || !image.naturalWidth)) return false;
  const rect = source.getBoundingClientRect();
  if (!rect.width || !rect.height || rect.bottom < 0 || rect.top > innerHeight) return false;
  const destination = new URL(link.href).pathname;
  const compact = innerWidth < 768;
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;
  const liftX = innerWidth / 2 - originX;
  const liftY = innerHeight * .46 - originY;
  const liftScale = Math.min(innerWidth * (compact ? .72 : .42), 440) / rect.width;
  const stage = document.createElement("div");
  const curtain = document.createElement("div");
  const aircraft = document.createElement("div");
  stage.className = styles.stage;
  stage.dataset.serviceTakeoff = "departure";
  stage.setAttribute("aria-hidden", "true");
  curtain.className = styles.curtain;
  aircraft.className = styles.aircraft;
  Object.assign(aircraft.style, {
    left: `${rect.left}px`, top: `${rect.top}px`,
    width: `${rect.width}px`, height: `${rect.height}px`,
  });

  const art = source.cloneNode(true) as HTMLElement;
  art.querySelector("canvas")?.remove();
  delete art.dataset.phantomReady;
  Object.assign(art.style, { inset: "0", width: "100%", height: "100%", transform: "none", transition: "none" });
  const phantom = service === "external-inspections" && preview?.canvas.parentElement === source &&
    source.dataset.phantomReady === "true" ? preview : null;
  const transferPhantom = phantom ? reservePhantom() : undefined;
  if (phantom) {
    art.append(phantom.canvas);
    art.dataset.phantomReady = "true";
  }
  if (service === "internal-inspections") {
    for (let i = 0; i < 2; i++) {
      const fan = document.createElement("i");
      fan.className = styles.fan;
      art.append(fan);
    }
  }
  aircraft.append(art);
  stage.append(curtain, aircraft);
  document.body.append(stage);
  source.dataset.serviceLifting = "";
  hero.dataset.serviceDeparting = "";
  launching = true;

  const animations: Animation[] = [];
  const timers: number[] = [];
  const later = (work: () => void, delay: number) => { timers.push(window.setTimeout(work, delay)); };
  let frame = 0;
  let finished = false;
  let landingPage: HTMLElement | null = null;
  let arrivalTime: number | undefined;
  const start = performance.now();

  function finish() {
    cleanup(false);
  }

  function cleanup(landed: boolean) {
    if (finished) return;
    finished = true;
    launching = false;
    cancelAnimationFrame(frame);
    observer.disconnect();
    animations.forEach(animation => animation.cancel());
    timers.forEach(timer => clearTimeout(timer));
    delete source.dataset.serviceLifting;
    delete hero.dataset.serviceDeparting;
    if (landingPage) {
      delete landingPage.dataset.serviceDocking;
      landingPage.classList.remove(styles.docking);
    }
    const transferred = transferPhantom?.(landed && phantom?.canvas.parentElement === art ? phantom : null);
    if (!transferred) phantom?.dispose();
    stage.remove();
    if (source.isConnected) source.dispatchEvent(new Event("service-restore-phantom"));
    document.removeEventListener("visibilitychange", onVisibility);
    document.removeEventListener("keydown", onKey);
    document.removeEventListener("click", onOtherLink, true);
    reduced.removeEventListener("change", onVisibility);
    window.removeEventListener("resize", finish);
    window.removeEventListener("popstate", finish);
    window.removeEventListener("pagehide", finish);
  }

  function onVisibility() {
    if (document.hidden || reduced.matches) finish();
  }

  function onKey(event: KeyboardEvent) {
    if (event.key === "Escape" || event.key === "Tab") finish();
  }

  function onOtherLink(event: MouseEvent) {
    const other = event.target instanceof Element && event.target.closest("a");
    if (other && other !== link) finish();
  }

  function animate(node: HTMLElement, frames: Keyframe[], duration: number, delay = 0) {
    const animation = node.animate(frames, { duration, delay, fill: "forwards", easing: flightEase });
    animations.push(animation);
    return animation;
  }

  art.querySelectorAll<HTMLElement>(`.${styles.fan}`).forEach(fan => {
    animate(fan, [{ opacity: 0 }, { opacity: .53 }], 180);
  });

  // Measure all sources before starting the gust so distance determines its order.
  const gusts = [...hero.querySelectorAll<HTMLElement>("[data-service-gust]")];
  const shadow = link.querySelector<HTMLElement>("[data-service-shadow]");
  const header = page.querySelector<HTMLElement>("header");
  const social = page.querySelector<HTMLElement>("#skyi-social-rail");
  if (shadow) gusts.push(shadow);
  if (header) gusts.push(header);
  if (social) gusts.push(social);
  const distances = gusts.filter(node => !node.contains(source) && !source.contains(node)).map(node => {
    const bounds = node.getBoundingClientRect();
    const dx = bounds.left + bounds.width / 2 - originX;
    const dy = bounds.top + bounds.height / 2 - originY;
    const distance = Math.hypot(dx, dy);
    const delay = 30 + 115 * Math.min(1, distance / Math.hypot(innerWidth, innerHeight));
    return { node, bounds, delay, dx, dy, distance };
  });
  distances.forEach(({ node, bounds, delay, dx, dy, distance }, index) => {
    if (bounds.bottom < 0 || bounds.top > innerHeight || !bounds.width) return;
    const [preferredX, preferredY] = gustDirections[node.dataset.serviceGust || "up"] ?? gustDirections.up;
    const outwardX = distance > 1 ? dx / distance : preferredX;
    const outwardY = distance > 1 ? dy / distance : preferredY;
    // Art direction adds a sideways drift without pulling anything toward the rotor.
    const sideways = (outwardX * preferredY - outwardY * preferredX) * .42;
    const x = outwardX - outwardY * sideways;
    const y = outwardY + outwardX * sideways;
    const computed = getComputedStyle(node);
    const base = computed.transform === "none" ? "" : computed.transform;
    const [baseX = "0px", baseY = "0px"] = computed.translate && computed.translate !== "none" ? computed.translate.split(" ") : [];
    // Individual translate runs in screen axes, ahead of the vertical label's rotation.
    const drift = (pixels: number) => `calc(${baseX} + ${x * pixels}px) calc(${baseY} + ${y * pixels}px)`;
    const travel = compact ? 50 : 100;
    const roll = (index % 2 ? -1 : 1) * (8 + index % 5 * 3);
    animate(node, [
      { translate: drift(0), transform: computed.transform, opacity: computed.opacity },
      { translate: drift(16), transform: `rotate(${roll * .18}deg) ${base}`, opacity: computed.opacity, offset: .28 },
      { translate: drift(travel * .54), transform: `rotate(${roll * .7}deg) ${base}`, opacity: .58, offset: .66 },
      { translate: drift(travel), transform: `rotate(${roll}deg) ${base}`, opacity: .45 },
    ], 320, delay);
  });

  const lift = animate(aircraft, [
    { transform: "translate3d(0,0,0)" },
    { transform: "translate3d(0,-8px,0)", offset: .15 },
    { transform: `translate3d(${liftX}px,${liftY}px,0) scale(${liftScale})` },
  ], departureMs);
  const sweep = animate(curtain, [{ opacity: 0 }, { opacity: .26 }], departureMs);

  // A finite, deterministic fan of particles starts under the rotor plane.
  const count = compact ? 9 : 22;
  for (let i = 0; i < count; i++) {
    const dust = document.createElement("i");
    dust.className = styles.dust;
    const side = i % 2 ? 1 : -1;
    const size = 2 + i % 4;
    Object.assign(dust.style, {
      left: `${originX + side * (i % 7) * rect.width * .035}px`,
      top: `${originY + rect.height * (.26 + i % 5 * .035)}px`,
      width: `${size * (i % 3 ? 1 : 2)}px`, height: `${size}px`,
    });
    stage.insertBefore(dust, aircraft);
    animate(dust, [
      { transform: "translate(0, 6px) scale(.55)", opacity: 0 },
      { transform: `translate(${side * 32}px, 19px) scale(1)`, opacity: .36, offset: .31 },
      { transform: `translate(${side * ((compact ? 90 : 170) + i % 6 * 13)}px, ${-24 - i % 7 * 9}px) rotate(${side * (28 + i * 7)}deg)`, opacity: 0 },
    ], 380, 20 + i % 8 * 15);
  }

  if (phantom) {
    const size = source.clientWidth;
    const width = phantom.canvas.clientWidth;
    const height = phantom.canvas.clientHeight;
    phantom.renderer.resize(width, height);
    const draw = (now: number) => {
      if (finished) return;
      const time = (now - start) / 1000;
      const progress = arrivalTime === undefined ? 0 : Math.min(1, (now - arrivalTime) / arrivalMs);
      const settle = progress * progress * (3 - 2 * progress);
      try {
        phantom.renderer.draw({
          x: width / 2, y: height / 2, size: size * (.95 + .05 * settle),
          bodyYaw: compact ? 0 : -.63 * settle,
          pitch: .16 + .12 * settle, roll: 0, yaw: -.1 * settle, cameraPitch: 0, time, opacity: 1,
        });
      } catch {
        delete art.dataset.phantomReady;
        phantom.dispose();
        return;
      }
      if (phantom.canvas.parentElement === art) frame = requestAnimationFrame(draw);
      else delete art.dataset.phantomReady;
    };
    frame = requestAnimationFrame(draw);
  }

  const observer = new MutationObserver(() => {
    if (page.dataset.menuOpen === "true") { finish(); return; }
    if (landingPage || location.pathname !== destination) return;
    const target = document.querySelector<HTMLElement>(`[data-service-arrival="${service}"]`);
    const root = target?.closest<HTMLElement>(".sky-i-foundation");
    if (!target || !root) return;
    const to = target.getBoundingClientRect();
    if (!to.width || !to.height) return;
    landingPage = root;
    root.classList.add(styles.docking);
    root.dataset.serviceDocking = service;
    stage.dataset.serviceTakeoff = "arrival";
    arrivalTime = performance.now();
    const scale = to.width / rect.width;
    const left = to.left + to.width / 2 - originX;
    const top = to.top + to.height / 2 - originY;
    const currentPose = getComputedStyle(aircraft).transform;
    const curtainOpacity = getComputedStyle(curtain).opacity;
    lift.cancel();
    sweep.cancel();
    animate(aircraft, [
      { transform: currentPose, opacity: 1 },
      { transform: `translate3d(${left}px,${top}px,0) scale(${scale})`, opacity: 1, offset: .82 },
      { transform: `translate3d(${left}px,${top}px,0) scale(${scale})`, opacity: phantom ? 1 : 0 },
    ], arrivalMs);
    animate(curtain, [
      { opacity: curtainOpacity, transform: "translateY(0)" },
      { opacity: 0, transform: "translateY(-32%)" },
    ], arrivalMs);
    if (!phantom) later(() => { delete root.dataset.serviceDocking; }, arrivalMs * .82);
    later(() => {
      cleanup(true);
    }, arrivalMs + 30);
  });
  observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-menu-open"] });
  document.addEventListener("visibilitychange", onVisibility);
  document.addEventListener("keydown", onKey);
  document.addEventListener("click", onOtherLink, true);
  reduced.addEventListener("change", onVisibility);
  window.addEventListener("resize", finish);
  window.addEventListener("popstate", finish);
  window.addEventListener("pagehide", finish);
  later(() => { if (!landingPage) finish(); }, 650);
  navigate();
  return true;
}
