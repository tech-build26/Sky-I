import { ArrowDownRight, ArrowUpRight, Play } from "lucide-react";
import { internalFilms, externalFilm } from "@/content/skyi-inspection-films";
import { internalEnquiryHref } from "@/content/skyi-internal-inspections";
import { SkyIInspectionPlayer } from "./SkyIInspectionPlayer";
import styles from "./SkyIInspectionFilms.module.css";

export function SkyIInternalFilms() {
  return <section id="inspection-films" className={styles.section} aria-labelledby="inspection-films-title" tabIndex={-1}>
    <div className={styles.container}>
      <div className={styles.intro}>
        <div><p className={styles.eyebrow} data-skyi-reveal="inspection-left">Inside the inspection / Two perspectives</p>
          <h2 id="inspection-films-title" className={styles.title} data-skyi-reveal="inspection-title-left">Beyond the<br /><em>access point.</em></h2></div>
        <div className={styles.invitation} data-skyi-reveal="inspection-right"><ArrowDownRight size={40} strokeWidth={1} aria-hidden="true" /><p>Meet the space from the camera’s perspective. Then follow the flight through it.</p><span>Choose your view. Press play.</span></div>
      </div>
      <div className={styles.theatre} data-inspection-viewing-room>
        <fieldset className={styles.choices} data-skyi-reveal="contact-fade"><legend className={styles.srOnly}>Choose an inspection film</legend>
          {internalFilms.map((film, index) => <div className={styles.choice} key={film.id}>
            <input type="radio" name="inspection-film" id={`choose-${film.id}`} value={film.id} defaultChecked={index === 0} aria-controls={`${film.id}-panel`} />
            <label htmlFor={`choose-${film.id}`}><span className={styles.choiceIndex}>0{index + 1}</span><span><small>{film.label}</small><strong>{film.title}</strong></span><span className={styles.choiceEnd}><Play size={15} aria-hidden="true" /><small>{film.duration}</small></span></label>
          </div>)}
        </fieldset>
        <div className={styles.projection} data-skyi-reveal="contact-fade">
          <span className={styles.projectionEdge} data-skyi-reveal="inspection-rule" aria-hidden="true" />
          {internalFilms.map(film => <div id={`${film.id}-panel`} className={styles.filmPanel} data-view={film.id} key={film.id}>
            <SkyIInspectionPlayer film={film} />
            <div className={styles.filmDescription} id={`${film.id}-description`} data-film-note data-skyi-reveal="inspection-note"><span className={styles.eyebrow}>In this film</span><p>{film.description}</p></div>
          </div>)}
        </div>
      </div>
      <div className={styles.afterword} data-skyi-reveal="contact-fade"><p>Two views of the inspection. One question: <em>what do you need to see?</em></p><a href={internalEnquiryHref}>Discuss your asset <ArrowUpRight size={18} aria-hidden="true" /></a></div>
    </div>
  </section>;
}

export function SkyIExternalFilm() {
  return <div id="external-film" className={styles.external} aria-labelledby="external-film-title" tabIndex={-1}>
    <div className={styles.externalIntro}>
      <div data-skyi-reveal="inspection-left"><p className={styles.eyebrow}>From the wider view / To the working view</p><h3 id="external-film-title">At the <em>surface.</em></h3></div>
      <p data-skyi-reveal="inspection-right">A closer perspective changes the conversation. Step into the operator’s view of an industrial structure.</p>
    </div>
    <div className={styles.operatorFrame} data-skyi-reveal="contact-fade"><span className={styles.operatorEdge} data-skyi-reveal="inspection-rule" aria-hidden="true" /><SkyIInspectionPlayer film={externalFilm} /></div>
    <div className={styles.operatorNotes}>
      <p id={`${externalFilm.id}-description`} data-skyi-reveal="inspection-left">{externalFilm.description}</p>
      <div className={styles.specialist} data-skyi-reveal="inspection-right"><span className={styles.eyebrow}>Read the view in context</span><p>This example includes a specialist measurement display. Measurement requirements, equipment and the interpretation of readings are agreed separately for your asset.</p></div>
    </div>
  </div>;
}
