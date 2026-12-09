import Image from "next/image";
import { SkyIRouteLink } from "./SkyIRouteLink";
import { ArrowDown, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { getSkyridersUrl } from "@/config/site";
import { externalInspections as content, externalEnquiryHref } from "@/content/skyi-external-inspections";
import { internalInspectionHref } from "@/content/skyi-internal-inspections";
import { SkyIProvider } from "./SkyIProvider";
import { SkyINavigation } from "./SkyINavigation";
import { SkyIFooter } from "./SkyIFooter";
import { SkyIReveals } from "./SkyIReveals";
import { SkyIExternalFilm } from "./SkyIInspectionFilms";
import { SkyIExternalAircraft } from "./SkyIExternalAircraft";
import foundation from "./SkyI.module.css";
import styles from "./SkyIExternalInspections.module.css";
import "@/styles/skyi-tokens.css";

// Conceptual linework: asset context, never a measured survey or inspection result.
function AssetDrawing({ kind }: { kind: string }) {
  return <svg viewBox="0 0 600 420" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset="0" data-skyi-reveal="exterior-trace" data-scroll-delay="450">
      {kind === "building" && <><path pathLength={1} d="m70 175 270-106 198 92v169L269 410 70 308V175Zm0 0 199 102 269-116M269 277v133M340 69v105"/><path pathLength={1} d="m95 173 245-84 172 73-243 90L95 173Z"/><path pathLength={1} d="m95 212 149 76m-149-28 149 76m46-38 225-74m-225 121 225-74M121 200v116m46-93v116m46-93v117m115-84v113m53-130v113m52-130v115m52-132v116" opacity=".55"/></>}
      {kind === "tower" && <><ellipse pathLength={1} cx="300" cy="64" rx="66" ry="22"/><path pathLength={1} d="M234 64c14 94 34 155-23 292 0 29 178 29 178 0-57-137-37-198-23-292M234 64c0 28 132 28 132 0M224 324c0 29 152 29 152 0M246 174c0 22 108 22 108 0"/><path pathLength={1} d="m257 92 1 240m85-240-1 240M185 369h230M211 356v30m178-30v30M389 300h73v-99l-37-25-36 25m0 48h73m-36-73v124" opacity=".55"/></>}
      {kind === "tank" && <><ellipse pathLength={1} cx="300" cy="90" rx="171" ry="55"/><path pathLength={1} d="M129 90v244c0 31 77 55 171 55s171-24 171-55V90M129 334c0-31 77-55 171-55s171 24 171 55M300 35v354"/><path pathLength={1} d="M129 172c0 31 77 55 171 55s171-24 171-55M129 254c0 31 77 55 171 55s171-24 171-55m-322 40L421 114m-272 200L421 134M421 114v20M149 294v20M114 334v-60m372 60v-60" opacity=".55"/></>}
    </g>
  </svg>;
}

export function SkyIExternalInspections({ skyridersHref }: { skyridersHref: string }) {
  const sisterUrl = getSkyridersUrl(skyridersHref);
  return <SkyIProvider className={`sky-i-foundation ${styles.page}`}>
    <a className={foundation.skip} href="#external-title">Skip to content</a>
    <SkyINavigation sisterUrl={sisterUrl} page="external" />
    <main id="skyi-main">
      <section id="opening" className={styles.hero} aria-labelledby="external-title" tabIndex={-1}>
        <div className={styles.heroImage} aria-hidden="true" data-skyi-reveal="exterior-horizon" data-skyi-reveal-trigger="#opening"><Image src={content.applications[0].image} alt="" fill sizes="100vw" loading="eager" /></div>
        <div data-external-reading className={`${styles.container} ${styles.heroContent}`}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb} data-skyi-reveal="inspection-left"><SkyIRouteLink href="/home/">Home</SkyIRouteLink><span>/</span><a href="/home/#services">Services</a><span>/</span><span aria-current="page">External inspections</span></nav>
          <p className={styles.eyebrow} data-skyi-reveal="inspection-left" data-scroll-delay="80">Sky I / External inspections</p>
          <h1 id="external-title" tabIndex={-1}><span className={styles.mask}><span data-skyi-reveal="exterior-word" data-scroll-delay="120">The outside.</span></span> <span className={styles.mask}><em data-skyi-reveal="exterior-word" data-scroll-delay="260">In clearer detail.</em></span></h1>
          <div className={styles.heroExhibit}>
            <svg className={styles.heroContours} viewBox="0 0 700 450" fill="none" aria-hidden="true" data-skyi-reveal="exterior-diagram" data-scroll-delay="220"><g stroke="currentColor"><ellipse cx="350" cy="245" rx="320" ry="140"/><ellipse cx="350" cy="245" rx="246" ry="100"/><path d="M30 245h640M350 70v345" strokeDasharray="3 12"/><path d="m100 348 500-206m-467 32 434 189" opacity=".45"/></g></svg>
            <div className={styles.heroAircraft} data-external-slot data-service-arrival="external-inspections"><span className={styles.aircraftFallback} data-external-fallback><Image src="/drone-assets/phantom/reference/phantom-perspective.png" alt="Illustrative Phantom 4 drone model with its camera and landing gear" width={1800} height={1200} sizes="(max-width: 767px) 110vw, 62vw" fetchPriority="high" loading="eager" /></span></div>
          </div>
          <div className={styles.heroFoot}>
            <p className={styles.lead} data-skyi-reveal="inspection-rise" data-scroll-delay="380">{content.introduction}</p>
            <div className={styles.heroActions} data-skyi-reveal="contact-fade" data-scroll-delay="460"><a href="#external-assets" className={styles.textLink}>Explore the exterior <ArrowDown size={19} aria-hidden="true" /></a><SkyIRouteLink href={externalEnquiryHref} className={styles.quietLink}>Discuss your asset <ArrowUpRight size={18} aria-hidden="true" /></SkyIRouteLink></div>
          </div>
          <p className={styles.equipmentNote} data-skyi-reveal="contact-fade">Equipment selected for your brief.</p>
          <button className={styles.motionControl} type="button" data-external-pause aria-pressed="false" hidden>Pause drone motion</button>
          <p className={styles.imageNote}>Illustrative building environment</p>
        </div>
      </section>

      <section id="external-assets" className={styles.assets} aria-labelledby="assets-title" tabIndex={-1}>
        <div data-external-reading className={styles.container}>
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow} data-skyi-reveal="inspection-left">The asset / Change your perspective</p><h2 id="assets-title" data-skyi-reveal="inspection-title-left">Different structures.<br /><em>Specific questions.</em></h2></div><p className={styles.body} data-skyi-reveal="inspection-right">Choose the outside you need to understand. The surface, its surroundings and your inspection question shape the view.</p></div>
          <div className={styles.assetChoices}>
            {content.applications.map((asset, index) => <details key={asset.id} name="external-inspection-asset" className={styles.assetItem} open={index === 0} data-inspection-choice>
              <summary data-skyi-reveal="inspection-choice" data-scroll-delay={index * 80}><span>{asset.title}</span><Plus size={21} strokeWidth={1.2} aria-hidden="true" /></summary>
              <div className={styles.assetBody}>
                <span className={styles.assetAirspace} data-external-airspace aria-hidden="true" />
                <div className={styles.assetSceneFrame} data-inspection-scene-frame><figure className={styles.assetScene} data-skyi-reveal="exterior-scene"><Image src={asset.image} alt={asset.alt} fill sizes="(max-width: 767px) 90vw, 1440px" quality={90} /><figcaption>Illustrative environment</figcaption></figure></div>
                <p className={styles.assetWord} aria-hidden="true" data-skyi-reveal="exterior-word">{asset.word}</p>
                <div className={styles.assetDrawing} data-skyi-reveal="exterior-diagram" data-scroll-delay="300"><AssetDrawing kind={asset.drawing} /><span>Conceptual asset outline</span></div>
                <div className={styles.assetCopy} data-external-look data-skyi-reveal="contact-fade" data-scroll-delay="160"><p className={styles.eyebrow}>{asset.label}</p><h3>{asset.heading}</h3><p>{asset.body}</p><ul aria-label="Areas to discuss">{asset.areas.map(area => <li key={area}>{area}</li>)}</ul><SkyIRouteLink href={externalEnquiryHref} className={styles.textLink}>Discuss this asset <ArrowUpRight size={18} aria-hidden="true" /></SkyIRouteLink></div>
              </div>
            </details>)}
          </div>
          <p className={styles.scopeNote}>Inspection access, coverage and equipment are assessed for your site. These illustrations show generic settings.</p>
        </div>
      </section>

      <section id="external-perspective" className={styles.perspective} aria-labelledby="perspective-title" tabIndex={-1}>
        <div data-external-reading className={styles.container}>
          <p className={styles.eyebrow} data-skyi-reveal="inspection-left">The perspective / Context meets detail</p>
          <h2 id="perspective-title" className={styles.perspectiveTitle}><span className={styles.mask}><span data-skyi-reveal="exterior-word">First, the <em>whole.</em></span></span><span className={styles.mask}><span data-skyi-reveal="exterior-word" data-scroll-delay="160">Then, the <em>detail.</em></span></span></h2>
          <div className={styles.perspectiveStage}>
            <div className={styles.overviewFrame} data-inspection-scene-frame><figure className={styles.overview} data-skyi-reveal="exterior-horizon"><Image src={content.applications[0].image} alt="Illustrative overview of a building exterior showing the relationship between roof and facade" fill sizes="(max-width: 767px) 90vw, 75vw" quality={90} /><figcaption>The wider context <span>Illustrative building exterior</span></figcaption></figure></div>
            <div className={styles.detailFrame} data-inspection-scene-frame><figure className={styles.detailLens} data-skyi-reveal="exterior-lens" data-scroll-delay="300"><Image src={content.applications[0].image} alt="" fill sizes="(max-width: 767px) 45vw, 30vw" quality={90} /><figcaption>A closer viewpoint</figcaption></figure></div>
            <svg className={styles.contextLines} viewBox="0 0 1200 600" fill="none" preserveAspectRatio="none" aria-hidden="true" data-skyi-reveal="exterior-diagram" data-scroll-delay="400"><g stroke="currentColor"><path d="M650 120h180v220h-80M655 120h-45v60m220 220v60H590v-60m235-280 155 70M830 460l150-40"/><path d="M630 150h170v280H630z" strokeDasharray="3 9"/></g></svg>
          </div>
          <div className={styles.outputRows}>{content.outputs.map((output, index) => <div key={output.title} data-skyi-reveal={index === 1 ? "inspection-rise" : index === 0 ? "inspection-left" : "inspection-right"} data-scroll-delay={index * 100}><span aria-hidden="true">0{index + 1}</span><h3>{output.title}</h3><p>{output.body}</p></div>)}</div>
          <p className={styles.scopeNote}>Illustrative building views. Inspection coverage and the handover format are agreed for your asset.</p>
          <SkyIExternalFilm />
        </div>
      </section>

      <section id="external-planning" className={styles.planning} aria-labelledby="planning-title" tabIndex={-1}>
        <div className={styles.planningImage} aria-hidden="true" data-skyi-reveal="inspection-panorama"><Image src={content.applications[2].image} alt="" fill sizes="100vw" quality={90} /></div>
        <div data-external-reading className={`${styles.container} ${styles.planningContent}`}>
          <div className={styles.planningGrid}>
            <div className={styles.planningIntro}>
              <p className={styles.eyebrow} data-skyi-reveal="inspection-left">The brief / Before the viewpoint</p>
              <h2 id="planning-title" data-skyi-reveal="inspection-title-left">A good inspection<br />starts <em>on the ground.</em></h2>
              <span className={styles.planningAirspace} data-external-airspace aria-hidden="true" />
            </div>
            <div className={styles.planningSteps} data-external-look>{content.planning.map((step, index) => <div key={step.title} className={styles.planningStep} data-skyi-reveal="exterior-step" data-scroll-delay={index * 160}><span className={styles.stepPoint} aria-hidden="true">0{index + 1}</span><h3>{step.title}</h3><p>{step.body}</p></div>)}</div>
          </div>
          <div className={styles.planningFoot}><SkyIRouteLink href={externalEnquiryHref} className={styles.textLink} data-skyi-reveal="contact-fade">Bring us your inspection question <ArrowUpRight size={19} aria-hidden="true" /></SkyIRouteLink><span>Illustrative storage environment</span></div>
        </div>
      </section>

      <section id="external-questions" className={styles.questions} aria-labelledby="questions-title" tabIndex={-1}>
        <div data-external-reading className={`${styles.container} ${styles.questionsGrid}`}>
          <div><p className={styles.eyebrow} data-skyi-reveal="inspection-left">Before we look outside</p><h2 id="questions-title" data-skyi-reveal="inspection-title-left">A few useful<br /><em>questions.</em></h2><p className={styles.body} data-skyi-reveal="inspection-rise">Practical answers to help shape the brief. Your asset and its conditions come first.</p></div>
          <div className={styles.faq}>{content.questions.map((item, index) => <details key={item.question} name="external-inspection-faq" data-skyi-reveal="inspection-note" data-scroll-delay={index * 60}><summary>{item.question}<Plus size={20} aria-hidden="true" strokeWidth={1.2} /></summary><p>{item.answer}</p></details>)}</div>
        </div>
      </section>

      <section id="external-enquiry" className={styles.enquiry} aria-labelledby="enquiry-title" tabIndex={-1}>
        <div className={styles.enquiryImage} aria-hidden="true" data-skyi-reveal="inspection-panorama" data-skyi-reveal-trigger="#external-enquiry"><Image src={content.applications[1].image} alt="" fill sizes="100vw" quality={90} /></div>
        <div data-external-reading className={styles.container}><p className={styles.eyebrow} data-skyi-reveal="inspection-left">Your asset. A different perspective.</p><h2 id="enquiry-title"><span className={styles.mask}><span data-skyi-reveal="exterior-word">What needs</span></span><span className={styles.mask}><em data-skyi-reveal="exterior-word" data-scroll-delay="120">a closer look?</em></span></h2><div className={styles.enquiryAction} data-skyi-reveal="contact-fade"><p>Share the site, the structure and the detail that matters.</p><SkyIRouteLink href={externalEnquiryHref} className={styles.enquiryLink}><span>Plan an external inspection</span><ArrowUpRight size={32} strokeWidth={1.2} aria-hidden="true" /></SkyIRouteLink></div><div className={styles.related}><SkyIRouteLink href={internalInspectionHref} data-skyi-reveal="inspection-left">Need to look inside?<span>Explore internal inspections <ArrowRight size={18} aria-hidden="true" /></span></SkyIRouteLink><p>Illustrative industrial environment</p></div></div>
      </section>
    </main>
    <SkyIExternalAircraft />
    <SkyIReveals />
    <SkyIFooter sisterUrl={sisterUrl} homeBase="/home/" />
  </SkyIProvider>;
}
