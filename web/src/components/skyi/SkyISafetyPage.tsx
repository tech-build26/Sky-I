import Image from "next/image";
import { SkyIRouteLink } from "./SkyIRouteLink";
import { ArrowDown, ArrowRight, ArrowUpRight, MoveUpRight } from "lucide-react";
import { getSkyridersUrl } from "@/config/site";
import { contactEnquiryHref } from "@/content/skyi-contact";
import { skyISafety as content, type SafetyTopic } from "@/content/skyi-safety";
import { SkyIProvider } from "./SkyIProvider";
import { SkyIReveals } from "./SkyIReveals";
import { SkyIFooter } from "./SkyIFooter";
import foundation from "./SkyI.module.css";
import navigation from "./SkyINavigation.module.css";
import styles from "./SkyISafetyPage.module.css";
import "@/styles/skyi-tokens.css";

// Conceptual native linework, never a site drawing or an inspection result.
function VesselDrawing({ topic }: { topic: SafetyTopic }) {
  return <svg viewBox="0 0 760 440" fill="none" aria-hidden="true" className={styles.vessel} data-topic={topic}>
    <defs><pattern id={`safety-hatch-${topic}`} width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 12 12 0" stroke="currentColor" strokeOpacity=".13" /></pattern></defs>
    <g className={styles.structure}>
      <path d="M85 150H540C610 150 654 188 654 245S610 340 540 340H85V150Z" fill={`url(#safety-hatch-${topic})`}/>
      <ellipse cx="85" cy="245" rx="42" ry="95"/><ellipse cx="540" cy="245" rx="42" ry="95"/>
      <path d="M85 150H540C610 150 654 188 654 245S610 340 540 340H85M85 150V340M153 155V335M460 155V335M110 340 100 378H180L168 340M480 340 470 378H550L538 340M40 379H685M340 150V108H398V150M340 108H398M327 100H411M327 108H411M610 176H692V120H718M610 306H692V350H718"/>
      <path d="M72 214H24V276H72M24 204V286M15 204V286M296 340V375M275 375H317"/>
      <path d="M170 210H420M170 280H420M210 195V295M380 195V295" strokeDasharray="5 7" opacity=".45"/>
    </g>
    <g className={styles.diagramAccent}>
      {topic === "people" && <><path d="M10 392H223V132H10" strokeDasharray="7 6"/><circle cx="182" cy="99" r="13"/><path d="M182 114V156M161 130H203M182 156 165 184M182 156 199 184M110 87H155M208 87H258"/><circle cx="369" cy="100" r="31" strokeDasharray="4 6"/></>}
      {topic === "atmosphere" && <><path d="M120 225C180 185 220 265 280 225S380 185 440 225 515 265 562 225M120 260C180 220 220 300 280 260S380 220 440 260 515 300 562 260"/><path d="m548 215 18 10-17 11M354 73V31M372 73V31M390 73V31M345 42 354 31 363 42M363 42 372 31 381 42M381 42 390 31 399 42"/><circle cx="277" cy="174" r="5"/><circle cx="428" cy="311" r="4"/><circle cx="491" cy="185" r="5"/></>}
      {topic === "energy" && <><path d="M652 176H690V120H718M652 306H692V350H718" strokeWidth="4"/><path d="m675 150 30 30m-30 0 30-30M675 298 705 328M675 328 705 298"/><rect x="563" y="43" width="55" height="54" rx="4"/><path d="M576 43V32a14 14 0 0 1 28 0V43M590 62V77M561 109 520 150"/><path d="M179 100H301" strokeDasharray="6 7"/></>}
      {topic === "aircraft" && <><path d="M35 245H128C184 245 174 185 236 185H420C466 185 468 245 514 245" strokeDasharray="7 6"/><circle cx="298" cy="185" r="25"/><path d="M277 172 319 198M277 198 319 172M298 160V210M273 185H323"/><path d="M435 75Q489 85 508 137M450 57Q516 70 529 132M464 39Q538 54 550 126"/><rect x="168" y="57" width="62" height="29" rx="3"/><path d="M230 66H236V77H230M180 65V78M191 65V78M202 65V78"/></>}
      {topic === "response" && <><path d="M463 247H217Q170 247 170 300V399H40" strokeDasharray="7 6"/><path d="m56 388-16 11 16 11M188 60H242V114H188V60ZM204 87H229M220 78 229 87 220 96M215 114V149"/><circle cx="563" cy="71" r="29"/><path d="M550 71H576M563 58V84"/><path d="M463 247V210"/></>}
    </g>
    <text x="40" y="422">CONCEPTUAL VESSEL SECTION</text><text x="540" y="422">NOT A SITE PLAN</text>
  </svg>;
}

