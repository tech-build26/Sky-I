import { SkyIRouteLink } from "./SkyIRouteLink";
import Image from "next/image";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { skyISite } from "@/config/site";
import { enquiryEmailHref } from "@/config/enquiry";
import { contactHref, contactPrivacyHref } from "@/content/skyi-contact";
import { internalInspectionHref } from "@/content/skyi-internal-inspections";
import { externalInspectionHref } from "@/content/skyi-external-inspections";
import { windowWashingHref } from "@/content/skyi-window-washing";
import { safetyHref } from "@/content/skyi-safety";
import { sectorsHref } from "@/content/skyi-sectors";
import { SocialRail } from "../ui/social-rail";
import { MotionPreference } from "../ui/MotionPreference";
import { SkyIControls } from "./SkyIControls";
import styles from "./SkyIFooter.module.css";

const phoneHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export function SkyIFooter({ sisterUrl, homeBase = "" }: { sisterUrl: string; homeBase?: "" | "/home/" }) {
  return <footer id="skyi-footer" className={styles.footer}>
    <div className={styles.container}>
      <div className={styles.signature} data-skyi-reveal="closing-up">
        <SkyIRouteLink href="/" aria-label="Sky I — company selection" className={styles.logo}><Image src="/images/sky-i-logo-20261005.png" alt="Sky I" width={1254} height={1254} sizes="80px" /></SkyIRouteLink>
        <div className={styles.identity}><p>Sky I / Industrial drone solutions</p><p className={styles.signoff}>A clearer view. A practical next step.</p></div>
        <a className={styles.back} href="#opening"><span>Back to top</span><ArrowUp size={18} aria-hidden="true" /></a>
      </div>
      <div className={styles.directory}>
        <div className={styles.contact} data-skyi-reveal="closing-left" data-scroll-delay="60">
          <h2 className={styles.label}>Keep the conversation going</h2>
          <a className={styles.email} href={enquiryEmailHref} aria-label={`${skyISite.email} (also sends to reception)`}><span>{skyISite.email}</span><ArrowUpRight size={18} aria-hidden="true" /></a>
          <a className={styles.secondaryEmail} href={enquiryEmailHref}>reception@ropeaccess.co.za</a>
          <nav className={styles.navigation} aria-label="Footer navigation"><SkyIRouteLink href="/about/">About</SkyIRouteLink><a href={`${homeBase}#services`}>Services</a><SkyIRouteLink href={internalInspectionHref}>Internal inspections</SkyIRouteLink><SkyIRouteLink href={externalInspectionHref}>External inspections</SkyIRouteLink><SkyIRouteLink href={windowWashingHref}>Window washing</SkyIRouteLink><SkyIRouteLink href={sectorsHref}>Sectors</SkyIRouteLink><SkyIRouteLink href={safetyHref}>Safety & preparation</SkyIRouteLink><SkyIRouteLink href={contactHref}>Contact</SkyIRouteLink></nav>
        </div>
        <div className={styles.office} data-skyi-reveal="closing-up" data-scroll-delay="140"><h2 className={styles.label}>Midrand <span>Gauteng</span></h2><address>{skyISite.address}</address><a href={phoneHref(skyISite.phone)}>{skyISite.phone}<ArrowUpRight size={16} aria-hidden="true" /></a><a href={phoneHref(skyISite.cellphone)}><span><span className={styles.phoneLabel}>Cellphone</span>{skyISite.cellphone}</span><ArrowUpRight size={16} aria-hidden="true" /></a></div>
        <div className={styles.office} data-skyi-reveal="closing-right" data-scroll-delay="220"><h2 className={styles.label}>{skyISite.regionalOffice.name} <span>Mpumalanga</span></h2><address>{skyISite.regionalOffice.address}</address><a href={phoneHref(skyISite.regionalOffice.phone)}>{skyISite.regionalOffice.phone}<ArrowUpRight size={16} aria-hidden="true" /></a></div>
      </div>
      <div className={styles.family} data-skyi-reveal="closing-up" data-scroll-delay="120">
        <a className={styles.sister} href={sisterUrl}><Image src="/images/sky-logo.png" alt="Skyriders" width={1500} height={1250} sizes="64px" /><span><span className={styles.sisterLabel}>Our rope access sister company</span><span className={styles.sisterAction}>Meet Skyriders <ArrowUpRight size={15} aria-hidden="true" /></span></span></a>
        <div className={styles.social}><span>Skyriders social pages</span><SocialRail className={styles.socialRail} aria-label="Skyriders social pages in the footer" /></div>
      </div>
      <div className={styles.bottom} data-skyi-reveal="closing-up" data-scroll-delay="200"><p>© {new Date().getFullYear()} Sky I · South Africa</p><MotionPreference /><a href={contactPrivacyHref}>Your enquiry details</a><SkyIRouteLink href="/">Company selection <ArrowUpRight size={13} aria-hidden="true" /></SkyIRouteLink></div>
      <SkyIControls />
    </div>
  </footer>;
}
