"use client";

import { useState } from "react";
import Image from "next/image";
import { Activity, ArrowRight, Building2, Camera, Clock3, Compass, House, Send, Settings, Thermometer, Video } from "lucide-react";
import { skyIPlanning } from "@/content/skyi-planning";
import { safetyHref } from "@/content/skyi-safety";
import { useClientReady } from "@/hooks/useClientReady";
import { skyIFieldPhotography } from "@/content/skyi-field-photography";
import { SkyISketchFrame } from "./SkyISketchFrame";
import styles from "./SkyIPlanning.module.css";

const optionIcons = [[House, Building2, Compass], [Settings, Clock3, Activity], [Camera, Video, Thermometer]];

export function SkyIPlanning() {
  const [choices, setChoices] = useState([0, 2, 0]);
  const ready = useClientReady();

  return <section id="safety" className={styles.section} tabIndex={-1} aria-labelledby="skyi-planning-title">
    <div className={styles.layout}>
      <div className={styles.intro}>
        <p className={styles.eyebrow} data-skyi-reveal="planning-left">Safety & preparation <span>/</span> Before we fly</p>
        <h2 id="skyi-planning-title" data-skyi-reveal="planning-title" data-scroll-delay="80">A good inspection<br /> starts <em>on the ground.</em></h2>
        <p className={styles.description} data-skyi-reveal="planning-left" data-scroll-delay="160">Choose the setting, conditions and evidence you need. Take this starting brief to the team, then agree suitability and access before scheduling.</p>
        <a className={styles.safetyLink} href={safetyHref} data-skyi-reveal="safety-fade">Explore safety & preparation <ArrowRight size={18} aria-hidden="true"/></a>
        <figure className={styles.sitePhoto} data-skyi-reveal="planning-photo" data-scroll-delay="240">
            <SkyISketchFrame className={styles.siteFrame}>
              <Image src={skyIFieldPhotography.preparation.src} width={skyIFieldPhotography.preparation.width} height={skyIFieldPhotography.preparation.height} alt={skyIFieldPhotography.preparation.alt} sizes="(max-width: 1099px) 90vw, (max-width: 1599px) 44vw, 680px" />
            </SkyISketchFrame>
            <figcaption>{skyIFieldPhotography.preparation.caption}</figcaption>
        </figure>
      </div>
      <form className={styles.workbench} action="/contact/#contact" method="get">
        <header className={styles.workbenchHeader} data-skyi-reveal="planning-right" data-scroll-delay="120">
          <h3>Shape the inspection brief</h3>
          <p>Tell us the key details, and we’ll discuss suitability, permissions and access before work is scheduled.</p>
        </header>
        <div className={styles.questions}>{skyIPlanning.map((group, index) => <fieldset className={styles.group} key={group.name} data-skyi-reveal="planning-right" data-scroll-delay={220 + index * 100}>
          <legend><span className={styles.number} aria-hidden="true">{index + 1}</span>{group.label}</legend>
          <p id={`skyi-plan-${group.name}-note`} className={styles.note}>{group.description}</p>
          <div className={styles.choices}>{group.options.map((option, optionIndex) => {
            const Icon = optionIcons[index][optionIndex];
            return <label key={option}>
              <input type="radio" name={group.name} value={option} checked={choices[index] === optionIndex} aria-describedby={`skyi-plan-${group.name}-note`} onChange={() => setChoices(current => current.map((choice, i) => i === index ? optionIndex : choice))} />
              <span><Icon size={21} strokeWidth={1.6} aria-hidden="true" /><span>{option}</span><span className={styles.selectedMark} aria-hidden="true" /></span>
            </label>;
          })}</div>
        </fieldset>)}</div>
        <div className={styles.handoff} data-skyi-reveal="planning-handoff" data-scroll-delay="520">
          <span className={styles.iconCircle}><Send size={23} strokeWidth={1.5} aria-hidden="true" /></span>
          <div><p className={styles.handoffTitle}>Take this brief to the team</p><p className={styles.disclaimer}>Site access, permissions and inspection suitability need agreement before work is scheduled.</p></div>
          <button className={styles.action} type="submit">{ready ? "Take to the team" : "Discuss your inspection"}<ArrowRight size={22} strokeWidth={1.6} aria-hidden="true" /></button>
        </div>
      </form>
    </div>
  </section>;
}
