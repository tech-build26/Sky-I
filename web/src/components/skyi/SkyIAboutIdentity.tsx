import { Fragment } from "react";
import Image from "next/image";
import { ArrowRight, Check, FileImage, Focus, ScanEye, ScanLine, Waypoints } from "lucide-react";
import { skyIAboutIdentity as content } from "@/content/skyi-about-identity";
import styles from "./SkyIAboutIdentity.module.css";

const scopeIcons = [ScanEye, Focus, FileImage, Waypoints];

export function SkyIAboutIdentity() {
  return <section id="about-identity" className={styles.section} aria-labelledby="about-identity-title" tabIndex={-1}>
    <div className={styles.container}>
      <div className={styles.layout}>
        <figure className={styles.composition} aria-label="Two perspectives on industrial inspection">
          <svg className={styles.dots} viewBox="0 0 180 170" fill="currentColor" aria-hidden="true" data-skyi-reveal="about-identity-dots" data-scroll-delay="100">
            {Array.from({ length: 110 }, (_, index) => {
              const column = index % 10;
              const row = Math.floor(index / 10);
              return <circle key={index} cx={9 + column * 18} cy={8 + row * 15} r="1.5" opacity={.2 + .55 * (1 - row / 12)} />;
            })}
          </svg>
          <svg className={styles.connections} viewBox="0 0 640 670" fill="none" aria-hidden="true" data-skyi-reveal="about-identity-line" data-scroll-delay="180">
            <path d="M64 12H432Q450 12 450 30V128H590Q616 128 616 154V526Q616 552 590 552H362V628H80Q38 628 38 586V480" />
            <path className={styles.blueTrace} d="M64 12H174M616 300V392M80 628H166" />
            <circle cx="64" cy="12" r="4"/><circle cx="38" cy="480" r="4"/>
          </svg>
          <div className={styles.rearFrame} data-skyi-reveal="about-identity-main" data-scroll-delay="80">
            <div className={styles.rearPhoto}><Image {...content.images.operator} alt={content.images.operator.alt} fill sizes="(max-width: 699px) 60vw, (max-width: 1099px) 46vw, 30vw" quality={90} /></div>
          </div>
          <div className={styles.perspectiveBadge} data-skyi-reveal="about-identity-badge" data-scroll-delay="320"><ScanLine aria-hidden="true" strokeWidth={1.2}/><span>A closer view.<strong>A clearer brief.</strong></span></div>
          <div className={styles.detailBadge} data-skyi-reveal="about-identity-note" data-scroll-delay="440"><Focus aria-hidden="true" strokeWidth={1.2}/><span>The detail.<strong>The bigger picture.</strong></span></div>
          <div className={styles.frontFrame} data-skyi-reveal="about-identity-detail" data-scroll-delay="260">
            <div className={styles.frontPhoto}><Image {...content.images.interior} alt={content.images.interior.alt} fill sizes="(max-width: 699px) 37vw, (max-width: 1099px) 29vw, 19vw" quality={90} /></div>
            <span className={styles.photoNote}>A view within</span>
          </div>
          <figcaption className={styles.caption}>Illustrative industrial settings</figcaption>
        </figure>

        <div className={styles.copy}>
          <p className={styles.eyebrow} data-skyi-reveal="left"><span aria-hidden="true"/>{content.eyebrow}</p>
          <h2 id="about-identity-title" className={styles.heading}><span data-skyi-reveal="left">{content.heading}</span><span data-skyi-reveal="right" data-scroll-delay="100">{content.continuation} <em>{content.emphasis}</em></span></h2>
          <fieldset className={styles.switcher} data-about-story>
            <legend className={styles.srOnly}>Get to know Sky I: choose a perspective</legend>
            <div className={styles.tabs} data-skyi-reveal="contact-fade">
              {content.perspectives.map((item, index) => <Fragment key={item.id}>
                <input className={styles.choice} type="radio" name="about-story" id={`about-story-${item.id}`} value={item.id} defaultChecked={index === 0} aria-controls={`about-story-panel-${item.id}`} />
                <label className={styles.tab} htmlFor={`about-story-${item.id}`}>{item.label}</label>
              </Fragment>)}
            </div>
            <div className={styles.panels}>
              {content.perspectives.map(item => <div key={item.id} id={`about-story-panel-${item.id}`} className={styles.panel} data-perspective={item.id} data-about-story-panel role="region" aria-labelledby={`about-story-${item.id}-title`}>
                <div data-about-story-copy data-skyi-reveal="about-identity-copy">
                  <h3 id={`about-story-${item.id}-title`}>{item.title}</h3>
                  <p>{item.body}</p>
                  <ul>{item.points.map(point => <li key={point}><Check size={14} aria-hidden="true" strokeWidth={1.6}/><span>{point}</span></li>)}</ul>
                </div>
              </div>)}
            </div>
          </fieldset>
          <div className={styles.actionRow}>
            <a className={styles.action} href={content.action.href} data-skyi-reveal="contact-fade"><span>{content.action.label}</span><span className={styles.actionArrow}><ArrowRight size={21} aria-hidden="true"/></span></a>
            <p className={styles.actionNote} data-skyi-reveal="right">Your asset.<br/>Your next question.</p>
          </div>
        </div>
      </div>
      <ul className={styles.scopes} aria-label="From inspection to a practical next step">
        {content.scopes.map((scope, index) => {
          const Icon = scopeIcons[index];
          return <li key={scope.title} data-skyi-reveal="about-descriptor" data-scroll-delay={index * 100}><span className={styles.scopeIcon}><Icon aria-hidden="true" strokeWidth={1.25}/></span><strong>{scope.title}</strong><span>{scope.detail}</span></li>;
        })}
      </ul>
    </div>
  </section>;
}
