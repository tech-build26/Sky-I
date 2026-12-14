import { clamp, damp, smooth } from "./external-flight-math";
import { measureWashingPath, washingPathPoint } from "./washing-drone-path";
import type { createWashingDroneRenderer, WashingDronePose } from "./washing-drone-renderer";

type Renderer = Awaited<ReturnType<typeof createWashingDroneRenderer>>;
type Point = { x: number; y: number };
type Position = Point & { size: number };

export function createWashingDroneMotion(root: HTMLElement) {
  const exhibit = root.querySelector<HTMLElement>("[data-washing-drone]");
  const main = root.querySelector<HTMLElement>("[data-washing-flight-page]");
  const layer = root.querySelector<HTMLElement>("[data-washing-flight]");
  const button = root.querySelector<HTMLButtonElement>("[data-washing-drone-pause]");
  if (!exhibit || !main || !layer || !button) return;
  const headerElement = root.querySelector("header");

  const pose: WashingDronePose = { pitch: .13, yaw: -.38, roll: 0, spin: .12, nozzle: .55 };
  const finePointer = matchMedia("(any-pointer: fine)");
  const rendererLifetime = new AbortController();
  let canvas: HTMLCanvasElement | undefined;
  let renderer: Renderer | undefined;
  let position: Position | undefined, guide: Position | undefined;
  let pointer: Point | undefined;
  let path: ReturnType<typeof measureWashingPath> | undefined;
  let rasterWidth = 0, rasterHeight = 0, width = 0, height = 0, header = 0, rightBoundary = 0;
  let previousScroll = window.scrollY, previousTime = 0, velocity = 0, time = 0;
  let opacity = 1;
  let pausedAt: number | undefined;
  let inView = false, exhibitReached = false, suspended = true, loading = false, disposed = false, unavailable = false;
  let needsLayout = true, frame = 0;

  function canRender() {
    return inView && exhibitReached && !suspended && !disposed && !unavailable;
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    velocity = 0;
    previousScroll = window.scrollY;
  }

  function release() {
    canvas?.removeEventListener("webglcontextlost", fallback);
    canvas?.remove();
    canvas = undefined;
    rendererLifetime.abort();
    renderer = undefined;
    delete root.dataset.washingDroneReady;
  }

  function fallback() {
    if (disposed || unavailable) return;
    unavailable = true;
    stop();
    release();
  }

  function schedule() {
    if (canRender() && renderer && !frame) frame = requestAnimationFrame(draw);
  }

  const draw = (now: number) => {
    frame = 0;
    if (!renderer || !canvas || !canRender()) return;
    const scroll = window.scrollY;
    const paused = pausedAt !== undefined;
    try {
      let resized = false;
      if (needsLayout || !path) {
        width = layer.clientWidth;
        height = layer.clientHeight;
        if (!width || !height) return;
        header = headerElement?.getBoundingClientRect().height ?? 0;
        const socialRail = root.querySelector("#skyi-social-rail")?.getBoundingClientRect();
        rightBoundary = socialRail?.width ? socialRail.left - 8 : width;
        path = measureWashingPath(main, exhibit, width, height, header, rightBoundary, scroll);
        const nextWidth = Math.round(clamp(exhibit.clientWidth, 280, 720));
        if (nextWidth !== rasterWidth) {
          rasterWidth = nextWidth;
          rasterHeight = Math.round(rasterWidth * 741 / 1234);
          canvas.style.width = `${rasterWidth}px`;
          canvas.style.height = `${rasterHeight}px`;
          renderer.resize(rasterWidth, rasterHeight);
          resized = true;
        }
        needsLayout = false;
      }

      const delta = paused ? 0 : previousTime ? clamp((now - previousTime) / 1000, .001, .05) : 1 / 60;
      const scrollDelta = scroll - previousScroll;
      let movingIntoView = false;
      previousTime = now;
      previousScroll = scroll;
      if (pausedAt !== undefined && position) {
        position.y = pausedAt - scroll;
      } else {
        time += delta;
        velocity = damp(velocity, clamp(scrollDelta / delta, -2100, 2100), 5, delta);
        const point = washingPathPoint(path.points, scroll);
        const { size } = point;
        const reach = Math.max(size, 170);
        const lookX = pointer ? clamp((pointer.x - point.x) / reach, -1, 1) : 0;
        const lookY = pointer ? clamp((pointer.y - point.y) / reach, -1, 1) : 0;
        const x = point.x + lookX * Math.min(12, size * .035);
        const hover = Math.sin(time * 1.62) * Math.min(7, size * .024);
        const y = Math.min(point.y + lookY * 7 + hover - clamp(velocity * .004, -7, 7),
          path.end - scroll - size * .25 - 8);
        movingIntoView = y + size * .30 > header && y - size * .30 < height;
        const bank = clamp((x - (position?.x ?? x)) / reach * -.42, -.16, .16);
        // Two passes ease into wheel steps as well as out of them. Apply the
        // same response to all three axes, including when reversing direction.
        if (!position || !guide) {
          guide = { x, y, size };
          position = { ...guide };
        } else {
          const rate = 19 + Math.min(14, Math.abs(velocity) * .012);
          guide.x = damp(guide.x, x, rate, delta);
          guide.y = damp(guide.y, y, rate, delta);
          guide.size = damp(guide.size, size, rate, delta);
          position.x = damp(position.x, guide.x, rate, delta);
          position.y = damp(position.y, guide.y, rate, delta);
          position.size = damp(position.size, guide.size, rate, delta);
        }
        pose.yaw = damp(pose.yaw, pointer ? lookX * .82 : point.facing, 6, delta);
        pose.pitch = damp(pose.pitch, .13 + lookY * .29, 6, delta);
        pose.roll = damp(pose.roll, bank - lookX * .055, 6, delta);
        pose.spin = damp(pose.spin, .88 + Math.min(.11, Math.abs(velocity) * .000055) + Math.cos(time * 1.62) * .02, 3.5, delta);
        pose.nozzle = damp(pose.nozzle, .54 + lookY * .21, 5.7, delta);
      }
      if (!position) return;

      const { x, y, size } = position;
      const ready = root.dataset.washingDroneReady === "true";
      const endFade = smooth((path.end - scroll - size * .25) / (size * .25));
      opacity = ready && !paused ? damp(opacity, endFade, 5.4, delta) : endFade;
      const onCanvas = y + size * .34 > 0 && y - size * .34 < height;
      canvas.style.transform = `translate3d(${x - rasterWidth / 2}px,${y - rasterHeight / 2}px,0) scale(${size / rasterWidth})`;
      canvas.style.opacity = opacity > .005 ? String(opacity) : "0";
      if (resized || !ready || (!paused && onCanvas && opacity > .005)) renderer.draw(pose, delta);
      if (!ready) root.dataset.washingDroneReady = "true";

      if (!paused && (onCanvas || movingIntoView) && (endFade > 0 || opacity > .005)) schedule();
      else if (!paused) previousTime = 0;
    } catch {
      fallback();
    }
  };

  const prepare = async () => {
    if (!canRender() || renderer || loading) return;
    loading = true;
    try {
      const { createWashingDroneRenderer } = await import("./washing-drone-renderer");
      if (!canRender()) return;
      const target = document.createElement("canvas");
      canvas = target;
      target.addEventListener("webglcontextlost", fallback);
      layer.append(target);
      const loaded = await createWashingDroneRenderer(target, rendererLifetime.signal);
      if (rendererLifetime.signal.aborted) return;
      renderer = loaded;
      schedule();
    } catch {
      fallback();
    } finally {
      loading = false;
    }
  };

  function reconcile() {
    if (!canRender()) {
      stop();
      pointer = undefined;
      if (!inView && canvas) {
        opacity = 0;
        canvas.style.opacity = "0";
      }
      return;
    }
    if (renderer) schedule();
    else void prepare();
  }

  const intersection = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    reconcile();
  });
  const exhibitObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    exhibitReached = true;
    exhibitObserver.disconnect();
    reconcile();
  }, { rootMargin: "150px 0px" });
  const reachExhibit = () => {
    if (!exhibitReached && (layer.clientWidth >= 768 || exhibit.getBoundingClientRect().top <= window.innerHeight + 150)) {
      exhibitReached = true;
      exhibitObserver.disconnect();
      reconcile();
    }
    schedule();
  };
  const refresh = () => { needsLayout = true; schedule(); };
  const refreshDisclosure = (event: MouseEvent) => {
    if (event.target instanceof Element && event.target.closest("summary")) refresh();
  };
  const resize = new ResizeObserver(refresh);

  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || !finePointer.matches || pausedAt !== undefined || !canRender()) return;
    pointer = { x: event.clientX, y: event.clientY };
    schedule();
  };

  const clearPointer = () => { pointer = undefined; schedule(); };
  const focus = () => { if (document.activeElement?.matches(":focus-visible")) clearPointer(); };
  const toggle = () => {
    if (!position) return;
    pausedAt = pausedAt === undefined ? position.y + window.scrollY : undefined;
    button.textContent = pausedAt === undefined ? "Pause drone motion" : "Resume drone motion";
    pointer = undefined;
    stop();
    schedule();
  };

  intersection.observe(main);
  exhibitObserver.observe(exhibit);
  resize.observe(main);
  resize.observe(root);
  resize.observe(layer);
  resize.observe(exhibit);
  if (headerElement) resize.observe(headerElement);
  root.addEventListener("pointermove", move, { passive: true });
  root.addEventListener("pointerleave", clearPointer);
  root.addEventListener("focusin", focus);
  main.addEventListener("click", refreshDisclosure);
  main.addEventListener("toggle", refresh, true);
  window.addEventListener("scroll", reachExhibit, { passive: true });
  window.addEventListener("pageshow", refresh);
  window.addEventListener("blur", clearPointer);
  button.addEventListener("click", toggle);

  return {
    sync(blocked: boolean) {
      suspended = blocked;
      if (!blocked && !exhibitReached) reachExhibit();
      reconcile();
    },
    destroy() {
      disposed = true;
      stop();
      intersection.disconnect();
      exhibitObserver.disconnect();
      resize.disconnect();
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", clearPointer);
      root.removeEventListener("focusin", focus);
      main.removeEventListener("click", refreshDisclosure);
      main.removeEventListener("toggle", refresh, true);
      window.removeEventListener("scroll", reachExhibit);
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("blur", clearPointer);
      button.removeEventListener("click", toggle);
      button.textContent = "Pause drone motion";
      release();
    },
  };
}
