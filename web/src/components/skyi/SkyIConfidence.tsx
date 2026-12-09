import { ArrowRight } from "lucide-react";
import { skyIConfidence } from "@/content/skyi-confidence";
import { ConfidenceScene } from "./SkyIConfidenceArtwork";
import styles from "./SkyIConfidence.module.css";

export function SkyIConfidence() {
  return <section id="testimonials" className={styles.section} tabIndex={-1} aria-labelledby="skyi-confidence-title">
    <div className={styles.container}>
      <div className={styles.hero}>
        <div className={styles.intro}>
          <p className={styles.eyebrow} data-skyi-reveal="left" data-scroll-delay="40"><span>{skyIConfidence.eyebrow}</span> / {skyIConfidence.context}</p>
          <h2 id="skyi-confidence-title" data-skyi-reveal="confidence-center" data-scroll-delay="100">Clear <em>scope.</em><span>{skyIConfidence.emphasis}</span></h2>
          <p className={styles.description} data-skyi-reveal="left" data-scroll-delay="180">{skyIConfidence.introduction}</p>
          <a className={styles.action} href="/contact/" data-skyi-reveal="confidence-center" data-scroll-delay="320"><span>{skyIConfidence.action}</span><span className={styles.actionCircle} aria-hidden="true"><ArrowRight size={24} strokeWidth={1.6} /></span></a>
        </div>
        <ConfidenceScene />
      </div>
      <dl className={styles.questions}>{skyIConfidence.questions.map((question, index) =>
        <div className={styles.question} key={question.title} data-skyi-reveal={index === 1 ? "confidence-center" : index === 2 ? "right" : "left"} data-scroll-delay={index * 90}>
          <dt>{question.title}</dt>
          <dd>{question.body}</dd>
        </div>
      )}</dl>
    </div>
  </section>;
}
