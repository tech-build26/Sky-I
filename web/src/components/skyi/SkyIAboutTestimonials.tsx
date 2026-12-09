"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { MoveHorizontal, Quote } from "lucide-react";
import { useClientReady } from "@/hooks/useClientReady";
import { skyIAboutTestimonials as testimonials } from "@/content/skyi-about-testimonials";
import { useSkyIMotion } from "./SkyIProvider";
import { shouldTurn, testimonialStep, wrap } from "./testimonial-gestures";
import { createTestimonialAutoplay } from "./testimonial-autoplay";
import styles from "./SkyIAboutTestimonials.module.css";

const pose = (depth: number) => depth === 0 ? "none" : depth === 1
  ? "translate(-14px, 14px) rotate(-3deg) scale(.97)"
  : "translate(14px, 28px) rotate(3deg) scale(.94)";

export function SkyIAboutTestimonials() {
  const ready = useClientReady();
  const { paused, menuOpen } = useSkyIMotion();
  const [index, setIndex] = useState(0);
  const [announce, setAnnounce] = useState(false);
  const deck = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ id: number; x: number; y: number; time: number; horizontal: boolean } | null>(null);
  const animations = useRef<Animation[]>([]);
  const available = useRef(true);
  const automaticTurn = useRef(false);
  const pointerBrowsing = useRef(false);

  const reset = useCallback(() => {
    automaticTurn.current = false;
    animations.current.forEach(animation => animation.cancel());
    animations.current = [];
    const pointer = gesture.current?.id;
    gesture.current = null;
    if (pointer !== undefined && deck.current?.hasPointerCapture(pointer)) deck.current.releasePointerCapture(pointer);
    if (deck.current) {
      delete deck.current.dataset.dragging;
      deck.current.querySelectorAll<HTMLElement>("[data-card]").forEach(card => {
        card.style.removeProperty("--drag-x"); card.style.removeProperty("--drag-roll");
        delete card.dataset.preview;
      });
    }
  }, []);

  // Final CSS poses take over only after React has committed the new front card.
  useLayoutEffect(() => { reset(); }, [index, reset]);

  const turn = useCallback((direction: number, manual = true) => {
    if (!deck.current || animations.current.length || !available.current) return;
    automaticTurn.current = !manual;
    setAnnounce(manual);
    const nextIndex = testimonialStep(index, direction, testimonials.length);
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) { setIndex(nextIndex); return; }
    const cards = Array.from(deck.current.querySelectorAll<HTMLElement>("[data-card]"));
    const front = cards[index];
    const width = front.getBoundingClientRect().width;
    const departure = `translate(${direction * width * .82}px, -8px) rotate(${direction * 13}deg) scale(.96)`;
    const motion = front.animate([
      { transform: getComputedStyle(front).transform, zIndex: 20 },
      { transform: departure, zIndex: 20, offset: .46 },
      { transform: departure, zIndex: 0, offset: .49 },
      { transform: pose(direction > 0 ? 1 : 2), zIndex: 0 },
    ], { duration: 720, easing: "cubic-bezier(.22,.68,.22,1)", fill: "forwards" });
    animations.current.push(motion);
    cards.forEach((card, cardIndex) => {
      if (cardIndex === index) return;
      const depth = wrap(cardIndex - nextIndex, testimonials.length);
      if (depth > 2 && wrap(cardIndex - index, testimonials.length) > 2) return;
      card.dataset.preview = "true";
      const from = getComputedStyle(card).transform;
      animations.current.push(card.animate([
        { transform: from, opacity: 1, zIndex: cardIndex === nextIndex ? 12 : 5 },
        { transform: pose(depth), opacity: depth < 3 ? 1 : 0, zIndex: cardIndex === nextIndex ? 12 : 5 },
      ], { duration: 720, easing: "cubic-bezier(.22,.68,.22,1)", fill: "forwards" }));
    });
    void motion.finished.then(() => {
      if (animations.current.includes(motion)) setIndex(nextIndex);
    }).catch(() => { /* Interrupted gestures settle at the last readable card. */ });
  }, [index, paused]);

  useEffect(() => {
    const node = deck.current;
    if (!node) return;
    let disposed = false;
    let onscreen = false;
    let readable = false;
    let hovered = matchMedia("(hover: hover)").matches && node.matches(":hover");
    const autoplay = createTestimonialAutoplay(() => turn(-1, false), {
      setTimeout: (callback, delay) => window.setTimeout(callback, delay),
      clearTimeout: id => window.clearTimeout(id),
    });
    const sync = () => {
      if (disposed) return;
      available.current = onscreen && !document.hidden && !menuOpen;
      const reading = hovered || (node.matches(":focus-within") && !pointerBrowsing.current);
      if (!available.current || paused || (automaticTurn.current && (reading || !readable))) reset();
      autoplay.sync(!available.current || !readable || paused || reading || !!gesture.current || animations.current.length > 0);
    };
    const enter = (event: globalThis.PointerEvent) => { if (event.pointerType !== "touch") hovered = true; sync(); };
    const leave = () => { hovered = false; sync(); };
    const down = () => { pointerBrowsing.current = true; if (automaticTurn.current) reset(); autoplay.sync(true); };
    const up = () => { queueMicrotask(sync); };
    const focus = () => { if (!gesture.current) pointerBrowsing.current = false; sync(); };
    const blur = () => { pointerBrowsing.current = false; queueMicrotask(sync); };
    const key = () => { pointerBrowsing.current = false; sync(); };
    const observer = new IntersectionObserver(([entry]) => {
      onscreen = entry.isIntersecting;
      readable = entry.intersectionRatio >= .6;
      sync();
    }, { threshold: [0, .6] });
    observer.observe(node);
    document.addEventListener("visibilitychange", sync);
    node.addEventListener("pointerenter", enter); node.addEventListener("pointerleave", leave);
    node.addEventListener("pointerdown", down); node.addEventListener("pointerup", up);
    node.addEventListener("pointercancel", up); node.addEventListener("lostpointercapture", up);
    node.addEventListener("focusin", focus); node.addEventListener("focusout", blur); node.addEventListener("keydown", key);
    sync();
    return () => {
      disposed = true;
      autoplay.destroy(); reset(); observer.disconnect(); document.removeEventListener("visibilitychange", sync);
      node.removeEventListener("pointerenter", enter); node.removeEventListener("pointerleave", leave);
      node.removeEventListener("pointerdown", down); node.removeEventListener("pointerup", up);
      node.removeEventListener("pointercancel", up); node.removeEventListener("lostpointercapture", up);
      node.removeEventListener("focusin", focus); node.removeEventListener("focusout", blur); node.removeEventListener("keydown", key);
    };
  }, [menuOpen, paused, turn, reset]);

  const pointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !available.current || animations.current.length) return;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, time: performance.now(), horizontal: false };
    event.currentTarget.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const pointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    const x = event.clientX - start.x, y = event.clientY - start.y;
    if (!start.horizontal) {
      if (Math.abs(y) > 12 && Math.abs(y) > Math.abs(x)) { reset(); return; }
      if (Math.abs(x) < 8 || Math.abs(x) <= Math.abs(y)) return;
      start.horizontal = true;
    }
    event.currentTarget.dataset.dragging = "true";
    const front = event.currentTarget.querySelector<HTMLElement>('[data-depth="0"]');
    const distance = Math.max(-event.currentTarget.clientWidth, Math.min(event.currentTarget.clientWidth, x));
    front?.style.setProperty("--drag-x", `${distance}px`);
    front?.style.setProperty("--drag-roll", `${distance / event.currentTarget.clientWidth * 10}deg`);
  };
  const pointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    const distance = event.clientX - start.x;
    gesture.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    delete event.currentTarget.dataset.dragging;
    if (start.horizontal && shouldTurn(distance, performance.now() - start.time, event.currentTarget.clientWidth)) turn(Math.sign(distance));
    else reset();
  };

  return <section id="about-partnership" className={styles.section} aria-labelledby="about-testimonials-title" tabIndex={-1}>
    <div className={styles.panorama} aria-hidden="true"><Image src="/images/skyi/inspection-infrastructure.png" alt="" fill sizes="100vw" quality={90} /></div>
    <div className={styles.wrap}>
      <div className={styles.layout}>
        <div className={styles.intro}>
          <p className={styles.kicker} data-skyi-reveal="left"><Quote size={20} aria-hidden="true" />Testimonials</p>
          <h2 id="about-testimonials-title"><span data-skyi-reveal="left">A closer view.</span><em data-skyi-reveal="right" data-scroll-delay="100">In their words.</em></h2>
          <p className={styles.description} data-skyi-reveal="up">Different structures. Different questions. A shared perspective on the work ahead.</p>
          <p className={styles.preview} data-skyi-reveal="up" data-scroll-delay="140"><span>Design preview</span>These ten illustrative testimonials are sample copy, not actual client endorsements.</p>
        </div>
        <div className={styles.deckEntrance} data-skyi-reveal="about-scene" data-scroll-delay="140">
          <div ref={deck} className={styles.deck} data-enhanced={ready} role="group" aria-roledescription="carousel" aria-label="Sample testimonials" aria-describedby="about-testimonial-help" tabIndex={ready ? 0 : undefined}
            onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={reset} onLostPointerCapture={() => { if (gesture.current) reset(); }}
            onKeyDown={event => {
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); turn(event.key === "ArrowLeft" ? -1 : 1); }
              if (event.key === "Home" || event.key === "End") { event.preventDefault(); reset(); setIndex(event.key === "Home" ? 0 : testimonials.length - 1); }
              if (event.key === "Escape") reset();
            }}>
            <div className={styles.cards}>
              {testimonials.map((item, cardIndex) => {
                const depth = wrap(cardIndex - index, testimonials.length);
                return <article key={item.role} className={styles.card} data-card data-depth={depth} data-hidden={depth > 2} aria-hidden={ready && depth !== 0 ? true : undefined} aria-label={`${cardIndex + 1} of ${testimonials.length}`}>
                  <div className={styles.cardTop}><span>{item.topic}</span><span className={styles.sample}>Sample testimonial</span></div>
                  <Quote className={styles.quoteMark} aria-hidden="true" strokeWidth={1.1} />
                  <blockquote><p>{item.quote}</p></blockquote>
                  <div className={styles.attribution}><strong>{item.role}</strong><span>{item.context}</span></div>
                </article>;
              })}
            </div>
          </div>
          <div className={styles.deckFooter}>
            <p id="about-testimonial-help" className={styles.gestureHint}><MoveHorizontal aria-hidden="true" size={20} /><span>Drag either way <span className={styles.keyboardHint}>or use ← →</span></span></p>
            <p className={styles.counter} aria-live={announce ? "polite" : "off"} aria-atomic="true"><span className={styles.srOnly}>{testimonials[index].role}, sample </span><strong>{String(index + 1).padStart(2, "0")}</strong><span aria-hidden="true">/</span><span>{testimonials.length}</span></p>
          </div>
        </div>
      </div>
      <p className={styles.sceneCaption}>Illustrative industrial setting</p>
    </div>
  </section>;
}
