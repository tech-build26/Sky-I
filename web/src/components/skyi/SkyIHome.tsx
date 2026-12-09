// ===== Sky I service-first hero =====
import { getSkyridersUrl } from "@/config/site";
import Image from "next/image";
import { SkyIProvider } from "./SkyIProvider";
import { SkyINavigation } from "./SkyINavigation";
import { SkyIFooter } from "./SkyIFooter";
import { SkyIDrone } from "./SkyIDrone";
import { SkyISections } from "./SkyISections";
import { SkyILegacyHomeRedirect } from "./SkyILegacyHomeRedirect";
import { SkyIReveals } from "./SkyIReveals";
import { SkyIHeroMotion } from "./SkyIHeroMotion";
import { SkyIHeroBenefits } from "./SkyIHeroBenefits";
import { SkyIParallaxTransition } from "./SkyIParallaxTransition";
import { SkyIAbout } from "./SkyIAbout";
import { skyIHero } from "@/content/skyi-hero";
import styles from "./SkyI.module.css";
import hero from "./SkyIHero.module.css";
import "@/styles/skyi-tokens.css";

export function SkyIHome({ skyridersHref }: { skyridersHref: string }) {
  const sisterUrl = getSkyridersUrl(skyridersHref);
  return <SkyIProvider className="sky-i-foundation">
    <SkyILegacyHomeRedirect />
    {/* ===== Keyboard access ===== */}
    <a className={styles.skip} href="#skyi-title">Skip to content</a>
    {/* ===== Independent identity and floating navigation ===== */}
    <SkyINavigation sisterUrl={sisterUrl} />
    {/* ===== Hero Section ===== */}
    <main id="skyi-main">
      <SkyIParallaxTransition>
      <section id="opening" className={`${styles.opening} ${hero.hero}`} aria-labelledby="skyi-title" tabIndex={-1} data-parallax-layers>
        <div className={hero.backdrop} aria-hidden="true" data-parallax-layer="1"><Image src="/images/skyi/charcoal-studio-floor-20261012.png" alt="" fill sizes="100vw" fetchPriority="high" loading="eager" /></div>
        <span className={hero.vertical} data-service-gust="left" data-hero-enter="left">SKY I / DRONE SERVICES</span>
        <div className={hero.introduction} data-parallax-layer="2">
            <p className={hero.eyebrow} data-service-gust="up" data-hero-enter="left">{skyIHero.eyebrow}</p>
            <h1 id="skyi-title" className={`${hero.heading} ${hero.revealMask}`} tabIndex={-1} aria-label="What do you need us to do?" data-service-gust="up">
              <span data-hero-enter="up" data-hero-delay="70" aria-hidden="true">What do you <em>{[..."need"].map((letter, index) =>
                <span key={index} className={hero.gustLetter} data-service-gust={["northwest", "up", "right", "up"][index]}>{letter}</span>
              )}</em> us to do?</span>
            </h1>
            <p className={hero.description} data-service-gust="up" data-hero-enter="right" data-hero-delay="120">{skyIHero.description}</p>
        </div>
        <SkyIDrone />
        <SkyIHeroBenefits />
      </section>
      <SkyIAbout sisterUrl={sisterUrl} />
      </SkyIParallaxTransition>
      <SkyISections />
    </main>
    <SkyIReveals />
    <SkyIHeroMotion />
    {/* ===== Footer Section ===== */}
    <SkyIFooter sisterUrl={sisterUrl} />
  </SkyIProvider>;
}