export function SkyISafetyPage({ skyridersHref }: { skyridersHref: string }) {
  const sisterUrl = getSkyridersUrl(skyridersHref);
  return <SkyIProvider className={`sky-i-foundation ${styles.page}`}>
    <a className={foundation.skip} href="#safety-title">Skip to content</a>
    <header className={styles.masthead}>
      <SkyIRouteLink className={navigation.logo} href="/" data-skyi-logo aria-label="Sky I — company selection"><Image src="/images/sky-i-logo-20261005.png" alt="Sky I" width={1254} height={1254} sizes="(max-width:1023px) 54px, 64px" loading="eager"/></SkyIRouteLink>
      <nav aria-label="Sky I"><a href="/home/">Home</a><a href="/about/">About</a><a href="/home/#services">Services</a><a href="/safety/" aria-current="page">Safety</a><a href="/contact/">Contact <ArrowUpRight size={14} aria-hidden="true"/></a></nav>
    </header>
    <main id="skyi-main">
      <section id="opening" className={styles.hero} aria-labelledby="safety-title" tabIndex={-1}>
        <div className={styles.heroTop}><p className={styles.kicker} data-skyi-reveal="safety-fade">A considered approach to complex environments</p><span className={styles.edition} data-skyi-reveal="safety-fade">Sky I / Field considerations</span></div>
        <div className={styles.heroStage}>
          <figure className={styles.threshold} data-skyi-reveal="safety-aperture"><Image src={content.image} alt="Illustrative steel vessel with a circular access opening and an empty chamber beyond" fill sizes="(max-width: 760px) 100vw, 85vw" fetchPriority="high" loading="eager"/><figcaption>Illustrative environment</figcaption></figure>
          <div className={styles.heroCopy}>
            <h1 id="safety-title" tabIndex={-1}><span data-skyi-reveal="safety-heading">Safety begins</span> <span data-skyi-reveal="safety-heading" data-scroll-delay="120">before <em>take-off.</em></span></h1>
            <p data-skyi-reveal="safety-fade" data-scroll-delay="260">The asset. The people. The conditions.<br/>A flight is only one part of the plan.</p>
            <a className={styles.heroLink} href="#considerations" data-skyi-reveal="safety-fade" data-scroll-delay="360">Look at the whole picture <ArrowDown size={19} aria-hidden="true"/></a>
          </div>
          <span className={styles.marginNote} aria-hidden="true">Preparation precedes perspective</span>
        </div>
        <nav className={styles.chapters} aria-label="On this safety page"><a href="#considerations"><span>01</span>The environment</a><a href="#preparation"><span>02</span>The preparation</a><a href="#review"><span>03</span>The decision to pause</a><a href="#safety-conversation"><span>04</span>Your site</a></nav>
      </section>

      <section id="considerations" className={styles.considerations} aria-labelledby="considerations-title" tabIndex={-1}>
        <div className={styles.sectionIntro}><p className={styles.kicker} data-skyi-reveal="left">01 / See the whole environment</p><h2 id="considerations-title" data-skyi-reveal="safety-heading">The opening is only<br/><em>the beginning.</em></h2><p className={styles.introNote} data-skyi-reveal="right">An internal inspection brings several considerations together. Explore what sits around the flight, as well as inside it.</p></div>
        <fieldset className={styles.atlas}><legend>Explore the considerations</legend>
          {content.topics.map((topic, i) => <div className={styles.choice} key={topic.id}>
            <input className={styles.radio} id={`safety-${topic.id}`} type="radio" name="safety-consideration" defaultChecked={i === 0} aria-controls={`safety-panel-${topic.id}`}/>
            <label htmlFor={`safety-${topic.id}`} className={styles.topicLabel}><span className={styles.topicDot} aria-hidden="true"/>{topic.label}<ArrowUpRight size={15} aria-hidden="true"/></label>
            <div id={`safety-panel-${topic.id}`} className={styles.topicPanel} role="region" aria-labelledby={`safety-${topic.id}-title`}>
              <div className={styles.diagram}><div className={styles.diagramHeading}><span>{topic.source}</span><span aria-hidden="true">0{i+1} / 05</span></div><VesselDrawing topic={topic.id}/><p className={styles.diagramNote}>{topic.note}</p></div>
              <div className={styles.topicCopy}><p className={styles.smallQuestion}>{topic.question}</p><h3 id={`safety-${topic.id}-title`}>{topic.title}</h3><dl><div><dt>Consider</dt><dd>{topic.hazards}</dd></div><div><dt>Plan around it</dt><dd>{topic.controls}</dd></div></dl></div>
            </div>
          </div>)}
        </fieldset>
        <aside className={styles.equipmentLimit} data-skyi-reveal="safety-fade"><span>One important equipment boundary</span><p>Elios aircraft are not ATEX certified, Ex rated or intrinsically safe. A permit alone does not establish suitability for a potentially explosive atmosphere. The environment and equipment limitations need competent, site-specific assessment.</p><a href="https://www.flyability.com/#:~:text=Are%20Flyability%20products%20ATEX" target="_blank" rel="noopener noreferrer">Manufacturer information <ArrowUpRight size={16} aria-hidden="true"/><span className={styles.srOnly}> (opens a new tab)</span></a></aside>
      </section>

      <section id="preparation" className={styles.preparation} aria-labelledby="preparation-title" tabIndex={-1}>
        <figure className={`${styles.conversationBackdrop} ${styles.preparationBackdrop}`} aria-hidden="true"><div className={styles.conversationImage} data-skyi-reveal="safety-aperture" data-skyi-reveal-trigger="#preparation"><Image src={content.preparationImage} alt="" fill sizes="100vw" quality={90}/></div><figcaption>Illustrative preparation environment</figcaption></figure>
        <div className={styles.preparationTop}><div><p className={styles.kicker} data-skyi-reveal="left">02 / From intention to readiness</p><h2 id="preparation-title" data-skyi-reveal="safety-heading">A plan that reaches<br/><em>the worksite.</em></h2></div><p className={styles.preparationNote} data-skyi-reveal="right">Documents and a discussion belong together. The actual conditions at the worksite must inform the agreed approach.</p></div>
        <ol className={styles.sequence}>{content.stages.map((stage, i) => <li key={stage.title} data-skyi-reveal={i % 2 ? "safety-record-right" : "safety-record-left"} data-scroll-delay={i * 70}><div className={styles.stepMark}><span>0{i+1}</span><ArrowRight size={23} strokeWidth={1.1} aria-hidden="true"/></div><h3>{stage.title}</h3><p>{stage.text}</p><span className={styles.record}>{stage.record}</span></li>)}</ol>
        <div className={styles.completion} data-skyi-reveal="safety-fade"><span className={styles.completionLine} aria-hidden="true"/><p><strong>The handover matters, too.</strong> Close out the work with the site representative, account for equipment and agree the transfer of authorised inspection material.</p></div>
      </section>

      <section id="review" className={styles.review} aria-labelledby="review-title" tabIndex={-1}>
        <div className={styles.pauseDrawing} aria-hidden="true" data-skyi-reveal="safety-roll"><svg viewBox="0 0 480 480" fill="none"><circle cx="240" cy="240" r="195" strokeDasharray="8 12"/><path d="M240 45A195 195 0 0 1 435 240M240 435A195 195 0 0 1 45 240"/><path d="M213 158V322M267 158V322"/><path d="M15 240H125M355 240H465"/><circle cx="45" cy="240" r="7"/><circle cx="435" cy="240" r="7"/></svg></div>
        <div className={styles.reviewTitle}><p className={styles.kicker} data-skyi-reveal="left">03 / Keep the decision open</p><h2 id="review-title" data-skyi-reveal="safety-heading">A pause is<br/>part of <em>the plan.</em></h2><p data-skyi-reveal="safety-fade">A changed condition calls for a fresh decision. Stop, communicate and reassess with the responsible site team before work resumes.</p></div>
        <dl className={styles.stopReasons}>{content.stopReasons.map((reason, i) => <div key={reason.title} data-skyi-reveal="right" data-scroll-delay={i * 70}><dt><span aria-hidden="true"/> {reason.title}</dt><dd>{reason.text}</dd></div>)}</dl>
        <p className={styles.pauseNote} data-skyi-reveal="safety-fade">No schedule or inspection objective removes the need to review a concern.</p>
      </section>

      <section id="safety-conversation" className={styles.conversation} aria-labelledby="conversation-title" tabIndex={-1}>
        <figure className={styles.conversationBackdrop} aria-hidden="true"><div className={styles.conversationImage} data-skyi-reveal="safety-aperture" data-skyi-reveal-trigger="#safety-conversation"><Image src={content.closingImage} alt="" fill sizes="100vw" quality={90}/></div><figcaption>Illustrative industrial setting</figcaption></figure>
        <div className={styles.scopeNote}><p className={styles.kicker} data-skyi-reveal="left">04 / Every setting has its own questions</p><h2 id="conversation-title" data-skyi-reveal="safety-heading">Start with<br/><em>your site.</em></h2></div>
        <div className={styles.scopeDetails}>
          <div data-skyi-reveal="safety-record-right"><h3>Outside the vessel</h3><p>External inspections need their own assessment of the flight area, weather, surrounding people and property, permissions and applicable operating requirements.</p></div>
          <div data-skyi-reveal="safety-record-right" data-scroll-delay="90"><h3>Window washing</h3><p>Cleaning has a separate scope: the building, equipment setup, water supply, ground activity and public access all need consideration. An inspection plan cannot simply be reused.</p></div>
          <a className={styles.conversationLink} href={contactEnquiryHref} data-skyi-reveal="safety-fade"><span>Talk through your safety requirements</span><MoveUpRight size={32} strokeWidth={1.2} aria-hidden="true"/></a>
          <p className={styles.boundary}>A planning overview, not an operational clearance. Task-specific risk assessments, method statements, permits and emergency arrangements must be agreed with the relevant responsible people. Ask the team about the current documents applicable to your proposed work.</p>
        </div>
      </section>
    </main>
    <SkyIReveals/>
    <SkyIFooter sisterUrl={sisterUrl} homeBase="/home/"/>
  </SkyIProvider>;
}
