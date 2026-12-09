"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { hasMotionPreference, motionPreferenceEvent } from "@/hooks/useReducedMotion";

// Decoration for the current-brand handoff. The link owns navigation.
export function BrandEntry() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const arrival = useRef<(() => void) | undefined>(undefined);
  const pathname = usePathname();
  const isHome = pathname === "/home" || pathname === "/home/";
  const entryRoute = pathname === "/" || isHome;

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let motion: Animation | undefined;
    let timeout: number | undefined;
    const clear = () => {
      window.clearTimeout(timeout);
      motion?.cancel();
      overlay.dataset.phase = "idle";
      arrival.current = undefined;
    };
    const click = (event: MouseEvent) => {
      if (event.defaultPrevented || event.detail === 0 || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || reduced.matches || hasMotionPreference()) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('.prelanding a[data-brand-choice="skyi"]') : null;
      if (!link || link.target || typeof overlay.animate !== "function") return;
      clear();
      overlay.dataset.phase = "active";
      motion = overlay.animate([{ opacity: 0 }, { opacity: .58 }], { duration: 240, fill: "both", easing: "ease-out" });
      timeout = window.setTimeout(clear, 480);
      arrival.current = () => {
        window.clearTimeout(timeout);
        const opacity = getComputedStyle(overlay).opacity;
        motion?.cancel();
        motion = overlay.animate([
          { opacity, transform: "scale(1)" },
          { opacity: 0, transform: "scale(1.07)" },
        ], { duration: 260, fill: "both", easing: "ease-out" });
        motion.finished.then(clear, () => {});
      };
    };
    const key = (event: KeyboardEvent) => { if (event.key === "Escape" || event.key === "Tab") clear(); };
    const visibility = () => { if (document.hidden) clear(); };
    document.addEventListener("click", click, true);
    document.addEventListener("keydown", key);
    document.addEventListener("visibilitychange", visibility);
    reduced.addEventListener("change", clear);
    window.addEventListener("pagehide", clear);
    window.addEventListener("popstate", clear);
    window.addEventListener(motionPreferenceEvent, clear);
    return () => {
      clear();
      document.removeEventListener("click", click, true);
      document.removeEventListener("keydown", key);
      document.removeEventListener("visibilitychange", visibility);
      reduced.removeEventListener("change", clear);
      window.removeEventListener("pagehide", clear);
      window.removeEventListener("popstate", clear);
      window.removeEventListener(motionPreferenceEvent, clear);
    };
  }, [entryRoute]);

  useEffect(() => {
    if (isHome) arrival.current?.();
  }, [isHome]);

  if (!entryRoute) return null;
  return <div ref={overlayRef} className="brand-entry-overlay" data-phase="idle" aria-hidden="true">
    <div className="skyline-entry">
      <div className="skyline-lettering"><span className="skyline-kicker">A different perspective</span><span className="skyline-brand">SKY I</span><span className="skyline-service">Drone inspection</span></div>
      <div className="skyline-city"><Image src="/images/skyline.png" alt="" fill sizes="(max-width:767px) 220vw, 118vw" /></div>
      <span className="skyline-horizon" />
    </div>
  </div>;
}
