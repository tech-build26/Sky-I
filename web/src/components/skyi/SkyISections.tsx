// ===== Full local navigation destinations =====
import { skyISite } from "@/config/site";
import { enquiryEmailHref } from "@/config/enquiry";
import Image from "next/image";
import { skyIFieldPhotography } from "@/content/skyi-field-photography";
import { contactHref, contactPrivacyHref } from "@/content/skyi-contact";
import { SkyIServices } from "./SkyIServices";
import { SkyIImpact } from "./SkyIImpact";
import { SkyIConfidence } from "./SkyIConfidence";
import { SkyIPlanning } from "./SkyIPlanning";
import contactStyles from "./SkyIContact.module.css";
import { ArrowUpRight } from "lucide-react";

export function SkyISections() {
  return <>
    {/* ===== Services Section ===== */}
    <SkyIServices />
    <SkyIImpact />
    <SkyIConfidence />
    <SkyIPlanning />
    {/* ===== Contact Section ===== */}
    <section id="contact" className={contactStyles.section} tabIndex={-1} aria-labelledby="skyi-contact-title">
      <div className={contactStyles.photograph}>
        <Image {...skyIFieldPhotography.contact} alt={skyIFieldPhotography.contact.alt} sizes="(max-width: 900px) 100vw, (max-width: 1600px) 45vw, 690px" />
      </div>
      <div className={contactStyles.layout}>
        <div className={contactStyles.intro} data-skyi-reveal="closing-left">
          <p className={contactStyles.eyebrow}>Contact / Discuss your inspection</p>
          <h2 id="skyi-contact-title" className={contactStyles.heading}>Your site.<br />Your question.<br /><em>Let’s talk.</em></h2>
          <p className={contactStyles.description}>Share the site location, asset and question. We’ll discuss suitability, access and scope.</p>
          <a className={contactStyles.direct} href={enquiryEmailHref} aria-label={`${skyISite.email} (also sends to reception)`}><span>{skyISite.email}</span><ArrowUpRight size={22} aria-hidden="true" /></a>
          <p className={contactStyles.sharedContact}>Sky I and Skyriders share this contact team.</p>
          <div className={contactStyles.phones}><a href={`tel:${skyISite.phone.replace(/[^\d+]/g,"")}`}><span>Midrand</span>{skyISite.phone}</a><a href={`tel:${skyISite.cellphone.replace(/[^\d+]/g,"")}`}><span>Midrand cellphone</span>{skyISite.cellphone}</a><a href={`tel:${skyISite.regionalOffice.phone.replace(/[^\d+]/g,"")}`}><span>eMalahleni</span>{skyISite.regionalOffice.phone}</a></div>
        </div>
        <div className={contactStyles.enquiry} data-skyi-reveal="closing-right" data-scroll-delay="140">
          <p className={contactStyles.formHeading}>A place for your next question.</p>
          <p className={contactStyles.description}>Start your enquiry, find an office and plan your visit on our dedicated contact page.</p>
          <a className={contactStyles.direct} href={contactHref}><span>Let’s start a conversation</span><ArrowUpRight size={22} aria-hidden="true" /></a>
          <a className={contactStyles.direct} href={`${contactHref}#offices`}><span>Find the team</span><ArrowUpRight size={22} aria-hidden="true" /></a>
          <div id="enquiry-privacy" className={contactStyles.privacy} tabIndex={-1}><a href={contactPrivacyHref}>Your enquiry details <ArrowUpRight size={16} aria-hidden="true" /></a></div>
        </div>
      </div>
    </section>
  </>;
}
