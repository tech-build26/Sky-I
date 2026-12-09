import { ArrowDown, ArrowRight, ArrowUpRight, Mail, MapPin, Phone, Plus } from "lucide-react";
import Image from "next/image";
import { enquiryEmailHref, enquiryRecipients } from "@/config/enquiry";
import { getSkyridersUrl } from "@/config/site";
import { skyIContactPage as content, contactEnquiryHref, officeDirectionsHref, officeEmbedHref, officeMapHref, phoneHref } from "@/content/skyi-contact";
import { skyISolutions } from "@/content/skyi-solutions";
import { skyIFieldPhotography } from "@/content/skyi-field-photography";
import { SkyIProvider } from "./SkyIProvider";
import { SkyINavigation } from "./SkyINavigation";
import { SkyIFooter } from "./SkyIFooter";
import { SkyIReveals } from "./SkyIReveals";
import { SkyIContact } from "./SkyIContact";
import foundation from "./SkyI.module.css";
import form from "./SkyIContact.module.css";
import styles from "./SkyIContactPage.module.css";
import "@/styles/skyi-tokens.css";

export function SkyIContactPage({ skyridersHref }: { skyridersHref: string }) {
  const sisterUrl = getSkyridersUrl(skyridersHref);
  return <SkyIProvider className={`sky-i-foundation ${styles.page}`}>
    <a className={foundation.skip} href="#contact-title">Skip to content</a>
    <SkyINavigation sisterUrl={sisterUrl} page="contact" />
    <main id="skyi-main">
      <section id="opening" className={styles.hero} aria-labelledby="contact-title" tabIndex={-1}>
        <div className={styles.heroScene} aria-hidden="true"><div className={styles.heroImage} data-skyi-reveal="contact-panorama"><Image {...content.heroImage} alt={content.heroImage.alt} fill sizes="100vw" fetchPriority="high" loading="eager" /></div></div>
        <div className={styles.container}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb" data-skyi-reveal="contact-fade"><a href="/home/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Contact</span></nav>
          <div className={styles.heroLayout}>
            <div>
              <p className={styles.eyebrow} data-skyi-reveal="left">Contact / The next step starts here</p>
              <h1 id="contact-title" className={styles.title} tabIndex={-1}><span data-skyi-reveal="contact-word">Your site.</span> <span data-skyi-reveal="contact-word" data-scroll-delay="100">Our attention.</span> <em data-skyi-reveal="contact-word" data-scroll-delay="200">Let’s talk.</em></h1>
            </div>
            <div className={styles.heroAside}>
              <div className={styles.connection} aria-hidden="true" data-skyi-reveal="contact-drawing" data-scroll-delay="120"><svg viewBox="0 0 480 170" fill="none"><path d="M25 135H110C170 135 140 35 210 35H270C330 35 310 135 375 135H455" pathLength="1" data-skyi-reveal="contact-trace" data-scroll-delay="300"/><circle cx="25" cy="135" r="8"/><circle cx="455" cy="135" r="8"/><circle cx="240" cy="35" r="17"/><path d="m234 35 4 4 8-9"/></svg><span>One conversation. A considered next step.</span></div>
              <p className={styles.lead} data-skyi-reveal="right" data-scroll-delay="220">A hard-to-reach asset. A building that needs attention. A question about what comes next.</p>
              <p className={styles.support} data-skyi-reveal="right" data-scroll-delay="300">Bring us your starting point. Our shared Sky I and Skyriders team will help you shape the conversation.</p>
              <div className={styles.heroActions} data-skyi-reveal="contact-fade" data-scroll-delay="380"><a href="#contact" className={styles.primary}>Start an enquiry <ArrowDown size={20} aria-hidden="true" /></a><a href="#offices" className={styles.textLink}>Find an office <MapPin size={18} aria-hidden="true" /></a></div>
            </div>
          </div>
          <div className={styles.reach}>
            <a href={enquiryEmailHref} data-skyi-reveal="closing-left"><Mail size={21} strokeWidth={1.4} aria-hidden="true"/><span><span className={styles.smallLabel}>Write to the team</span><span>{enquiryRecipients[0]}</span></span><ArrowUpRight size={19} aria-hidden="true"/></a>
            {content.offices.map((office, i) => <div key={office.id} className={styles.reachOffice} data-skyi-reveal="contact-fade" data-scroll-delay={100 + i * 100}>
              <a href={phoneHref(office.phone)}><Phone size={20} strokeWidth={1.4} aria-hidden="true"/><span><span className={styles.smallLabel}>{office.name} / {office.region}</span><span>{office.phone}</span></span><ArrowUpRight size={19} aria-hidden="true"/></a>
              {office.cellphone && <a href={phoneHref(office.cellphone)}><Phone size={20} strokeWidth={1.4} aria-hidden="true"/><span><span className={styles.smallLabel}>{office.name} / Cellphone</span><span>{office.cellphone}</span></span><ArrowUpRight size={19} aria-hidden="true"/></a>}
            </div>)}
          </div>
          <p className={styles.sceneCaption}>Industrial setting / A shared perspective</p>
        </div>
      </section>

      <section id="contact" className={styles.enquirySection} aria-labelledby="enquiry-title" tabIndex={-1}>
        <div className={`${styles.container} ${styles.enquiryLayout}`}>
          <div className={styles.enquiryIntro}>
            <p className={styles.eyebrow} data-skyi-reveal="left">A little context goes a long way</p>
            <h2 id="enquiry-title" data-skyi-reveal="contact-word">What’s on<br /><em>your horizon?</em></h2>
            <p className={styles.support} data-skyi-reveal="left">Tell us where, what and why. We’ll discuss the suitability, access and scope of the work with you.</p>
            <ol className={styles.briefNotes} aria-label="Useful details for your enquiry">
              {[ ["The place", "Your site location and the asset or building."], ["The question", "What needs a closer look or practical attention."], ["The timing", "Your preferred window and any access restrictions."] ].map(([title, note], i) => <li key={title} data-skyi-reveal="closing-left" data-scroll-delay={100 + i * 90}><span aria-hidden="true">0{i + 1}</span><div><h3>{title}</h3><p>{note}</p></div></li>)}
            </ol>
            <figure className={styles.teamPhoto} data-skyi-reveal="contact-photo" data-scroll-delay="240"><Image src={skyIFieldPhotography.preparation.src} alt={skyIFieldPhotography.preparation.alt} width={skyIFieldPhotography.preparation.width} height={skyIFieldPhotography.preparation.height} sizes="(max-width: 767px) 90vw, 40vw" /><figcaption>The people behind the next step.</figcaption></figure>
            <a className={styles.textLink} href={enquiryEmailHref} data-skyi-reveal="contact-fade">Prefer your email app? <ArrowUpRight size={18} aria-hidden="true"/></a>
            <p className={styles.inboxes} data-skyi-reveal="closing-up">Your enquiry goes to our information and reception teams.<br />{enquiryRecipients.map(recipient => <a href={enquiryEmailHref} key={recipient}>{recipient}</a>)}</p>
          </div>
          <div className={styles.formPanel} data-skyi-reveal="contact-sheet" data-scroll-delay="120">
            <div className={styles.formTop}><span>Sky I / Your enquiry</span><ArrowUpRight size={24} strokeWidth={1.3} aria-hidden="true" /></div>
            <SkyIContact />
            <noscript><p className={form.noJs}>Email <a href={enquiryEmailHref}>our shared contact team</a> or call an office using the links on this page. Include your site, the work you have in mind and preferred timing.</p></noscript>
            <div id="enquiry-privacy" className={form.privacy} tabIndex={-1}><h3>Your enquiry details</h3><p>Your details go to information and reception through our mail service. Drafts are sent only from your email app. We keep no enquiry database; share only authorised site information.</p></div>
          </div>
        </div>
      </section>

      <section id="offices" className={styles.officesSection} aria-labelledby="offices-title" tabIndex={-1}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}><div><p className={styles.eyebrow} data-skyi-reveal="left">Find the team</p><h2 id="offices-title" data-skyi-reveal="contact-word">Two locations.<br /><em>One point of contact.</em></h2></div><p className={styles.support} data-skyi-reveal="right">Choose an office to explore the map and plan your route. Please call ahead to arrange a visit.</p></div>
          <div className={styles.officeExplorer}>
            <div className={styles.mapPlaceholder} aria-hidden="true"><MapPin size={38} strokeWidth={1}/><span>Choose an office to explore the map.</span></div>
            {content.offices.map((office, i) => <details key={office.id} name="contact-office" open={i === 0} className={styles.office} data-office={office.id}>
              <summary><span className={styles.officeNumber}>0{i + 1}</span><span><span className={styles.smallLabel}>{office.role} / {office.region}</span><span className={styles.officeName}>{office.name}</span></span><Plus className={styles.plus} size={24} strokeWidth={1.2} aria-hidden="true" /></summary>
              <div className={styles.officeInformation}><address>{office.address}</address><a className={styles.officePhone} href={phoneHref(office.phone)}><Phone size={17} aria-hidden="true"/>{office.phone}</a>{office.cellphone && <a className={styles.officePhone} href={phoneHref(office.cellphone)}><Phone size={17} aria-hidden="true"/><span><span className={styles.smallLabel}>Cellphone</span>{office.cellphone}</span></a>}<div className={styles.officeActions}><a className={styles.textLink} href={officeDirectionsHref(office.mapQuery)} target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={17} aria-hidden="true"/><span className={styles.srOnly}> (opens a new tab)</span></a><a className={styles.mapLink} href={officeMapHref(office.mapQuery)} target="_blank" rel="noopener noreferrer">Open Google Maps<span className={styles.srOnly}> (opens a new tab)</span></a></div></div>
              <div className={styles.mapFrame}><iframe src={officeEmbedHref(office.mapQuery)} title={`${office.name} office location on Google Maps`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen data-lenis-prevent /><div className={styles.mapCaption}><MapPin size={16} aria-hidden="true"/><span>{office.name} / {office.region}</span><a href={officeMapHref(office.mapQuery)} target="_blank" rel="noopener noreferrer" aria-label={`Open ${office.name} in Google Maps (new tab)`}><ArrowUpRight size={20} aria-hidden="true"/></a></div></div>
            </details>)}
          </div>
          <p className={styles.mapNotice}>Maps are provided by Google. If the map doesn’t load, use the directions link or contact the office.</p>
        </div>
      </section>

      <section id="contact-questions" className={styles.questionsSection} aria-labelledby="contact-questions-title" tabIndex={-1}>
        <div className={`${styles.container} ${styles.questionsLayout}`}><div><p className={styles.eyebrow} data-skyi-reveal="left">Before we speak</p><h2 id="contact-questions-title" data-skyi-reveal="contact-word">A useful<br /><em>starting point.</em></h2><a className={styles.textLink} href={contactEnquiryHref} data-skyi-reveal="contact-fade">Ask your own question <ArrowRight size={18} aria-hidden="true"/></a></div><div className={styles.questions}>{content.questions.map((question, i) => <details key={question.question} data-skyi-reveal="closing-right" data-scroll-delay={i * 80}><summary>{question.question}<Plus size={22} strokeWidth={1.3} aria-hidden="true"/></summary><p>{question.answer}</p></details>)}</div></div>
        <nav className={`${styles.container} ${styles.serviceLinks}`} aria-label="Explore our services"><span>Get to know the work</span>{skyISolutions.map(service => <a key={service.id} href={service.href}>{service.title}<ArrowUpRight size={18} aria-hidden="true"/></a>)}</nav>
      </section>
    </main>
    <SkyIReveals />
    <SkyIFooter sisterUrl={sisterUrl} homeBase="/home/" />
  </SkyIProvider>;
}
