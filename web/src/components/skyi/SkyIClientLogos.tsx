"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { skyIClients as clients } from "@/content/skyi-about-testimonials";
import { useSkyIMotion } from "./SkyIProvider";
import { wrap } from "./testimonial-gestures";
import styles from "./SkyIAboutTestimonials.module.css";

export function SkyIClientLogos() {
  const { paused, menuOpen } = useSkyIMotion();
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const animation = useRef<Animation | null>(null);
  const phase = useRef(0);
  const drag = useRef<{ id: number; x: number; y: number; time: number; scroll: number; horizontal: boolean } | null>(null);

  useEffect(() => {
    const node = viewport.current, strip = track.current;
    if (!node || !strip) return;
    let visible = false;
    let pointerBrowsing = false;
    let width = 0;
    let duration = 0;
    const clearDrag = () => {
      const pointer = drag.current?.id;
      drag.current = null; delete node.dataset.dragging;
      if (pointer !== undefined && node.hasPointerCapture(pointer)) node.releasePointerCapture(pointer);
    };
    const sync = () => {
      const suspended = !visible || document.hidden || menuOpen;
      if (suspended) clearDrag();
      if (suspended || node.matches(":hover") || (node.matches(":focus-within") && !pointerBrowsing) || drag.current) animation.current?.pause();
      else animation.current?.play();
    };
    const focus = () => { pointerBrowsing = false; sync(); };
    const resize = () => {
      const progress = duration ? Number(animation.current?.currentTime || 0) / duration : phase.current;
      animation.current?.cancel();
      animation.current = null;
      if (paused) { delete node.dataset.animated; return; }
      // Each identical group includes its trailing gap, so the join is seamless.
      node.dataset.animated = "true";
      node.scrollLeft = 0;
      width = strip.children[0].getBoundingClientRect().width;
      duration = width / 46 * 1000;
      animation.current = strip.animate([{ transform: `translateX(-${width}px)` }, { transform: "translateX(0)" }], { duration, iterations: Infinity, easing: "linear" });
      animation.current.currentTime = wrap(progress, 1) * duration;
      sync();
    };
    const down = (event: PointerEvent) => {
      if (event.button !== 0 || !visible || menuOpen || document.hidden) return;
      // Pointer browsing must resume on leave; keyboard focus holds separately.
      event.preventDefault();
      pointerBrowsing = true;
      animation.current?.pause();
      node.setPointerCapture(event.pointerId);
      drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, time: Number(animation.current?.currentTime || 0), scroll: node.scrollLeft, horizontal: false };
    };
    const move = (event: PointerEvent) => {
      const start = drag.current;
      if (!start || start.id !== event.pointerId) return;
      const x = event.clientX - start.x, y = event.clientY - start.y;
      if (!start.horizontal) {
        if (Math.abs(y) > 12 && Math.abs(y) > Math.abs(x)) { clearDrag(); sync(); return; }
        if (Math.abs(x) < 8 || Math.abs(x) <= Math.abs(y)) return;
        start.horizontal = true;
      }
      node.dataset.dragging = "true";
      if (animation.current) animation.current.currentTime = wrap(start.time + x / width * duration, duration);
      else node.scrollLeft = start.scroll - x;
    };
    const up = () => { clearDrag(); sync(); };
    const key = (event: KeyboardEvent) => {
      pointerBrowsing = false; sync();
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const time = Number(animation.current?.currentTime || 0);
      if (animation.current) animation.current.currentTime = event.key === "Home" ? 0 : event.key === "End" ? duration - node.clientWidth / width * duration : wrap(time + (event.key === "ArrowRight" ? 204 : -204) / width * duration, duration);
      else node.scrollLeft = event.key === "Home" ? 0 : event.key === "End" ? node.scrollWidth : node.scrollLeft + (event.key === "ArrowRight" ? 204 : -204);
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(node);
    const size = new ResizeObserver(resize);
    size.observe(strip.children[0]);
    node.dataset.interactive = "true";
    resize();
    document.addEventListener("visibilitychange", sync);
    node.addEventListener("pointerenter", sync); node.addEventListener("pointerleave", sync);
    node.addEventListener("focusin", focus); node.addEventListener("focusout", sync);
    node.addEventListener("pointerdown", down); node.addEventListener("pointermove", move);
    node.addEventListener("pointerup", up); node.addEventListener("pointercancel", up); node.addEventListener("lostpointercapture", up);
    node.addEventListener("keydown", key);
    return () => {
      if (duration && animation.current) phase.current = wrap(Number(animation.current.currentTime || 0) / duration, 1);
      clearDrag(); animation.current?.cancel(); animation.current = null;
      delete node.dataset.animated;
      delete node.dataset.interactive;
      observer.disconnect(); size.disconnect();
      document.removeEventListener("visibilitychange", sync);
      node.removeEventListener("pointerenter", sync); node.removeEventListener("pointerleave", sync);
      node.removeEventListener("focusin", focus); node.removeEventListener("focusout", sync);
      node.removeEventListener("pointerdown", down); node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerup", up); node.removeEventListener("pointercancel", up); node.removeEventListener("lostpointercapture", up);
      node.removeEventListener("keydown", key);
    };
  }, [paused, menuOpen]);

  return <section id="about-partnership" className={styles.clients} aria-labelledby="about-clients-title">
    <div className={styles.clientsHeading} data-skyi-reveal="about-rule"><span aria-hidden="true" /><h2 id="about-clients-title">A selection of our clients</h2><span aria-hidden="true" /></div>
    <div className={styles.logoEntrance} data-skyi-reveal="up" data-scroll-delay="100">
      <div ref={viewport} className={styles.logoWindow} tabIndex={0} role="region" aria-label="Client logos. Hover or focus to hold. Drag left or right, or use the arrow keys." data-lenis-prevent>
        <div ref={track} className={styles.logoTrack}>
          {[0, 1].map(copy => <ul key={copy} className={styles.logoGroup} aria-label={copy === 0 ? "Clients" : undefined} aria-hidden={copy === 1 ? true : undefined} data-copy={copy}>
            {clients.map(client => <li key={client.slug}><Image src={`/images/skyi/clients/${client.slug}.webp`} alt={copy ? "" : client.name} width={180} height={90} draggable={false} unoptimized /></li>)}
          </ul>)}
        </div>
      </div>
    </div>
  </section>;
}
