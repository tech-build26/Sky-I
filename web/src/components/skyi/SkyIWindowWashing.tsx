import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Building2, ClipboardCheck, Plus, Sparkles } from "lucide-react";
import { getSkyridersUrl } from "@/config/site";
import { windowWashing as content, windowWashingEnquiryHref } from "@/content/skyi-window-washing";
import { externalInspectionHref } from "@/content/skyi-external-inspections";
import { SkyIProvider } from "./SkyIProvider";
import { SkyINavigation } from "./SkyINavigation";
import { SkyIFooter } from "./SkyIFooter";
import { SkyIReveals } from "./SkyIReveals";
import foundation from "./SkyI.module.css";
import styles from "./SkyIWindowWashing.module.css";
import { SkyIWashingStudy } from "./SkyIWashingStudy";
import "@/styles/skyi-tokens.css";

// Conceptual architecture only, never a measured building or cleaning result.
function Elevation() {
  return <svg viewBox="0 0 560 660" fill="none" aria-hidden="true"><g stroke="currentColor" strokeWidth="1.2"><path d="M70 620V144L374 40l116 73v507H70ZM70 144l304 37 116-68M374 40v580"/><path d="m70 230 304 28 116-62M70 316l304 19 116-51M70 402l304 10 116-39M70 488l304 1 116-28M70 574l304-8 116-17M131 124v496m61-517v517m61-538v538m61-559v559m99-556v556m39-531v531" opacity=".5"/><path d="M29 620h502M34 650h492M29 610v20m502-20v20"/><path d="M192 316v86l61 2v-84l-61-4Z" fill="currentColor" fillOpacity=".18"/></g></svg>;
}

