import Image from "next/image";
import { ArrowRight, ArrowUpRight, Building2, ScanEye, Waypoints } from "lucide-react";
import { getSkyridersUrl } from "@/config/site";
import { skyIAboutPage as content } from "@/content/skyi-about-page";
import { SkyIProvider } from "./SkyIProvider";
import { SkyINavigation } from "./SkyINavigation";
import { SkyIFooter } from "./SkyIFooter";
import { SkyIReveals } from "./SkyIReveals";
import { SkyIAboutStory } from "./SkyIAboutStory";
import { SkyIAboutIdentity } from "./SkyIAboutIdentity";
import foundation from "./SkyI.module.css";
import styles from "./SkyIAboutPage.module.css";
import "@/styles/skyi-tokens.css";

const icons = [ScanEye, Building2, Waypoints];

export function SkyIAboutPage({ skyridersHref }: { skyridersHref: string }) {
  const sisterUrl = getSkyridersUrl(skyridersHref);
  return <SkyIProvider className={`sky-i-foundation ${styles.page}`}>
    <a className={foundation.skip} href="#skyi-about-page-title">Skip to content</a>
    <SkyINavigation sisterUrl={sisterUrl} page="about" />
    <main id="skyi-main">
      <section id="opening" className={styles.hero} aria-labelledby="skyi-about-page-title" tabIndex={-1}>
        <div className={styles.heroBackdrop} aria-hidden="true" data-inspection-scene-frame="">
          <div className={styles.backdropImage} data-skyi-reveal="contact-panorama"><Image src={content.background} alt="" fill sizes="100vw" loading="eager" /></div>
        </div>
        <div className={styles.contours} aria-hidden="true">
          <svg viewBox="0 0 1672 940" preserveAspectRatio="xMidYMid slice" data-skyi-reveal="about-contour" data-scroll-delay="80">
            <defs><linearGradient id="about-contour-fill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#01b0fc" stopOpacity=".08"/><stop offset="1" stopColor="#01b0fc" stopOpacity=".01"/></linearGradient></defs>
            <path d="M1420 -90C1180 8 1050 26 970 216S865 465 758 597 763 737 1050 780 1501 736 1750 527L1750 940C1151 1054 550 1027-80 812L-80 980H1750V-90Z" fill="url(#about-contour-fill)"/>
            <path d="M1480-80C1210 16 1023 43 961 223S856 473 752 602 768 744 1050 782 1511 733 1750 519M-80 808C522 1018 1134 1014 1750 823" fill="none" stroke="currentColor" strokeWidth="1.4"/>
          </svg>
        </div>
        <div className={styles.container}>
          <div className={styles.copy}>
            <p className={styles.eyebrow} data-skyi-reveal="left" data-scroll-delay="0">{content.eyebrow}</p>
            <h1 id="skyi-about-page-title" className={styles.heading} tabIndex={-1}>
              <span className={styles.mask}><span data-skyi-reveal="left" data-scroll-delay="100">A <em>clearer</em> perspective </span></span>
              <span className={styles.mask}><span data-skyi-reveal="right" data-scroll-delay="180">on industrial access.</span></span>
            </h1>
            <div className={styles.body}>{content.paragraphs.map((paragraph, index) => <p key={paragraph} data-skyi-reveal={index ? "right" : "left"} data-scroll-delay={240 + index * 90}>{paragraph}</p>)}</div>
            <div className={styles.actions} data-skyi-reveal="up" data-scroll-delay="380">
              <a className={styles.primary} href={content.approach.href}><span>{content.approach.label}</span><ArrowRight size={20} aria-hidden="true" /></a>
              <a className={styles.secondary} href={sisterUrl}>{content.partner}<ArrowUpRight size={18} aria-hidden="true" /></a>
            </div>
            <ul className={styles.descriptors} aria-label="Our focus">
              {content.descriptors.map((item, index) => {
                const Icon = icons[index];
                return <li key={item.title} data-skyi-reveal="about-descriptor" data-scroll-delay={440 + index * 100}><span className={styles.icon}><Icon aria-hidden="true" strokeWidth={1.2} /></span><span><strong>{item.title}</strong><span>{item.detail}</span></span></li>;
              })}
            </ul>
          </div>
          <figure className={styles.composition} aria-label="Industrial inspection and access illustrations">
            <div className={styles.geometry} aria-hidden="true" data-skyi-reveal="about-lines" data-scroll-delay="100"><svg viewBox="0 0 760 720" fill="none"><path d="M40 27H690Q728 27 728 65V402Q728 442 688 442H482V650H62Q20 650 20 608V69Q20 27 60 27Z"/><path d="M78 10H715Q748 10 748 43V418M1 126V614Q1 670 58 670H387"/><path className={styles.blueLine} d="M84 10H195M748 184V289M125 670H262"/></svg></div>
            <div className={styles.mainFrame} data-skyi-reveal="about-scene" data-scroll-delay="180">
              <div className={styles.mainPhoto}><Image src={content.images.main.src} alt={content.images.main.alt} fill sizes="(max-width: 699px) 90vw, (max-width: 1099px) 84vw, 46vw" fetchPriority="high" loading="eager" /></div>
            </div>
            <div className={styles.interiorFrame} data-skyi-reveal="about-interior" data-scroll-delay="400"><div className={styles.photo}><Image src={content.images.interior.src} alt={content.images.interior.alt} fill sizes="(max-width: 699px) 39vw, (max-width: 1099px) 36vw, 19vw" quality={90} /></div></div>
            <div className={styles.accessFrame} data-skyi-reveal="about-access" data-scroll-delay="520"><div className={styles.photo}><Image src={content.images.access.src} alt={content.images.access.alt} fill sizes="(max-width: 699px) 120vw, (max-width: 1099px) 100vw, 60vw" quality={90} /></div></div>
            <a className={styles.sceneLink} href="/home/#services" aria-label="Explore industrial inspection services" data-skyi-reveal="about-orbit" data-scroll-delay="650"><ArrowUpRight aria-hidden="true" strokeWidth={1.2}/></a>
            <figcaption className={styles.caption}>Illustrative industrial settings</figcaption>
          </figure>
        </div>
      </section>
      <SkyIAboutIdentity />
      <SkyIAboutStory />
    </main>
    <SkyIReveals />
    <SkyIFooter sisterUrl={sisterUrl} homeBase="/home/" />
  </SkyIProvider>;
}
