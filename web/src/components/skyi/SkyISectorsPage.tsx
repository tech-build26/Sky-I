import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { homeHref } from "@/config/brands";
import { contactHref } from "@/content/skyi-contact";
import { safetyHref } from "@/content/skyi-safety";
import { skyISectors, type SkyIIndustry } from "@/content/skyi-sectors";
import { SkyIFooter } from "./SkyIFooter";
import { SkyINavigation } from "./SkyINavigation";
import { SkyIProvider } from "./SkyIProvider";
import { SkyIReveals } from "./SkyIReveals";
import { IsolationBoundary, SectorElevation } from "./SkyISectorDrawings";
import shared from "./SkyI.module.css";
import styles from "./SkyISectorsPage.module.css";
import "@/styles/skyi-tokens.css";

function IndustryChapter({ chapter }: { chapter: SkyIIndustry }) {
  const { id, number, title, label, description, brief, image, services } = chapter;
  return <section id={id} className={styles.chapter} aria-labelledby={`${id}-title`} tabIndex={-1}>
    <header className={styles.chapterHeading} data-skyi-reveal="sector-detail">
      <span className={styles.chapterNumber} aria-hidden="true">{number}</span>
      <div><p className={styles.kicker}>{label}</p><h2 id={`${id}-title`}>{title}</h2></div>
    </header>
    <figure className={styles.scene}>
      <div className={styles.crop} data-inspection-scene-frame>
        <Image src={image.src} alt={image.alt} fill fetchPriority={id === "power-generation" ? "high" : undefined}
          sizes={id === "power-generation" ? "(max-width: 1511px) 90vw, 1360px" : "(max-width: 767px) 90vw, (max-width: 1511px) 44vw, 665px"}
          style={{ objectPosition: image.position }} data-skyi-reveal="sector-scene" />
      </div>
      <figcaption><span>{image.caption}</span><span>Illustration</span></figcaption>
    </figure>
    <div className={styles.chapterCopy}>
      <p className={styles.summary} data-skyi-reveal="sector-detail" data-scroll-delay="70">{description}</p>
      <div className={styles.brief} data-skyi-reveal="sector-inset" data-scroll-delay="130">
        <h3>For your brief</h3><p>{brief}</p>
      </div>
      <div className={styles.actions} data-skyi-reveal="sector-fade">
        {services.map(service => <a key={service.href} href={service.href}>{service.label}<ArrowUpRight aria-hidden="true" size={17} /></a>)}
      </div>
    </div>
  </section>;
}

export function SkyISectorsPage() {
  const { industries, isolation } = skyISectors;
  const sisterUrl = homeHref("skyi", "skyriders");
  return <SkyIProvider className={`sky-i-foundation ${styles.page}`} nativeScroll>
    <a className={shared.skip} href="#sectors-title">Skip to content</a>
    <SkyINavigation sisterUrl={sisterUrl} page="sectors" />
    <main id="skyi-main">
      <section id="opening" className={styles.hero} aria-labelledby="sectors-title">
        <div className={styles.masthead}>
          <p className={styles.kicker}><span aria-hidden="true" />Sky I / Sectors</p>
          <h1 id="sectors-title" tabIndex={-1}>Industrial drone<br className={styles.titleBreak} /> <em>inspections.</em></h1>
          <p className={styles.lead} data-skyi-reveal="sector-detail" data-scroll-delay="80">A field guide to the assets we can help you see, from boiler interiors to mine processing structures and petroleum storage.</p>
        </div>
        <figure className={styles.elevation} data-skyi-reveal="sector-inset" data-scroll-delay="120">
          <figcaption><span>Asset elevations</span><span>Concept drawing</span></figcaption>
          <SectorElevation />
          <div className={styles.elevationLabels} aria-hidden="true"><span>Boiler</span><span>Process silo</span><span>Storage tank</span></div>
        </figure>
      </section>
      <div className={styles.chapters}>
        {industries.map(chapter => <IndustryChapter key={chapter.id} chapter={chapter} />)}
        <section id={isolation.id} className={styles.chapter} aria-labelledby="isolation-title" tabIndex={-1}>
          <header className={styles.chapterHeading} data-skyi-reveal="sector-detail">
            <span className={styles.chapterNumber} aria-hidden="true">{isolation.number}</span>
            <div><p className={styles.kicker}>{isolation.label}</p><h2 id="isolation-title">{isolation.title}</h2></div>
          </header>
          <div className={styles.preparation}>
            <div>
              <p className={styles.summary} data-skyi-reveal="sector-detail">{isolation.description}</p>
              <dl className={styles.discussion} data-skyi-reveal="sector-detail" data-scroll-delay="100">
                {isolation.discussion.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.description}</dd></div>)}
              </dl>
            </div>
            <figure className={styles.boundary} data-skyi-reveal="sector-inset" data-scroll-delay="160">
              <IsolationBoundary />
              <figcaption><span>Inspection boundary</span><span>Concept drawing</span></figcaption>
            </figure>
          </div>
          <div className={styles.actions} data-skyi-reveal="sector-fade"><a href={safetyHref}>Safety & preparation <ArrowUpRight size={17} aria-hidden="true" /></a></div>
        </section>
      </div>
      <section id="contact" className={styles.closing} aria-labelledby="sector-enquiry-title">
        <div data-skyi-reveal="sector-detail">
          <p className={styles.kicker}>Inspection enquiries</p>
          <h2 id="sector-enquiry-title">What do you <em>need to see?</em></h2>
          <p>Send us the site, the asset and the question you need answered.</p>
        </div>
        <a href={contactHref} data-skyi-reveal="sector-fade">Discuss an inspection <ArrowUpRight size={20} aria-hidden="true" /></a>
      </section>
    </main>
    <SkyIReveals />
    <SkyIFooter sisterUrl={sisterUrl} homeBase="/home/" />
  </SkyIProvider>;
}