export function SkyIWindowWashing({ skyridersHref }: { skyridersHref: string }) {
  const sisterUrl = getSkyridersUrl(skyridersHref);
  const enquiryIcons = [Building2, Sparkles, ClipboardCheck];
  return <SkyIProvider className={`sky-i-foundation ${styles.page}`}>
    <a className={foundation.skip} href="#washing-title">Skip to content</a>
    <SkyINavigation sisterUrl={sisterUrl} page="washing" />
    <main id="skyi-main" data-washing-flight-page>
      <section id="opening" className={styles.hero} aria-labelledby="washing-title" tabIndex={-1}>
        <div className={styles.container}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb} data-skyi-reveal="washing-left" data-washing-flight-clear><a href="/home/">Home</a><span>/</span><a href="/home/#services">Services</a><span>/</span><span aria-current="page">Window washing</span></nav>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy} data-washing-flight-clear>
              <p className={styles.eyebrow} data-skyi-reveal="washing-left">Sky I / Drone window washing</p>
              <h1 id="washing-title" tabIndex={-1}><span className={styles.mask}><span data-skyi-reveal="washing-word" data-scroll-delay="80">A clearer</span></span> <span className={styles.mask}><em data-skyi-reveal="washing-word" data-scroll-delay="230">outlook.</em></span></h1>
              <p className={styles.lead} data-skyi-reveal="washing-left" data-scroll-delay="340">A fresh perspective on exterior cleaning. Start with your glazing. Shape the approach around your building.</p>
              <div className={styles.heroActions} data-skyi-reveal="contact-fade" data-scroll-delay="420"><a className={styles.textLink} href="#washing-perspective">See the approach <ArrowDown size={18} aria-hidden="true" /></a><a className={styles.quietLink} href={windowWashingEnquiryHref}>Discuss your building <ArrowUpRight size={18} aria-hidden="true" /></a></div>
            </div>
            <div className={styles.heroExhibit}>
              <div className={styles.glassArchitecture} aria-hidden="true">{[0, 1, 2].map(pane => <div key={pane} className={styles.glassPane} data-skyi-reveal="washing-pane" data-scroll-delay={140 + pane * 140} data-skyi-reveal-trigger="#opening"><span /><span /><span /><span /></div>)}<div className={styles.elevation} data-skyi-reveal="washing-elevation" data-scroll-delay="280"><Elevation /></div></div>
              <div className={styles.aircraft}>
                <div className={styles.aircraftCrop} data-washing-drone><Image src="/images/window-washing.png" alt="Window-washing drone with its cleaning attachment" width={1254} height={1254} priority sizes="(max-width: 767px) 90vw, 51vw" quality={90} /></div>
              </div>
            </div>
            <div className={styles.aircraftMeta} data-washing-airspace="meta" data-washing-flight-clear>
              <p className={styles.aircraftNote} data-skyi-reveal="washing-rise" data-scroll-delay="520"><span>Purpose in every pass.</span>Equipment and method agreed for your site.</p>
              <button className={styles.aircraftControl} type="button" data-washing-drone-pause>Pause drone motion</button>
            </div>
          </div>
          <div className={styles.heroBaseline} data-skyi-reveal="washing-fade" data-washing-flight-clear><span>Glazing & building exteriors</span><span>A site-specific approach <ArrowDown size={16} aria-hidden="true" /></span></div>
        </div>
      </section>

      <section id="washing-perspective" className={styles.perspective} aria-labelledby="perspective-title" tabIndex={-1}>
        <div className={`${styles.container} ${styles.perspectiveIntro}`}>
          <p className={styles.eyebrow} data-skyi-reveal="washing-left" data-washing-flight-clear>See the whole building</p>
          <h2 id="perspective-title" className={styles.perspectiveTitle} data-washing-flight-clear><span data-skyi-reveal="washing-left">Glass is only</span><em data-skyi-reveal="washing-right" data-scroll-delay="140">the beginning.</em></h2>
          <div className={styles.imageStage} data-washing-airspace="facade" data-inspection-scene-frame><figure className={styles.scene} data-skyi-reveal="washing-scene"><Image src={content.image} alt="Illustration of a cleaning drone beside a glazed building at sunset" fill sizes="(max-width: 767px) 100vw, 90vw" quality={90} /><figcaption data-washing-flight-clear>Illustrative cleaning environment</figcaption></figure><div className={styles.mullions} aria-hidden="true"><span data-skyi-reveal="washing-mullion" data-scroll-delay="300" /><span data-skyi-reveal="washing-mullion" data-scroll-delay="450" /></div><p className={styles.sceneCaption} data-skyi-reveal="washing-rise" data-scroll-delay="380" data-washing-flight-clear>The surface.<br />The space below.<br /><em>The complete picture.</em></p></div>
        </div>
        <div className={styles.container} data-washing-route-column>
          <SkyIWashingStudy />
        </div>
      </section>

      <section id="washing-brief" className={styles.brief} aria-labelledby="brief-title" tabIndex={-1}>
        <div className={`${styles.container} ${styles.briefLayout}`} data-washing-route-column>
          <div className={styles.briefHeading}><p className={styles.eyebrow} data-skyi-reveal="washing-left" data-washing-flight-clear>Your building / Your starting point</p><h2 id="brief-title" data-skyi-reveal="washing-left" data-washing-flight-clear>Put your<br />building <em>in words.</em></h2><p data-skyi-reveal="washing-rise" data-washing-flight-clear>Three choices to start the conversation. Add the site details with your enquiry; the team will work through suitability and access with you.</p>
            <div className={styles.briefDrawing}>
              <div className={styles.briefElevation} data-washing-airspace="brief"><div data-skyi-reveal="washing-elevation"><Elevation /></div></div>
              <span data-skyi-reveal="washing-rise" data-washing-flight-clear>Every elevation has its own requirements.</span>
            </div>
          </div>
          <form className={styles.worksheet} action="/contact/#contact" method="get" data-skyi-reveal="contact-fade" data-washing-flight-clear>
            <input type="hidden" name="service" value="window-washing" />
            <p className={styles.worksheetLabel}>A window washing enquiry</p>
            <div className={styles.sentence}><span>We’d like to discuss</span>{content.brief.map((group, index) => <div className={styles.sentencePart} key={group.name}><label><span className={styles.srOnly}>{group.label}</span><select name={group.name} defaultValue={group.options[0]}>{group.options.map(option => <option key={option}>{option}</option>)}</select></label>{index === 0 ? <span>at</span> : index === 1 ? <span>and we’re considering</span> : null}</div>)}</div>
            <div className={styles.worksheetFoot}><p>A starting brief.<br />The details come next.</p><button type="submit">Take this to the team <ArrowUpRight size={25} strokeWidth={1.3} aria-hidden="true" /></button></div>
          </form>
        </div>
      </section>

      <section id="washing-questions" className={styles.questions} aria-labelledby="questions-title" tabIndex={-1}>
        <div className={styles.questionContainer} data-washing-airspace="questions" data-washing-route-column><div className={styles.questionHeading} data-washing-flight-clear><p className={styles.eyebrow} data-skyi-reveal="washing-rise">A little more clarity</p><h2 id="questions-title" data-skyi-reveal="washing-rise">Before the <em>first pass.</em></h2></div><div className={styles.faq} data-washing-flight-clear>{content.questions.map((item, index) => <details key={item.question} name="window-washing-faq" data-skyi-reveal="washing-rule" data-scroll-delay={index * 70}><summary>{item.question}<Plus size={21} aria-hidden="true" strokeWidth={1.2} /></summary><p>{item.answer}</p></details>)}</div></div>
      </section>

      <section id="washing-enquiry" className={styles.enquiry} aria-labelledby="enquiry-title" tabIndex={-1} data-washing-airspace="enquiry">
        <div className={styles.enquiryBackdrop} aria-hidden="true" data-skyi-reveal="washing-scene" data-skyi-reveal-trigger="#washing-enquiry">
          <Image src={content.enquiry.image} alt="" fill sizes="(max-width: 767px) 100vw, 56vw" quality={75} />
        </div>
        <svg className={styles.enquiryDrawing} viewBox="0 0 1600 720" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g stroke="currentColor" strokeWidth="1"><path d="M820 0v720m180-720v720m180-720v720" pathLength="1" data-skyi-reveal="washing-trace" data-skyi-reveal-trigger="#washing-enquiry" data-scroll-delay="220" /><path d="m480 0 700 460L840 720M660 0l520 350" pathLength="1" data-skyi-reveal="washing-trace" data-skyi-reveal-trigger="#washing-enquiry" data-scroll-delay="350" /></g></svg>
        <div className={`${styles.container} ${styles.enquiryContent}`} data-washing-route-column>
          <div className={styles.enquiryCopy}>
            <p className={`${styles.eyebrow} ${styles.enquiryEyebrow}`} data-skyi-reveal="washing-left" data-washing-flight-clear>A clearer outlook starts with a conversation</p>
            <h2 id="enquiry-title" data-washing-flight-clear><span className={styles.mask}><span data-skyi-reveal="washing-word">Let’s talk</span></span><span className={styles.mask}><em data-skyi-reveal="washing-word" data-scroll-delay="140">about your building.</em></span></h2>
            <p className={styles.enquiryIntro} data-skyi-reveal="washing-rise" data-scroll-delay="200" data-washing-flight-clear>{content.enquiry.description}<br />{content.enquiry.invitation}</p>
            <div className={styles.enquiryActions} data-skyi-reveal="washing-fade" data-scroll-delay="300" data-washing-flight-clear>
              <a className={styles.enquiryLink} href={windowWashingEnquiryHref}>Discuss window washing <span><ArrowRight size={25} strokeWidth={1.4} aria-hidden="true" /></span></a>
              <a className={styles.relatedLink} href={externalInspectionHref}>Explore external inspections <ArrowRight size={21} strokeWidth={1.4} aria-hidden="true" /></a>
            </div>
            <ul className={styles.enquiryNotes} aria-label="Building considerations" data-washing-flight-clear>{content.enquiry.notes.map((note, index) => {
              const Icon = enquiryIcons[index];
              return <li key={note[0]} data-skyi-reveal="washing-rise" data-scroll-delay={350 + index * 90}><span className={styles.enquiryIcon}><Icon size={25} strokeWidth={1.3} aria-hidden="true" /></span><p>{note[0]}<br />{note[1]}</p></li>;
            })}</ul>
          </div>
          <div className={styles.outlookSignature} data-skyi-reveal="washing-right" data-scroll-delay="280"><p data-washing-flight-clear>A clearer<br />outlook</p><span data-washing-flight-clear>Illustrative building environment</span></div>
        </div>
      </section>
    </main>
    <div className={styles.droneFlight} data-washing-flight aria-hidden="true" />
    <SkyIReveals />
    <SkyIFooter sisterUrl={sisterUrl} homeBase="/home/" />
  </SkyIProvider>;
}
