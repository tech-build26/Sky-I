"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { skyISolutions } from "@/content/skyi-solutions";
import { skyIHero } from "@/content/skyi-hero";
import styles from "./SkyIHero.module.css";
import { useHeroPhantom } from "./useHeroPhantom";
import { leavesFragment, SkyIRouteLink } from "./SkyIRouteLink";

// Visible opaque bounds of the supplied PNGs. CSS offsets retain the originals
// while aligning cage / landing gear on one shared baseline.
const cutouts = [
  { aspect: "881 / 730", width: "181.612%", left: "-40.863%", top: "-16.849%" },
  { aspect: "1464 / 850", width: "184.24%", left: "-42.12%", top: "-60.7%" },
  { aspect: "1234 / 741", width: "101.621%", left: "-.81%", top: "-37.112%" },
] as const;

export function SkyIDrone() {
  const router = useRouter();
  const phantomSlot = useRef<HTMLSpanElement>(null);
  useHeroPhantom(phantomSlot);
  return <div className={styles.choices} aria-label="Choose a drone service" data-parallax-layer="3">
    {skyISolutions.map((solution, index) => <SkyIRouteLink
      key={solution.id}
      className={styles.choice}
      style={{ "--hover-roll": index === 1 ? "1.5deg" : "-1.5deg" } as CSSProperties}
      href={solution.href}
      data-hero-choice
      onPointerEnter={event => { if (event.pointerType === "mouse" && !leavesFragment(solution.href)) router.prefetch(solution.href); }}
    >
      <span className={`${styles.art} ${index === 0 ? styles.internal : ""}`} aria-hidden="true" data-hero-enter={index === 0 ? "left" : index === 1 ? "up" : "right"} data-hero-delay={240 + index * 120}>
        <span className={styles.shadow} />
        <span ref={index === 1 ? phantomSlot : undefined} className={`${styles.arrival} ${index === 1 ? styles.phantomArrival : ""}`} data-hero-art style={{ "--cutout-aspect": cutouts[index].aspect, "--cutout-width": cutouts[index].width, "--cutout-left": cutouts[index].left, "--cutout-top": cutouts[index].top } as CSSProperties}>
          {index === 1
            ? <Image src="/drone-assets/phantom/reference/phantom-front.png" alt="" width={1800} height={1200} sizes="(max-width: 767px) 70vw, (min-width: 1920px) 925px, 53vw" loading="eager" />
            : <Image src={solution.image} alt="" width={solution.width} height={solution.height} sizes={index === 0 ? "(max-width: 767px) 75vw, (min-width: 1920px) 920px, 53vw" : "(max-width: 767px) 45vw, (min-width: 1920px) 590px, 34vw"} loading="eager" />}
        </span>
      </span>
      <span className={styles.copy}>
        <span className={styles.titleRow}>
          <span className={styles.revealMask}><span className={styles.serviceTitle} data-hero-enter={index === 1 ? "right" : "left"} data-hero-delay={360 + index * 120}>{solution.back}<br /> {solution.front}</span></span>
          <span className={styles.arrow} aria-hidden="true" data-hero-enter="right" data-hero-delay={440 + index * 100}><ArrowUpRight strokeWidth={1.25} /></span>
        </span>
        <span className={styles.caption} data-hero-enter="up" data-hero-delay={460 + index * 100}>{skyIHero.captions[solution.id]}</span>
      </span>
    </SkyIRouteLink>)}
  </div>;
}
