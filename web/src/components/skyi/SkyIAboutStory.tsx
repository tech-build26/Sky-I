import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { skyIAboutStory as content } from "@/content/skyi-about-page";
import { SkyIClientLogos } from "./SkyIClientLogos";
import { SkyIAboutTeam } from "./SkyIAboutTeam";
import styles from "./SkyIAboutStory.module.css";

export function SkyIAboutStory() {
  return <div className={styles.story}>
    <nav className={styles.chapterNav} aria-label="On this page">
      <span>Explore About Sky I <ArrowDown size={16} aria-hidden="true" /></span>
      <div>{content.navigation.map(item => <a href={item.href} key={item.href}>{item.label}</a>)}</div>
    </nav>

    <section id="about-perspective" className={styles.perspective} aria-labelledby="about-perspective-title" tabIndex={-1}>
      <div className={styles.wrap}>
        <p className={styles.kicker} data-skyi-reveal="left">{content.perspective.eyebrow}</p>
        <div className={styles.perspectiveHeading}>
          <h2 id="about-perspective-title" className={styles.statement}>
            <span data-skyi-reveal="about-question">{content.perspective.lead}</span>
            <em data-skyi-reveal="right" data-scroll-delay="100">{content.perspective.emphasis}</em>
          </h2>
          <p className={styles.opening} data-skyi-reveal="left" data-scroll-delay="160">{content.perspective.opening}</p>
        </div>
        <div className={styles.perspectiveBody}>
          <figure className={styles.purposeScene}>
            <div className={styles.sceneFrame} data-inspection-scene-frame="">
              <div className={styles.scenePhoto} data-skyi-reveal="about-field" data-scroll-delay="100"><Image src={content.perspective.image} alt={content.perspective.imageAlt} fill sizes="(max-width: 767px) 90vw, (max-width: 1099px) 52vw, 58vw" quality={90} /></div>
              <svg className={styles.sceneOutline} viewBox="0 0 800 540" preserveAspectRatio="none" fill="none" aria-hidden="true" data-skyi-reveal="about-lines" data-scroll-delay="260"><path d="M1 96V1H140M660 1H799V96M799 444V539H660M140 539H1V444" /></svg>
              <span className={styles.imageNote} data-skyi-reveal="about-rule" data-scroll-delay="320">{content.perspective.imageNote}</span>
            </div>
            <figcaption>{content.perspective.caption}</figcaption>
          </figure>
          <div className={styles.perspectiveCopy}>
            <ol className={styles.purposeSteps}>
              {content.perspective.steps.map((step, index) => <li key={step.title} data-skyi-reveal={index % 2 ? "about-rule" : "right"} data-scroll-delay={index * 100}>
                <span className={styles.stepNumber} aria-hidden="true">0{index + 1}</span>
                <div><h3>{step.title}</h3><p>{step.body}</p></div>
              </li>)}
            </ol>
            <a className={styles.textLink} href="/home/#services" data-skyi-reveal="contact-fade">{content.perspective.action}<ArrowUpRight aria-hidden="true" size={21} /></a>
          </div>
        </div>
      </div>
    </section>

    <SkyIAboutTeam />
    <SkyIClientLogos />
  </div>;
}
