"use client";

import { SkyIRouteLink } from "./SkyIRouteLink";

// ===== Independent logo and detached navigation =====
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, ChevronDown } from "lucide-react";
import { skyISite } from "@/config/site";
import { enquiryEmailHref } from "@/config/enquiry";
import { skyISolutions } from "@/content/skyi-solutions";
import { contactHref } from "@/content/skyi-contact";
import { safetyHref } from "@/content/skyi-safety";
import { sectorsHref } from "@/content/skyi-sectors";
import { useSkyIMotion } from "./SkyIProvider";
import { useClientReady } from "@/hooks/useClientReady";
import styles from "./SkyINavigation.module.css";

import { SocialRail } from "../ui/social-rail";

const MotionLink = motion.create(SkyIRouteLink);

const items: { id: string; label: string; pending?: boolean }[] = [
  { id: "about", label: "About" }, { id: "services", label: "Services" },
  { id: "sectors", label: "Sectors" }, { id: "safety", label: "Safety" },
  { id: "contact", label: "Contact" },
];

export function SkyINavigation({ sisterUrl, page = "home" }: { sisterUrl: string; page?: "home" | "about" | "internal" | "external" | "washing" | "contact" | "sectors" }) {
  const servicePage = page === "internal" || page === "external" || page === "washing";
  const currentService = page === "washing" ? "window-washing" : servicePage ? `${page}-inspections` : undefined;
  const navigation = page !== "home" ? [{ id: "opening", label: "Home" }, ...items] : items;
  const destination = (id: string) => {
    switch (id) {
      case "about": return "/about/";
      case "contact": return contactHref;
      case "sectors": return sectorsHref;
      case "safety": return safetyHref;
      case "opening": return "/home/";
      default: return page === "home" ? `#${id}` : `/home/#${id}`;
    }
  };
  const current = (id: string) => id === page ? "page" as const : undefined;
  const { paused, menuOpen, setMenuOpen } = useSkyIMotion();
  const ready = useClientReady();
  const [active, setActive] = useState("opening");
  const [compact, setCompact] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const [pastHero, setPastHero] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const services = useRef<HTMLDetailsElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = document.getElementById("skyi-main");
    if (!main) return;
    let frame = 0;
    const clearHeader = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLElement) || target.tabIndex < 0 || !target.matches(":focus-visible")) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bar = header.current;
        if (document.activeElement !== target || !bar || getComputedStyle(bar).visibility === "hidden") return;
        const visibleTarget = target instanceof HTMLInputElement && target.type === "radio" ? target.labels?.[0] ?? target : target;
        const edge = bar.getBoundingClientRect().bottom + 12;
        const bounds = visibleTarget.getBoundingClientRect();
        if (bounds.top < edge && bounds.bottom > 0 && window.scrollY > 0) {
          window.scrollBy({ top: bounds.top - edge, behavior: "instant" });
        }
      });
    };
    main.addEventListener("focusin", clearHeader);
    return () => { cancelAnimationFrame(frame); main.removeEventListener("focusin", clearHeader); };
  }, []);

  useEffect(() => {
    const close = (event: PointerEvent) => { if (event.target instanceof Node && !services.current?.contains(event.target) && services.current) services.current.open = false; };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape" && services.current?.open) { services.current.open = false; services.current.querySelector("summary")?.focus(); } };
    document.addEventListener("pointerdown", close); document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", escape); };
  }, []);

  // ===== Current section indicator =====
  useEffect(() => {
    const main = document.getElementById("skyi-main");
    const sections = Array.from(main?.querySelectorAll<HTMLElement>("section[id]") ?? []);
    const footer = document.getElementById("skyi-footer");
    const contact = page === "about" ? null : document.getElementById(servicePage ? `${page}-enquiry` : "contact");
    if (footer) sections.push(footer);
    let frame = 0;
    let current = "";
    const update = () => {
      frame = 0;
      setCompact(window.scrollY > 180);
      const hero = document.getElementById("opening");
      const camera = hero?.closest<HTMLElement>("[data-skyi-parallax]");
      // A held hero is a backdrop; navigation follows its natural boundary.
      const heroBottom = camera && hero ? camera.getBoundingClientRect().top + hero.offsetHeight : hero?.getBoundingClientRect().bottom ?? 0;
      setHeroVisible(heroBottom > Math.min(innerHeight * .2, 180));
      setPastHero(heroBottom <= 0);
      // Keep the floating return clear of enquiry controls at either boundary.
      const contactBounds = contact?.getBoundingClientRect();
      setContactVisible(!!contactBounds && contactBounds.top < innerHeight && contactBounds.bottom > 0);
      const line = Math.min(innerHeight * .28, 220);
      let next = "opening";
      for (const section of sections) {
        if (section.getBoundingClientRect().top > line) break;
        next = section.id;
      }
      // A compact footer can sit below the reading line at the end of the page.
      if (footer && Math.ceil(window.scrollY + innerHeight) >= document.documentElement.scrollHeight - 2) next = footer.id;
      if (next !== current) { current = next; setActive(next); }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    // Include the hero and recompute from geometry in either scroll direction.
    const resize = new ResizeObserver(schedule);
    if (main) resize.observe(main);
    if (footer) resize.observe(footer);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame); resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
    };
  }, [page, servicePage]);

  // ===== Focus trap, page isolation and reversible scroll lock =====
  useEffect(() => {
    if (!menuOpen || !dialog.current) return;
    const panel = dialog.current;
    const targets = () => Array.from(panel.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),summary')).filter(node => !!node.getClientRects().length);
    const previous = document.activeElement as HTMLElement | null;
    const opener = button.current;
    const oldOverflow = document.body.style.overflow;
    const content = document.getElementById("skyi-main");
    const footer = document.getElementById("skyi-footer");
    const nav = document.getElementById("skyi-desktop-nav");
    const socialRail = document.getElementById("skyi-social-rail");
    const sisterLogo = document.getElementById("skyi-sister-logo");
    const isolated = [content, footer, nav, socialRail, sisterLogo].filter((node): node is HTMLElement => !!node);
    isolated.forEach(node => { node.inert = true; });
    document.body.style.overflow = "hidden";
    targets()[0]?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); setMenuOpen(false); }
      if (event.key !== "Tab") return;
      const controls = targets();
      const first = controls[0], last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    const media = matchMedia("(min-width: 1024px)");
    const closeDesktop = () => { if (media.matches) setMenuOpen(false); };
    document.addEventListener("keydown", key);
    media.addEventListener("change", closeDesktop);
    return () => {
      document.body.style.overflow = oldOverflow;
      isolated.forEach(node => { node.inert = false; });
      document.removeEventListener("keydown", key);
      media.removeEventListener("change", closeDesktop);
      (previous?.isConnected ? previous : opener)?.focus();
    };
  }, [menuOpen, setMenuOpen]);

  const showIdentity = page !== "home" || heroVisible;
  return <>
    <header ref={header} className={styles.header} data-compact={compact} data-section={active} data-hero-visible={showIdentity}>
    <SkyIRouteLink href="/" className={styles.logo} data-skyi-logo data-hero-enter="down" tabIndex={showIdentity ? undefined : -1} aria-hidden={!showIdentity || undefined} aria-label="Sky I — company selection"><Image src="/images/sky-i-logo-20261005.png" alt="Sky I" width={1254} height={1254} sizes="(max-width:1023px) 54px, 64px" loading="eager" /></SkyIRouteLink>
    <nav id="skyi-desktop-nav" aria-label="Sky I" className={`${styles.nav} ${ready ? styles.enhancedNav : ""}`} data-section={active}>
      {navigation.map((item, index) => item.id === "services" ? <details key={item.id} ref={services} className={styles.servicesMenu} data-current={servicePage || active === "services"} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) event.currentTarget.open = false; }}><summary>Services <ChevronDown size={14} aria-hidden="true" /></summary><div className={styles.servicesPanel}>{skyISolutions.map(solution => <SkyIRouteLink key={solution.id} href={solution.href} aria-current={solution.id === currentService ? "page" : undefined} onClick={() => { if (services.current) services.current.open = false; }}>{solution.title}<span aria-hidden="true">↗</span></SkyIRouteLink>)}<a href={destination("services")} onClick={() => { if (services.current) services.current.open = false; }}>All services<span aria-hidden="true">→</span></a></div></details> : item.pending ? <span key={item.id} className={styles.pending} aria-disabled="true" title={`${item.label} — coming soon`} data-hero-enter="down" data-hero-delay={index * 55}>{item.label}</span> : <SkyIRouteLink key={item.id} href={destination(item.id)} aria-current={current(item.id)} data-hero-enter="down" data-hero-delay={index * 55}>
        {item.label}{current(item.id) && <motion.span className={styles.indicator} layoutId="skyi-nav-indicator" transition={{ duration: paused ? 0 : 0.3 }} />}
      </SkyIRouteLink>)}
    </nav>
    <a id="skyi-sister-logo" data-hero-enter="right" data-hero-delay="260" href={sisterUrl} className={styles.sisterLogo} aria-label="Skyriders — rope access specialists" title="Skyriders (ropeaccess.co.za)">
      <Image src="/images/sky-logo.png" alt="Skyriders" width={1500} height={1250} sizes="(max-width:1023px) 68px, 86px" loading="eager" />
    </a>
    {ready && <button ref={button} className={styles.menuButton} aria-expanded={menuOpen} aria-controls={menuOpen ? "skyi-menu" : undefined} onClick={() => setMenuOpen(!menuOpen)}>Menu<span aria-hidden="true">☰</span></button>}
    </header>
    <SocialRail id="skyi-social-rail" className={styles.socialRail} />
    {ready && page === "home" && pastHero && !contactVisible && active !== "skyi-footer" && !menuOpen && <a href="#opening" className={styles.backToTop} aria-label="Back to top" onClick={() => document.getElementById("opening")?.focus({ preventScroll: true })}><span>Back to top</span><ArrowUp size={18} aria-hidden="true" /></a>}
    <AnimatePresence>
      {menuOpen && <motion.div id="skyi-menu" ref={dialog} role="dialog" aria-modal="true" aria-label="Sky I navigation" className={styles.menu}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: paused ? 0 : 0.2 }}>
        <button className={styles.close} onClick={() => setMenuOpen(false)}>Close<span aria-hidden="true">×</span></button>
        <nav aria-label="Sky I mobile">
          {navigation.map((item, index) => item.id === "services" ? <details key={item.id} className={styles.mobileServices} open={servicePage}><summary>Services <ChevronDown size={19} aria-hidden="true" /></summary><div>{skyISolutions.map(solution => <SkyIRouteLink key={solution.id} href={solution.href} aria-current={solution.id === currentService ? "page" : undefined} onClick={() => setMenuOpen(false)}>{solution.title}<span aria-hidden="true">↗</span></SkyIRouteLink>)}<a href={destination("services")} onClick={() => setMenuOpen(false)}>All services<span aria-hidden="true">→</span></a></div></details> : item.pending ? <span key={item.id} className={styles.pending} aria-disabled="true" title={`${item.label} — coming soon`}>{item.label}</span> : <MotionLink key={item.id} href={destination(item.id)} aria-current={current(item.id)} onClick={() => { setMenuOpen(false); if (destination(item.id).startsWith("#")) setTimeout(() => document.getElementById(item.id)?.focus({ preventScroll: true }), 250); }}
            initial={{ opacity: .84, x: paused ? 0 : index % 2 ? 12 : -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: paused ? 0 : .22, delay: paused ? 0 : index * .02 }}>
            {item.label}<span aria-hidden="true">↗</span>
          </MotionLink>)}
        </nav>
        <div className={styles.menuBottom}>
          <p>Sky I inspects.<br />Skyriders does the work.</p>
          {skyISite.email && <a href={enquiryEmailHref} aria-label={`${skyISite.email} (also sends to reception)`}>{skyISite.email}</a>}
          {skyISite.phone && <a href={`tel:${skyISite.phone.replace(/[^\d+]/g, "")}`}>Midrand: {skyISite.phone}</a>}
          <a href={`tel:${skyISite.cellphone.replace(/[^\d+]/g, "")}`}>Midrand cellphone: {skyISite.cellphone}</a>
          <a href={`tel:${skyISite.regionalOffice.phone.replace(/[^\d+]/g, "")}`}>eMalahleni: {skyISite.regionalOffice.phone}</a>
          <a href={sisterUrl}>Skyriders, our rope access sister company ↗</a>
          <SocialRail className={styles.menuSocialRail} aria-label="Skyriders social pages in the menu" />
        </div>
      </motion.div>}
    </AnimatePresence>
  </>;
}
