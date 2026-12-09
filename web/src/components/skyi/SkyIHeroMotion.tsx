"use client";

import { useEffect, useRef } from "react";
import { useSkyIMotion } from "./SkyIProvider";

// The opening is readable at first paint. Motion only changes how it settles.
export function SkyIHeroMotion() {
  const { paused, menuOpen } = useSkyIMotion();
  const introduced = useRef(false);

  useEffect(() => {
    if (paused || menuOpen || introduced.current || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hero = document.getElementById("opening");
    const root = hero?.closest<HTMLElement>(".sky-i-foundation");
    if (!hero || !root || typeof hero.animate !== "function") return;

    introduced.current = true;
    const animations = new Map<HTMLElement, Animation>();
    const settle = (within?: Element) => {
      animations.forEach((animation, node) => {
        if (!within || within.contains(node) || node.contains(within)) {
          animation.cancel();
          animations.delete(node);
        }
      });
    };
    root.querySelectorAll<HTMLElement>("[data-hero-enter]").forEach(node => {
      const bounds = node.getBoundingClientRect();
      if (!bounds.width || bounds.top >= innerHeight || bounds.bottom <= 0 || node.contains(document.activeElement)) return;
      const artwork = Boolean(node.querySelector("[data-hero-art]"));
      const distance = artwork ? 34 : 12;
      const direction = node.dataset.heroEnter;
      const from = direction === "left" ? `translateX(-${distance}px)`
        : direction === "right" ? `translateX(${distance}px)`
        : direction === "down" ? `translateY(-${distance}px)` : `translateY(${distance}px)`;
      const animation = node.animate([
        { opacity: artwork ? .56 : .88, transform: from },
        { opacity: 1, transform: "none" },
      ], {
        duration: artwork ? 660 : 480,
        delay: Math.min(Number(node.dataset.heroDelay || 0) / 4, 140),
        easing: "cubic-bezier(.2,.75,.25,1)",
      });
      animations.set(node, animation);
      animation.finished.then(() => { animations.delete(node); }, () => {});
    });

    const focus = (event: FocusEvent) => {
      if (event.target instanceof Element) settle(event.target.closest("[data-hero-choice]") ?? event.target);
    };
    const visibility = () => { if (document.hidden) settle(); };
    root.addEventListener("focusin", focus);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      settle();
      root.removeEventListener("focusin", focus);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [paused, menuOpen]);

  return null;
}
