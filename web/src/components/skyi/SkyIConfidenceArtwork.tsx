import Image from "next/image";
import styles from "./SkyIConfidence.module.css";
import { skyIConfidence } from "@/content/skyi-confidence";

export function ConfidenceScene() {
  return <figure className={styles.scene} data-skyi-reveal="confidence-scene" data-scroll-delay="80">
    <Image src={skyIConfidence.imagery.scene} alt="" fill sizes="(max-width: 767px) 90vw, (max-width: 1599px) 44vw, 680px" quality={90} />
    <figcaption>{skyIConfidence.imagery.caption}</figcaption>
  </figure>;
}
