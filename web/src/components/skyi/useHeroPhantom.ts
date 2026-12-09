"use client";

import { useEffect, type RefObject } from "react";
import { useSkyIMotion } from "./SkyIProvider";
import type { createExternalRenderer } from "./external-drone-renderer";

type HeroPhantom = {
  canvas: HTMLCanvasElement;
  renderer: Awaited<ReturnType<typeof createExternalRenderer>>;
  dispose: () => void;
};

export function useHeroPhantom(slotRef: RefObject<HTMLSpanElement | null>) {
  const { paused, menuOpen } = useSkyIMotion();

  useEffect(() => {
    const slot = slotRef.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (!slot || paused || menuOpen || reduced.matches) return;

    let model: HeroPhantom | undefined;
    let disposed = false;
    let pending = false;
    let onScreen = false;
    let afterLoad = false;
    let loadTimer = 0;
    let drawnWidth = 0;
    let drawnHeight = 0;

    const draw = () => {
      const phantom = model;
      if (!onScreen || document.hidden || !phantom) return;
      const width = phantom.canvas.clientWidth;
      const height = phantom.canvas.clientHeight;
      if (!width || !height) return;
      if (slot.dataset.phantomReady && width === drawnWidth && height === drawnHeight) return;
      try {
        phantom.renderer.resize(width, height);
        phantom.renderer.draw({
          x: width / 2, y: height / 2, size: slot.clientWidth * .95, bodyYaw: 0, pitch: .16,
          roll: 0, yaw: 0, cameraPitch: 0, time: 0, opacity: 1, hovering: false,
        });
        slot.dataset.phantomReady = "true";
        drawnWidth = width;
        drawnHeight = height;
      } catch {
        phantom.dispose();
      }
    };

    const prepare = async () => {
      if (disposed || pending || model || !afterLoad || !onScreen || document.hidden || reduced.matches) return;
      pending = true;
      const canvas = document.createElement("canvas");
      try {
        const { createExternalRenderer } = await import("./external-drone-renderer");
        if (disposed) return;
        const renderer = await createExternalRenderer(canvas);
        if (disposed) {
          renderer.dispose();
          return;
        }
        const phantom: HeroPhantom = {
          canvas, renderer,
          dispose() {
            model = undefined;
            canvas.removeEventListener("webglcontextlost", phantom.dispose);
            canvas.remove();
            delete slot.dataset.phantomReady;
            renderer.dispose();
          },
        };
        model = phantom;
        canvas.addEventListener("webglcontextlost", phantom.dispose, { once: true });
        slot.append(canvas);
        draw();
      } catch {
        // The supplied still remains visible when WebGL is unavailable.
      } finally {
        pending = false;
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      void prepare();
      draw();
    });
    const resize = new ResizeObserver(draw);
    const visibility = () => { void prepare(); draw(); };
    const pageLoaded = () => {
      loadTimer = window.setTimeout(() => { afterLoad = true; void prepare(); }, 600);
    };
    observer.observe(slot);
    resize.observe(slot);
    if (document.readyState === "complete") pageLoaded();
    else window.addEventListener("load", pageLoaded, { once: true });
    document.addEventListener("visibilitychange", visibility);
    return () => {
      disposed = true;
      observer.disconnect();
      resize.disconnect();
      window.clearTimeout(loadTimer);
      window.removeEventListener("load", pageLoaded);
      document.removeEventListener("visibilitychange", visibility);
      model?.dispose();
    };
  }, [menuOpen, paused, slotRef]);
}
