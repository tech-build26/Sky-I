"use client";

import { useEffect, useRef } from "react";
import { useSkyIMotion } from "./SkyIProvider";
import { createInspectionFlight } from "./inspection-flight";
import { createExternalFlight } from "./external-flight";
import { createWashingDroneMotion } from "./washing-drone-motion";

// Each content unit has one entrance owner. Native section depth and quote
// movement remain on separate nested elements.
export function SkyIReveals() {
  const { paused, menuOpen } = useSkyIMotion();
  const seen = useRef(new WeakSet<Element>());
  const suspend = useRef<() => void>(() => {});
  const marker = useRef<HTMLSpanElement>(null);
  const menu = useRef(menuOpen);
  useEffect(() => { menu.current = menuOpen; suspend.current(); }, [menuOpen]);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = marker.current?.closest<HTMLElement>(".sky-i-foundation");
    if (!root || typeof root.animate !== "function") return;
    const arrivedDocks = new WeakSet<Element>();
    const explicit = "[data-skyi-reveal],[data-about-enter],[data-impact-enter]";
    const animations = new Map<HTMLElement, Animation>();
    const entrances = new WeakMap<HTMLElement, () => Animation>();
    const started = new Set<HTMLElement>();
    const registered = new WeakSet<Element>();
    const nodes = new Set<HTMLElement>();
    const visible = new Set<HTMLElement>();
    const watched = new Map<Element, HTMLElement[]>();
    let scanFrame = 0;
    let choiceFrame = 0;
    const complete = (node: HTMLElement) => {
      animations.get(node)?.cancel();
      animations.delete(node);
      node.dataset.scrollState = "complete";
    };
    const start = (node: HTMLElement, delay = 0) => {
      const prepare = entrances.get(node);
      if (!prepare || started.has(node) || document.hidden || menu.current) return;
      const dock = node.closest("[data-inspection-dock]");
      if (node.hasAttribute("data-inspection-arrival") && dock && !arrivedDocks.has(dock)) return;
      started.add(node); seen.current.add(node);
      node.dataset.scrollState = "entering";
      const animation = prepare();
      animations.set(node, animation);
      animation.effect?.updateTiming({ delay: Math.min(Number(node.dataset.scrollDelay || node.dataset.impactDelay || delay) / 2, 180) });
      animation.finished.then(() => complete(node), () => {});
    };
    const observer = new IntersectionObserver(entries => {
      let order = 0;
      entries.forEach(entry => (watched.get(entry.target) || []).forEach(node => {
        if (entry.isIntersecting) {
          visible.add(node);
          start(node, Math.min(order++ * 80, 320));
        } else { visible.delete(node); if (animations.has(node)) complete(node); }
      }));
    }, { rootMargin: "0px 0px 72px 0px" });
    const register = (node: HTMLElement, index: number) => {
      if (registered.has(node) || seen.current.has(node)) return;
      const inspectionChoice = node.closest("[data-inspection-choice]");
      if (inspectionChoice instanceof HTMLDetailsElement && !inspectionChoice.open && !node.closest("summary")) return;
      if (node.closest("[data-about-story-panel]") && getComputedStyle(node).visibility === "hidden") return;
      if (node.contains(document.activeElement)) { seen.current.add(node); return; }
      registered.add(node); nodes.add(node);
      const kind = node.dataset.aboutEnter || node.dataset.impactEnter || node.dataset.skyiReveal || (node.tagName === "H2" ? "up" : index % 3 === 0 ? "right" : "left");
      entrances.set(node, () => prepare(node, kind));
      node.dataset.scrollEntrance = kind; node.dataset.scrollState = "waiting";
      // Clipped photos and long quote tracks observe an unchanged visible frame.
      const target = node.closest("[data-inspection-scene-frame]") || (node.dataset.skyiRevealTrigger ? root.querySelector(node.dataset.skyiRevealTrigger) ?? node : node.dataset.aboutEnter === "photo" || kind === "exterior-word" || kind === "washing-word" ? node.parentElement! : node);
      watched.set(target, [...(watched.get(target) || []), node]);
      observer.unobserve(target); observer.observe(target);
    };
    const prepare = (node: HTMLElement, kind: string) => {
      const distance = innerWidth < 768 ? 30 : 64;
      // Confidence shares this lifecycle, with its own finite choreography.
      // Preserve static skew/opacity on layered planes and quiet vector marks.
      const confidence = kind.startsWith("confidence-");
      const closing = kind.startsWith("closing-");
      const sector = kind.startsWith("sector-");
      const about = kind.startsWith("about-");
      const planning = kind.startsWith("planning-");
      const inspection = kind.startsWith("inspection-");
      const exterior = kind.startsWith("exterior-");
      const washing = kind.startsWith("washing-");
      const contact = kind.startsWith("contact-");
      const safety = kind.startsWith("safety-");
      const inspectionDistance = innerWidth < 768 ? 64 : 120;
      const base = confidence || closing || sector || about || planning || inspection || exterior || washing || contact || safety ? getComputedStyle(node) : null;
      const settledTransform = base?.transform || "none";
      const settledOpacity = base?.opacity || "1";
      const poses: Record<string, string> = {
        "safety-fade": "none",
        "safety-heading": "translateY(32px) rotate(-1deg)",
        "safety-aperture": "perspective(1200px) translateX(32px) rotateY(-4deg) scale(.97)",
        "safety-record-left": "translate(-30px,12px)",
        "safety-record-right": "translate(30px,12px)",
        "safety-roll": "rotate(-15deg) scale(.94)",
        "contact-fade": "none",
        "contact-word": "translateY(38px) rotate(-2deg) scale(.97)",
        "contact-drawing": "perspective(1000px) rotateX(18deg) translateY(-24px)",
        "contact-sheet": "perspective(1000px) rotateY(-9deg) translateX(36px)",
        "contact-trace": "none",
        "contact-panorama": "translateX(24px) scale(1.08)",
        "contact-photo": "translateY(32px) rotate(-2deg) scale(.97)",
        "washing-word": "translateY(115%) rotate(3deg)",
        "washing-left": `translateX(-${inspectionDistance}px)`,
        "washing-right": `translateX(${inspectionDistance}px)`,
        "washing-rise": "translateY(55px)",
        "washing-fade": "none",
        "washing-pane": "translateY(95px) rotateY(25deg) scaleY(.8)",
        "washing-elevation": "perspective(1000px) rotateY(-25deg) translateY(45px)",
        "washing-scene": "translateY(50px) scale(1.04)",
        "washing-mullion": "scaleY(0)",
        "washing-sheet": "perspective(1000px) rotateY(-12deg) translateY(45px)",
        "washing-rule": "translateY(25px) scaleX(.96)",
        "washing-study": "perspective(1000px) translateY(30px) rotateY(-14deg) scale(.94)",
        "washing-trace": "none",
        "exterior-word": "translateY(110%) rotate(-4deg) scale(.94)",
        "exterior-aircraft": "translate(120px,-60px) rotate(-12deg) scale(.76)",
        "exterior-horizon": "translateY(45px) scale(1.08)",
        "exterior-scene": "perspective(1200px) rotateX(5deg) scale(1.06)",
        "exterior-lens": "scale(.55) rotate(18deg)",
        "exterior-diagram": "perspective(900px) translateY(45px) rotateX(28deg) scale(.88)",
        "exterior-step": "translateY(50px) rotate(2deg)",
        "exterior-trace": "none",
        "inspection-left": `translateX(-${inspectionDistance}px)`,
        "inspection-right": `translateX(${inspectionDistance}px)`,
        "inspection-rise": "translateY(64px)",
        "inspection-title-left": `translate(-${inspectionDistance}px,24px) rotate(-2.5deg) scale(.94)`,
        "inspection-title-right": `translate(${inspectionDistance}px,24px) rotate(2.5deg) scale(.94)`,
        "inspection-appear": "scale(.9)",
        "inspection-backdrop": "translateX(-100px) scale(1.12)",
        "inspection-choice": `translateX(-${inspectionDistance * .7}px)`,
        "inspection-drawing": "translateY(45px) rotate(-18deg) scale(.72)",
        "inspection-word": "translateX(80px) scale(.96)",
        "inspection-panorama": "translateX(80px) scale(1.12)",
        "inspection-rule": "translateX(-90px) scaleX(.65)",
        "inspection-note": `translateX(${inspectionDistance * .7}px)`,
        "inspection-scene": `translate(${inspectionDistance}px,45px) rotate(3deg) scale(.9)`,
        "inspection-plane": `translate(-${inspectionDistance}px,85px) rotate(-14deg) scale(.83)`,
        "planning-left": `translateX(-${distance * .65}px)`,
        "planning-title": "translateY(28px) scale(.98)",
        "planning-photo": `translate(-${distance * .7}px,24px) rotate(-3deg)`,
        "planning-right": `translateX(${distance * .55}px)`,
        "planning-handoff": "translateY(20px)",
        "confidence-scene": `translateX(${distance * 1.2}px) rotate(1.5deg) scale(1.03)`,
        "confidence-roll": `translate(-${distance}px,24px) rotate(-6deg)`,
        "confidence-layer": `translate(${distance * .4}px,32px) rotateY(-12deg)`,
        "confidence-center": "translateY(40px) scale(.96)",
        "confidence-fade": "scale(.96)",
        "closing-left": `translate(-${innerWidth < 768 ? 12 : 24}px,16px)`,
        "closing-right": `translate(${innerWidth < 768 ? 12 : 24}px,16px)`,
        "closing-up": "translateY(20px)",
        "sector-scene": `translateX(${distance}px) rotate(1.2deg) scale(1.025)`,
        "sector-detail": `translate(-${distance * .55}px,18px)`,
        "sector-fade": "none",
        "sector-inset": `translate(${distance * .3}px,24px) rotate(3deg)`,
        "about-scene": `translate(${distance * 1.4}px,-18px) rotate(3deg) scale(.94)`,
        "about-interior": `translate(-${distance}px,45px) rotate(-7deg) scale(.92)`,
        "about-access": `translate(${distance}px,55px) rotate(7deg) scale(.92)`,
        "about-lines": "translateY(-24px) scale(.94)",
        "about-contour": "translate(30px,35px) scale(1.06)",
        "about-orbit": "translateY(28px) rotate(-40deg) scale(.7)",
        "about-descriptor": "translateY(24px) scale(.95)",
        "about-field": `translate(-${distance * .7}px,35px) rotate(-5deg)`,
        "about-question": "translateY(30px) rotate(-2deg) scale(.97)",
        "about-rule": "translateX(-24px)",
        "about-word": `translateX(-${distance}px) scale(.94)`,
        "about-equipment": "translate(35px,50px) rotate(-5deg) scale(.9)",
        "about-connection": "translateY(-20px) scale(.92)",
        "about-see": `translateX(-${distance}px) rotate(-2deg)`,
        "about-reach": `translateX(${distance}px) rotate(2deg)`,
        "about-faq": `translateX(${innerWidth < 768 ? 12 : 28}px)`,
        "about-identity-main": `translate(-${distance}px,28px) rotate(-3deg) scale(.96)`,
        "about-identity-detail": `translate(${distance * .6}px,42px) rotate(5deg) scale(.93)`,
        "about-identity-badge": "translate(28px,-20px) scale(.94)",
        "about-identity-note": "translate(-30px,16px)",
        "about-identity-dots": "translateY(22px)",
        "about-identity-line": "translate(-14px,-12px) scale(.97)",
        "about-identity-copy": "translateY(12px)",
        "about-team-hub": "translate(-28px,18px) rotate(-5deg) scale(.92)",
        "about-team-role-left": "translate(-30px,16px)",
        "about-team-role-right": "translate(30px,16px)",
      };
      const from = poses[kind] || (kind === "drone" ? "translate(72px,20px) scale(.94)" : kind === "photo" ? "translateX(48px) scale(.97)" : kind === "image" ? "translateX(48px)" : kind === "right" ? `translateX(${distance}px)` : kind === "left" ? `translateX(-${distance}px)` : "translateY(40px)");
      const initialTransform = (confidence || closing || sector || about || planning || inspection || exterior || washing || contact || safety) && settledTransform !== "none" ? `${from} ${settledTransform}` : from;
      const photo = kind === "photo";
      const clipFrom = kind === "exterior-lens" ? "circle(0% at 50% 50%)" : kind === "exterior-horizon" ? "inset(50% 0 50% 0)" : photo || kind === "inspection-plane" ? "inset(0 0 100% 0)" : kind === "inspection-scene" || kind === "inspection-rule" ? "inset(0 0 0 100%)" : kind === "inspection-drawing" ? "inset(50%)" : undefined;
      const opening = !!node.closest("#opening");
      const interactive = node.matches("a, button, summary, label") || !!node.querySelector("a, button, summary, input");
      const readable = interactive || !!node.closest("h1, h2, h3, p");
      const gentle = opening || readable;
      const direction = kind.includes("left") ? "translateX(-12px)" : kind.includes("right") ? "translateX(12px)" : "translateY(12px)";
      const revealClip = clipFrom && !gentle;
      const frames: Keyframe[] = [
        { opacity: Number(settledOpacity) * (gentle ? .85 : .32), transform: gentle ? `${direction} ${settledTransform === "none" ? "" : settledTransform}` : initialTransform, ...(kind === "exterior-trace" || kind === "washing-trace" || kind === "contact-trace" ? { strokeDashoffset: "1" } : {}), ...(revealClip ? { clipPath: clipFrom } : {}) },
        { opacity: settledOpacity, transform: settledTransform, ...(kind === "exterior-trace" || kind === "washing-trace" || kind === "contact-trace" ? { strokeDashoffset: "0" } : {}), ...(revealClip ? { clipPath: kind === "exterior-lens" ? "circle(71% at 50% 50%)" : base?.clipPath && base.clipPath !== "none" ? base.clipPath : "inset(0)" } : {}) },
      ];
      const duration = exterior ? kind === "exterior-aircraft" ? 1800 : kind === "exterior-scene" || kind === "exterior-horizon" || kind === "exterior-lens" ? 1600 : 1300 : kind === "inspection-scene" || kind === "inspection-plane" ? 1700 : kind === "inspection-backdrop" || kind === "inspection-panorama" ? 1600 : kind.startsWith("inspection-title-") ? 1400 : inspection ? 1200 : about ? kind === "about-contour" ? 1700 : 1250 : closing ? 950 : kind === "sector-scene" ? 1250 : sector ? 950 : kind === "confidence-scene" ? 1400 : kind === "confidence-roll" ? 1250 : kind === "drone" || photo || kind === "image" ? 1500 : 1100;
      return node.animate(frames, { duration: gentle ? 520 : Math.round(duration * .66), easing: "cubic-bezier(.22,.7,.3,1)", fill: "backwards" });
    };
    const scan = () => {
      scanFrame = 0;
      const candidates = new Set<HTMLElement>(root.querySelectorAll(explicit));
      root.querySelectorAll<HTMLElement>("main section:not(#opening),footer").forEach(section => {
        section.querySelectorAll<HTMLElement>("h2,h3,p,address,summary,label,a,button").forEach(node => {
          if (!node.closest(explicit) && !node.querySelector(explicit) && !node.closest("[data-testimonial-track]") && !(node.tagName === "H3" && node.closest("summary"))) candidates.add(node);
        });
      });
      candidates.forEach((node) => register(node, nodes.size));
      animations.forEach((animation, node) => {
        if (!node.isConnected) { animation.cancel(); animations.delete(node); visible.delete(node); }
      });
    };
    scan();
    const flight = createInspectionFlight(root, dock => {
      arrivedDocks.add(dock);
      dock.querySelectorAll<HTMLElement>("[data-inspection-arrival]").forEach(node => {
        if (visible.has(node)) start(node, 0);
      });
    });
    flight?.sync(document.hidden || menu.current);
    const externalFlight = createExternalFlight(root);
    externalFlight?.sync(document.hidden || menu.current);
    const washingDrone = createWashingDroneMotion(root);
    washingDrone?.sync(document.hidden || menu.current);
    // Native inspection choices reuse this owner for a finite fresh entrance.
    // Cancel closed panels so rapid choices cannot retain hidden animations.
    const inspectionToggle = (event: Event) => {
      const detail = event.target;
      if (!(detail instanceof HTMLDetailsElement) || !detail.hasAttribute("data-inspection-choice")) return;
      const targets = Array.from(detail.querySelectorAll<HTMLElement>("[data-skyi-reveal^='inspection-'],[data-skyi-reveal^='exterior-'],[data-skyi-reveal^='washing-']")).filter(node => !node.closest("summary"));
      targets.forEach(node => {
        animations.get(node)?.cancel(); animations.delete(node);
        started.delete(node); visible.delete(node); nodes.delete(node);
        registered.delete(node); seen.current.delete(node);
        watched.forEach((group, target) => {
          const remaining = group.filter(item => item !== node);
          if (!remaining.length) { observer.unobserve(target); watched.delete(target); }
          else watched.set(target, remaining);
        });
        delete node.dataset.scrollState; delete node.dataset.scrollEntrance;
      });
      if (detail.open) {
        cancelAnimationFrame(choiceFrame);
        choiceFrame = requestAnimationFrame(() => {
          if (detail.open) targets.forEach(node => register(node, nodes.size));
        });
      }
    };
    root.addEventListener("toggle", inspectionToggle, true);
    // Film selection is native radio/CSS, including without JavaScript. Replay
    // only its explanatory note through this existing finite animation owner.
    // The player and controls remain stationary while the selected view changes.
    const filmChoice = (event: Event) => {
      if (!(event.target instanceof HTMLInputElement) || event.target.name !== "inspection-film") return;
      const theatre = event.target.closest("[data-inspection-viewing-room]");
      theatre?.querySelectorAll<HTMLVideoElement>("video").forEach(video => video.pause());
      theatre?.querySelectorAll<HTMLElement>("[data-film-note]").forEach(node => {
        animations.get(node)?.cancel(); animations.delete(node);
        started.delete(node); visible.delete(node); registered.delete(node); seen.current.delete(node);
        watched.forEach((group, target) => {
          const remaining = group.filter(item => item !== node);
          if (!remaining.length) { observer.unobserve(target); watched.delete(target); }
          else watched.set(target, remaining);
        });
        delete node.dataset.scrollState; delete node.dataset.scrollEntrance;
        if (node.offsetWidth) register(node, nodes.size);
      });
    };
    root.addEventListener("change", filmChoice);
    // Native About choices work through CSS without JavaScript. Only the
    // selected explanation replays; pictures, labels and the project link stay put.
    const aboutStoryChoice = (event: Event) => {
      if (!(event.target instanceof HTMLInputElement) || event.target.name !== "about-story") return;
      event.target.closest("[data-about-story]")?.querySelectorAll<HTMLElement>("[data-about-story-copy]").forEach(node => {
        animations.get(node)?.cancel(); animations.delete(node);
        started.delete(node); visible.delete(node); registered.delete(node); seen.current.delete(node);
        watched.forEach((group, target) => {
          const remaining = group.filter(item => item !== node);
          if (!remaining.length) { observer.unobserve(target); watched.delete(target); }
          else watched.set(target, remaining);
        });
        delete node.dataset.scrollState; delete node.dataset.scrollEntrance;
        if (node.offsetWidth && getComputedStyle(node).visibility !== "hidden") register(node, nodes.size);
      });
    };
    root.addEventListener("change", aboutStoryChoice);
    const changes = new MutationObserver(records => {
      if (!scanFrame && records.some(record => Array.from(record.addedNodes).some(node => node instanceof Element))) scanFrame = requestAnimationFrame(scan);
    });
    changes.observe(root, { childList: true, subtree: true });
    const sync = () => {
      flight?.sync(document.hidden || menu.current);
      externalFlight?.sync(document.hidden || menu.current);
      washingDrone?.sync(document.hidden || menu.current);
      if (document.hidden || menu.current) animations.forEach((_, node) => complete(node));
      else visible.forEach(node => start(node));
    };
    suspend.current = sync;
    const focus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      nodes.forEach(node => {
        if (node.hasAttribute("data-inspection-arrival")) return;
        if (node.contains(event.target as Node) || (event.target as Element).contains(node)) {
          started.add(node); seen.current.add(node); complete(node);
        }
      });
    };
    document.addEventListener("visibilitychange", sync);
    root.addEventListener("focusin", focus);
    return () => {
      flight?.destroy();
      externalFlight?.destroy();
      washingDrone?.destroy();
      observer.disconnect(); changes.disconnect(); cancelAnimationFrame(scanFrame); cancelAnimationFrame(choiceFrame);
      animations.forEach(animation => animation.cancel());
      nodes.forEach(node => { delete node.dataset.scrollEntrance; delete node.dataset.scrollState; });
      document.removeEventListener("visibilitychange", sync); root.removeEventListener("focusin", focus);
      root.removeEventListener("toggle", inspectionToggle, true);
      root.removeEventListener("change", filmChoice);
      root.removeEventListener("change", aboutStoryChoice);
      suspend.current = () => {};
    };
  }, [paused]);
  return <span ref={marker} hidden />;
}
