"use client";

import { useEffect, useRef, useState } from "react";
import { Play, ArrowUpRight } from "lucide-react";
import type { InspectionFilm } from "@/content/skyi-inspection-films";
import { useSkyIMotion } from "./SkyIProvider";
import styles from "./SkyIInspectionFilms.module.css";

// User-requested playback is available with reduced motion and without JS.
// Leaving the screen, opening Menu or switching films pauses; returning never
// restarts footage without a new user action. One active inspection film at a time.
export function SkyIInspectionPlayer({ film }: { film: InspectionFilm }) {
  const video = useRef<HTMLVideoElement>(null);
  const blocked = useRef(false);
  const inView = useRef(true);
  const { menuOpen } = useSkyIMotion();
  const [state, setState] = useState<"idle" | "playing" | "paused" | "error">("idle");
  const [playHint, setPlayHint] = useState("");

  useEffect(() => {
    blocked.current = menuOpen;
    if (menuOpen) video.current?.pause();
  }, [menuOpen]);

  useEffect(() => {
    const media = video.current;
    if (!media) return;
    const pause = () => media.pause();
    const visibility = () => { if (document.hidden) pause(); };
    const otherFilm = (event: Event) => { if ((event as CustomEvent).detail !== media) pause(); };
    const guardPlay = () => {
      if (document.hidden || blocked.current || !inView.current) { pause(); return; }
      document.dispatchEvent(new CustomEvent("skyi:inspection-play", { detail: media }));
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
      if (!inView.current) pause();
    }, { threshold: 0 });
    observer.observe(media);
    document.addEventListener("visibilitychange", visibility);
    document.addEventListener("skyi:inspection-play", otherFilm);
    media.addEventListener("play", guardPlay);
    return () => {
      observer.disconnect(); pause();
      document.removeEventListener("visibilitychange", visibility);
      document.removeEventListener("skyi:inspection-play", otherFilm);
      media.removeEventListener("play", guardPlay);
    };
  }, []);

  const play = () => {
    setPlayHint("");
    // Focus the stationary native player before its overlay disappears.
    video.current?.focus({ preventScroll: true });
    void video.current?.play().catch(() => setPlayHint("Use the player controls to start the film, or open the video below."));
  };

  return <figure className={styles.film} data-film={film.id}>
    <div className={styles.screen} data-media-state={state}>
      <video ref={video} src={film.src} poster={film.poster} width={film.width} height={film.height}
        controls playsInline muted preload="none" tabIndex={0} aria-label={film.title} aria-describedby={`${film.id}-description`}
        onPlay={() => { setState("playing"); setPlayHint(""); }} onPause={() => setState(current => current === "error" ? current : "paused")}
        onEnded={() => setState("paused")} onError={() => setState("error")}>
        <a href={film.src}>Open {film.label.toLowerCase()}</a>
      </video>
      <button type="button" className={styles.play} aria-label={`Play ${film.title}`} onClick={play} hidden={state !== "idle"} data-film-play>
        <span><Play size={25} fill="currentColor" strokeWidth={1.3} aria-hidden="true" /></span><span>Play</span>
      </button>
      <noscript><style>{`[data-film-play]{display:none!important}`}</style></noscript>
    </div>
    <figcaption className={styles.filmCaption} data-skyi-reveal="contact-fade">
      <span>{film.label}<span aria-hidden="true"> · </span>{film.duration}</span>
      <a href={film.src}>Open video <ArrowUpRight size={15} aria-hidden="true" /></a>
    </figcaption>
    <p className={styles.mediaMessage} role="status">{state === "error" ? "This film couldn’t load. Open the video above to try it directly." : playHint}</p>
  </figure>;
}
