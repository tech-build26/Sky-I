import styles from "./SkyIExternalInspections.module.css";

// The supplied Phantom reference remains until its WebGL scene renders.
export function SkyIExternalAircraft() {
  return <>
    <div className={styles.flightBand} aria-hidden="true" />
    <div className={styles.flight} data-external-aircraft aria-hidden="true">
      <canvas className={styles.aircraftRig} data-external-rig />
    </div>
  </>;
}
