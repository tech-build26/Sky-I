import Image from "next/image";
import { SkyIRouteLink } from "./SkyIRouteLink";
import { ArrowDown, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { getSkyridersUrl } from "@/config/site";
import { internalInspections as content, internalEnquiryHref } from "@/content/skyi-internal-inspections";
import { SkyIProvider } from "./SkyIProvider";
import { SkyINavigation } from "./SkyINavigation";
import { SkyIFooter } from "./SkyIFooter";
import { SkyIReveals } from "./SkyIReveals";
import { SkyIInternalFilms } from "./SkyIInspectionFilms";
import foundation from "./SkyI.module.css";
import styles from "./SkyIInternalInspections.module.css";
import "@/styles/skyi-tokens.css";

function Aircraft({ tracked = false, described = false }: { tracked?: boolean; described?: boolean }) {
  const art = <span className={styles.aircraft} data-inspection-aircraft={tracked ? "" : undefined} data-inspection-static={tracked ? undefined : ""} data-service-arrival={described ? "internal-inspections" : undefined}>
    <span className={styles.airframe}><Image src="/images/elios_3.png" alt={tracked || described ? "Flyability Elios 3 caged internal inspection drone" : ""} width={1600} height={1000} sizes="(max-width: 767px) 660px, 1000px" priority={tracked || described} /></span>
  </span>;
  return art;
}

function Drawing({ kind }: { kind: string }) {
  return <svg viewBox="0 0 560 420" fill="none" aria-hidden="true" className={styles.assetDrawing}>
    <g stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
      {kind === "tank" && <><ellipse cx="280" cy="88" rx="140" ry="47"/><path d="M140 88v236c0 26 63 47 140 47s140-21 140-47V88M140 324c0-26 63-47 140-47s140 21 140 47M280 41v330"/><ellipse cx="280" cy="62" rx="28" ry="10"/><path d="M252 62V34c0-13 56-13 56 0v28M420 257h35v58h-35"/><path d="M165 115v179c0 22 52 39 115 39s115-17 115-39V115" strokeDasharray="5 8"/></>}
      {kind === "boiler" && <><path d="m140 112 190-66 103 67v229l-190 60-103-65V112Zm0 0 103 68 190-67M243 180v222M330 46v102"/><path d="m266 192 144-49v175l-144 47V192M164 155l55 36v158l-55-35V155"/><path d="M285 193v113q0 24 16 18t16-30V182m19-6v114q0 24 16 18t16-30V166m19-5v112" strokeWidth="2"/></>}
      {kind === "duct" && <><path d="M106 142h288v222H106zM173 105h243v213H173zM239 68h199v204H239zM303 35h159v190H303zM106 142 303 35m91 107 68-107M106 364l197-139m91 139 68-139"/><path d="M128 160h244v180H128z" strokeDasharray="5 8"/></>}
    </g>
  </svg>;
}

function InteriorBackdrop({ image, caption, className, entrance = "inspection-backdrop" }: { image: string; caption?: string; className: string; entrance?: string }) {
  return <figure className={`${styles.interiorBackdrop} ${className}`} aria-hidden={caption ? undefined : true} data-inspection-scene-frame>
    <div className={styles.interiorImage} aria-hidden="true" data-skyi-reveal={entrance}><Image src={image} alt="" fill sizes="(max-width: 959px) 100vw, 74vw" quality={90} /></div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}

export function SkyIInternalInspections({ skyridersHref }: { skyridersHref: string }) {
  const sisterUrl = getSkyridersUrl(skyridersHref);
  return <SkyIProvider className={`sky-i-foundation ${styles.page}`}>
    <a className={foundation.skip} href="#internal-title">Skip to content</a>
    <SkyINavigation sisterUrl={sisterUrl} page="internal" />
    <main id="skyi-main">
      <div className={styles.journey} data-inspection-journey>
        <div className={styles.flightLayer} data-inspection-layer><Aircraft tracked /></div>
        <section id="opening" className={styles.hero} aria-labelledby="internal-title" tabIndex={-1}>
          <div className={styles.heroBackdrop} aria-hidden="true" data-skyi-reveal="inspection-backdrop"><Image src={content.applications[0].image} alt="" fill sizes="(max-width: 699px) 100vw, 78vw" fetchPriority="high" loading="eager" /></div>
          <p className={styles.heroImageCaption} data-skyi-reveal="inspection-appear" data-scroll-delay="600">Illustrative tank interior</p>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <nav aria-label="Breadcrumb" className={styles.breadcrumb} data-skyi-reveal="inspection-left"><SkyIRouteLink href="/home/">Home</SkyIRouteLink><span>/</span><a href="/home/#services">Services</a><span>/</span><span aria-current="page">Internal inspections</span></nav>
              <p className={styles.eyebrow} data-skyi-reveal="inspection-left" data-scroll-delay="60">Sky I / Internal inspections</p>
              <h1 id="internal-title" tabIndex={-1}><span className={styles.mask}><span data-skyi-reveal="inspection-title-left" data-scroll-delay="120">A closer look.</span></span> <span className={styles.mask}><em data-skyi-reveal="inspection-title-right" data-scroll-delay="220">From the inside.</em></span></h1>
              <p className={styles.lead} data-skyi-reveal="inspection-rise" data-scroll-delay="300">{content.introduction}</p>
              <div className={styles.heroActions} data-skyi-reveal="contact-fade" data-scroll-delay="380"><a className={styles.textLink} href="#inside-the-asset">Explore inside <ArrowDown size={18} aria-hidden="true" /></a><SkyIRouteLink href={internalEnquiryHref} className={styles.quietLink}>Discuss your asset <ArrowUpRight size={17} aria-hidden="true" /></SkyIRouteLink></div>
            </div>
            <figure className={`${styles.dock} ${styles.heroDock}`} data-inspection-dock data-flight-roll="-3" data-flight-depth="1" data-flight-y=".44" data-flight-fit=".74">
              <span className={styles.equipmentWord} aria-hidden="true" data-skyi-reveal="inspection-word">ELIOS <span>3</span></span>
              <svg className={styles.orbit} viewBox="0 0 600 500" aria-hidden="true" data-inspection-orbit><g><ellipse cx="300" cy="250" rx="258" ry="193"/></g><g><ellipse cx="300" cy="250" rx="258" ry="82" transform="rotate(-24 300 250)"/></g><path d="M26 250h44m460 0h44M300 32v32m0 372v32"/></svg>
              <Aircraft described />
              <figcaption className={styles.equipmentCaption} data-skyi-reveal="inspection-note" data-scroll-delay="400"><span>Flyability <strong>Elios 3</strong></span><span>Caged. Compact. Purpose-built.</span></figcaption>
            </figure>
          </div>
        </section>

        <section id="inside-the-asset" className={styles.instrument} aria-labelledby="instrument-title" tabIndex={-1}>
          <InteriorBackdrop image={content.applications[2].image} caption="Illustrative duct interior" className={styles.instrumentBackdrop} />
          <div className={`${styles.container} ${styles.instrumentGrid}`}>
            <figure className={`${styles.dock} ${styles.instrumentDock}`} data-inspection-dock data-flight-roll="5" data-flight-depth=".92">
              <svg className={styles.cageDrawing} viewBox="0 0 600 600" aria-hidden="true" data-inspection-orbit><g><circle cx="300" cy="300" r="238"/><ellipse cx="300" cy="300" rx="120" ry="238"/></g><g><ellipse cx="300" cy="300" rx="238" ry="91"/><path d="m131 131 338 338m0-338L131 469M62 300h476M300 62v476" strokeDasharray="3 12"/><circle cx="300" cy="300" r="266" strokeDasharray="1 16"/></g></svg>
              <Aircraft />
              <figcaption className={styles.diagramCaption} data-inspection-arrival data-skyi-reveal="inspection-note">Designed around the inspection.<span>Original Elios 3 aircraft</span></figcaption>
            </figure>
            <div className={styles.instrumentCopy}>
              <p className={styles.eyebrow} data-skyi-reveal="inspection-right">The aircraft / Elios 3</p>
              <h2 id="instrument-title" data-skyi-reveal="inspection-title-right">A different way<br />to <em>get closer.</em></h2>
              <p className={styles.body} data-skyi-reveal="inspection-left">An enclosed space calls for a different kind of aircraft. The Elios 3 brings a camera into the interior, helping your team examine what lies beyond the opening.</p>
              <dl className={styles.features}>{content.features.map((feature, index) => <div key={feature.title} data-skyi-reveal="inspection-note" data-scroll-delay={100 + index * 100}><dt>{feature.title}</dt><dd>{feature.body}</dd></div>)}</dl>
            </div>
          </div>
        </section>

        <SkyIInternalFilms />

        <section id="inspection-spaces" className={styles.applications} aria-labelledby="spaces-title" tabIndex={-1}>
          <InteriorBackdrop image={content.applications[0].image} className={styles.spacesBackdrop} entrance="inspection-panorama" />
          <div className={styles.container}>
            <div className={styles.applicationHeading}><p className={styles.eyebrow} data-skyi-reveal="inspection-left">The spaces / A view within</p><h2 id="spaces-title" data-skyi-reveal="inspection-title-left">Every interior.<br /><em>A different question.</em></h2><p className={styles.body} data-skyi-reveal="inspection-right">Choose a space to explore the inspection. The asset, access and operating conditions define the brief.</p></div>
            <div className={styles.applicationField}>
              <div className={styles.applicationChoices}>
                {content.applications.map((application, index) => <details key={application.id} name="internal-inspection-space" className={styles.application} open={index === 0} data-inspection-choice>
                  <summary data-skyi-reveal="inspection-choice" data-scroll-delay={index * 100}><span>{application.title}</span><Plus size={20} strokeWidth={1.2} aria-hidden="true" /></summary>
                  <div className={styles.applicationBody}>
                    <div className={styles.applicationText} data-skyi-reveal="inspection-note"><p className={styles.applicationLabel}>{application.label}</p><h3>{application.heading}</h3><p>{application.body}</p><ul aria-label="Areas to discuss">{application.areas.map(area => <li key={area}>{area}</li>)}</ul></div>
                    <div className={styles.applicationImageFrame} data-inspection-scene-frame><figure className={styles.applicationScene} data-skyi-reveal="inspection-scene">
                      <Image src={application.image} alt={application.alt} fill sizes="(max-width: 959px) 90vw, 58vw" quality={90} />
                      <div className={styles.sceneShade} />
                      <div className={styles.sceneDrawing} data-skyi-reveal="inspection-drawing" data-scroll-delay="450"><Drawing kind={application.drawing} /></div>
                      <figcaption><span>{application.label}</span><span>Illustrative environment</span></figcaption>
                    </figure></div>
                  </div>
                </details>)}
              </div>
              <div className={`${styles.dock} ${styles.applicationDock}`} data-inspection-dock data-flight-roll="-4" data-flight-depth=".7" aria-hidden="true"><Aircraft /></div>
            </div>
            <p className={styles.scopeNote}>Illustrations show generic industrial settings. Inspection access, coverage and equipment are assessed for your asset.</p>
          </div>
        </section>

        <section id="inspection-record" className={styles.record} aria-labelledby="record-title" tabIndex={-1}>
          <InteriorBackdrop image={content.applications[1].image} caption="Illustrative boiler detail" className={styles.recordBackdrop} />
          <div className={`${styles.container} ${styles.recordGrid}`}>
            <figure className={`${styles.dock} ${styles.recordDock}`} data-inspection-dock data-flight-roll="3" data-flight-depth=".88" data-flight-y=".4">
              <div className={styles.recordPlane} data-inspection-arrival data-skyi-reveal="inspection-plane"><Image src={content.applications[1].image} alt="" fill sizes="(max-width: 959px) 80vw, 35vw" quality={90} /><span>Illustrative surface / Visual context</span></div>
              <div className={styles.recordOutline} aria-hidden="true" data-inspection-arrival data-skyi-reveal="inspection-rule" data-scroll-delay="180" />
              <Aircraft />
              <figcaption className={styles.recordCaption}>From a closer look<br />to <em>a clearer brief.</em></figcaption>
            </figure>
            <div className={styles.recordCopy}>
              <p className={styles.eyebrow} data-skyi-reveal="inspection-right">The record / Ready for the next step</p>
              <h2 id="record-title" data-skyi-reveal="inspection-title-right">Bring the<br /><em>inside into view.</em></h2>
              <p className={styles.body} data-skyi-reveal="inspection-left">The flight is part of the process. The purpose is a useful visual record for the people making maintenance and engineering decisions.</p>
              <dl className={styles.outputs}>{content.outputs.map((output, index) => <div key={output.title} data-skyi-reveal="inspection-note" data-scroll-delay={index * 100}><dt><span aria-hidden="true">0{index + 1}</span>{output.title}</dt><dd>{output.body}</dd></div>)}</dl>
              <SkyIRouteLink className={styles.textLink} href={internalEnquiryHref} data-skyi-reveal="contact-fade">Tell us what you need to see <ArrowUpRight size={18} aria-hidden="true" /></SkyIRouteLink>
            </div>
          </div>
        </section>
      </div>

      <section id="inspection-questions" className={styles.questions} aria-labelledby="questions-title" tabIndex={-1}>
        <div className={`${styles.container} ${styles.questionsGrid}`}>
          <div><p className={styles.eyebrow} data-skyi-reveal="inspection-left">Before we go inside</p><h2 id="questions-title" data-skyi-reveal="inspection-title-left">A few useful<br /><em>questions.</em></h2><p className={styles.body} data-skyi-reveal="inspection-rise">Start with the asset and the decision you need to make. We can work through the inspection brief together.</p></div>
          <div className={styles.faq}>{content.questions.map((item, index) => <details key={item.question} name="internal-inspection-faq" data-skyi-reveal="inspection-note" data-scroll-delay={index * 60}><summary>{item.question}<Plus size={20} aria-hidden="true" strokeWidth={1.2} /></summary><p>{item.answer}{index === 4 && <> <a href={sisterUrl}>Meet Skyriders <ArrowUpRight size={14} aria-hidden="true" /></a></>}</p></details>)}</div>
        </div>
      </section>
      <section id="internal-enquiry" className={styles.enquiry} aria-labelledby="enquiry-title" tabIndex={-1}>
        <div className={styles.enquiryPanorama} aria-hidden="true" data-skyi-reveal="inspection-panorama" data-skyi-reveal-trigger="#internal-enquiry"><Image src={content.applications[2].image} alt="" fill sizes="100vw" quality={90} /></div>
        <div className={styles.container}><div><p className={styles.eyebrow} data-skyi-reveal="inspection-left">Your asset. Your next question.</p><h2 id="enquiry-title" data-skyi-reveal="inspection-title-left">What do you need<br />to <em>see inside?</em></h2></div><div className={styles.enquiryAction} data-skyi-reveal="contact-fade"><p>Share the asset, the access point and the detail that matters. Let’s start there.</p><SkyIRouteLink href={internalEnquiryHref} className={styles.enquiryLink}><span>Plan an internal inspection</span><ArrowRight aria-hidden="true" size={28} strokeWidth={1.2} /></SkyIRouteLink></div></div>
        <p className={`${styles.container} ${styles.panoramaCaption}`}>Illustrative enclosed-space environment</p>
      </section>
    </main>
    <SkyIReveals />
    <SkyIFooter sisterUrl={sisterUrl} homeBase="/home/" />
  </SkyIProvider>;
}
