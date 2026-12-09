import { ArrowUpRight, Plus } from "lucide-react";
import { windowWashing as content } from "@/content/skyi-window-washing";
import styles from "./SkyIWashingStudy.module.css";

type StudyView = typeof content.considerations[number]["id"];

// A conceptual building, not a surveyed elevation, work zone or flight path.
function BuildingDrawing({ view }: { view?: StudyView }) {
  return <svg viewBox="0 0 640 560" fill="none" aria-hidden="true">
    <g className={styles.building} stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
      <path d="m150 140 200-55 140 77v335l-140-77-200 55V140Z" fill="currentColor" fillOpacity=".025" />
      <path d="M350 85v335m0-251-200 55m200 29-200 55m200 29-200 55m200 28-200 55M350 169l140 77m-140 7 140 77m-140 7 140 77m-140 6 140 77M200 126v335m50-349v335m50-349v335m97-322v335m46-310v335" opacity=".5" />
      <path d="m150 140 140 77 200-55M290 217v335" opacity=".12" />
      <path d="m75 491 200-55 286 80M126 515l202-56 185 51" opacity=".3" />
    </g>
    {view === "surface" && <>
      <g className={styles.focusPlane} data-skyi-reveal="washing-study" data-scroll-delay="100">
        <path d="m200 210 100-28v168l-100 28V210Z" fill="currentColor" fillOpacity=".15" stroke="currentColor" />
        <path d="M250 196v168m-50-70 100-28" stroke="currentColor" />
        <path d="M82 245h64l54 7m100 56 89-25h111" stroke="currentColor" strokeDasharray="3 5" />
        <circle cx="200" cy="252" r="4" fill="currentColor" /><circle cx="300" cy="308" r="4" fill="currentColor" />
        <text x="33" y="231">Glazing</text><text x="418" y="270">Frames & joints</text>
      </g>
      <path className={styles.trace} d="m200 210 100-28v168l-100 28V210Z" pathLength="1" strokeDasharray="1" data-skyi-reveal="washing-trace" data-scroll-delay="250" />
    </>}
    {view === "ground" && <>
      <g className={styles.focusPlane} data-skyi-reveal="washing-study" data-scroll-delay="100">
        <path d="m62 464 291-81 224 122-291 43L62 464Z" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeDasharray="5 6" />
        <path d="m245 449 38-10v-54l-38 10v54Z" fill="currentColor" fillOpacity=".23" stroke="currentColor" />
        <path d="M264 412h-90l-57-43M425 469v-70h101" stroke="currentColor" />
        <circle cx="264" cy="412" r="4" fill="currentColor" /><circle cx="425" cy="469" r="4" fill="currentColor" />
        <text x="36" y="354">Entrances & routes</text><text x="411" y="386">Working area</text>
      </g>
      <path className={styles.trace} d="m105 485 183 47 248-36" pathLength="1" strokeDasharray="1" data-skyi-reveal="washing-trace" data-scroll-delay="250" />
    </>}
    {view === "plan" && <>
      <g className={styles.focusPlane} data-skyi-reveal="washing-study" data-scroll-delay="100">
        <path d="m150 140 200-55v335l-200 55V140Z" fill="currentColor" fillOpacity=".09" stroke="currentColor" />
        <path d="M150 224l200-55m-200 139 200-55m-200 139 200-55" stroke="currentColor" strokeDasharray="4 6" />
        <path d="M350 127h99l45-44M150 349H79" stroke="currentColor" /><circle cx="350" cy="127" r="4" fill="currentColor" />
        <text x="447" y="69">Coverage</text><text x="34" y="334">Sequence</text>
      </g>
      <path className={styles.trace} d="m177 430 146-40V140l-146 40v250Z" pathLength="1" strokeDasharray="1" data-skyi-reveal="washing-trace" data-scroll-delay="250" />
    </>}
  </svg>;
}

export function SkyIWashingStudy() {
  return <div id="washing-building-study" className={styles.study}>
    <div className={styles.heading} data-washing-airspace="study-heading" data-washing-flight-clear>
      <p className={styles.eyebrow} data-skyi-reveal="washing-left">A closer look / Three connected views</p>
      <p className={styles.invitation} data-skyi-reveal="washing-right">Explore what shapes <em>your clean.</em><ArrowUpRight size={23} strokeWidth={1.2} aria-hidden="true" /></p>
    </div>
    <div className={styles.explorer}>
      <div className={styles.restingDrawing} aria-hidden="true" data-washing-airspace="study"><BuildingDrawing /><span>The whole building.</span></div>
      {content.considerations.map((item, index) => <details key={item.id} className={styles.view} name="washing-building-views" open={index === 0} data-inspection-choice data-washing-view={item.id}>
        <summary data-skyi-reveal="washing-right" data-scroll-delay={index * 100} data-washing-flight-clear>
          <span className={styles.index}>0{index + 1}</span>
          <span className={styles.viewTitle}><span>{item.label}</span><span className={styles.title}>{item.title}</span></span>
          <Plus size={23} strokeWidth={1.2} aria-hidden="true" />
        </summary>
        <div className={styles.viewContent}>
          <figure className={styles.drawing} data-washing-airspace="open-study" data-inspection-scene-frame>
            <span className={styles.drawingWord} data-skyi-reveal="washing-left" data-washing-flight-clear>{item.word}</span>
            <div className={styles.drawingPlane} data-skyi-reveal="washing-study"><BuildingDrawing view={item.id} /></div>
            <figcaption data-skyi-reveal="washing-rise" data-washing-flight-clear><span>Conceptual building study</span>{item.drawing}</figcaption>
          </figure>
          <div className={styles.explanation} data-skyi-reveal="washing-rise" data-scroll-delay="100" data-washing-flight-clear>
            <p>{item.body}</p>
            <div className={styles.briefNote}><p>{item.prompt}</p><p>{item.note}</p></div>
            <p className={styles.takeaway}>{item.takeaway}</p>
          </div>
        </div>
      </details>)}
    </div>
    <a className={styles.continueLink} href="#washing-brief" data-skyi-reveal="washing-rule" data-washing-airspace="context-link" data-washing-flight-clear><span>From the whole picture <em>to your brief.</em></span><ArrowUpRight size={26} strokeWidth={1.2} aria-hidden="true" /></a>
  </div>;
}
