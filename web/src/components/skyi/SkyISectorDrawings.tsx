export function SectorElevation() {
  return <svg viewBox="0 0 600 292" fill="none" aria-hidden="true">
    <defs>
      <pattern id="sector-hatching" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
        <path d="M0 0v7" stroke="#81afc2" strokeOpacity=".36" />
      </pattern>
    </defs>
    <path d="M15 46h570M15 94h570M15 142h570M15 190h570M15 238h570M77 28v232M213 28v232M387 28v232M525 28v232" stroke="#9ebdcc" strokeOpacity=".16" strokeDasharray="3 6" />
    <g stroke="#9db5bf" strokeWidth="1.3" strokeLinejoin="round">
      <path d="M38 238V91h129v147m-129-8h129M30 91h145m-127 0V73h108v18m-95-18V57h78v16M54 112h96v93H54z" />
      <path d="M55 111h94v93H55z" fill="url(#sector-hatching)" stroke="none" />
      <path d="M65 118v79m11-79v79m11-79v79m11-79v79m11-79v79m11-79v79m11-79v79m11-79v79M54 174h96M54 150h96M34 217h138M54 230v8m96-8v8" />
      <path d="M167 121h20V84h36v154m-56-96h39V103h17m-8-20V55h18v183m-21-183h24M187 101h18M33 97h138" />
      <path d="M257 101l57-32 56 32m-113 0h113v79l-56 35-57-35zM265 101v137m97-137v137m-97-49 97 49m0-49-97 49m49-23v23m-65-137h129" />
      <path d="M257 159h113v21l-56 35-57-35z" fill="url(#sector-hatching)" />
      <path d="M268 114h90m-90 12h90m-90 12h90m-90 12h90m-44-49v58M370 151l79-63 8 11-87 70m23-38 5 13m12-26 5 13m12-27 5 13M427 121v117m-13 0h26" />
      <ellipse cx="514" cy="156" rx="61" ry="21" />
      <path d="M453 156v62c0 12 27 20 61 20s61-8 61-20v-62m-122 35c0 12 27 21 61 21s61-9 61-21m-101-52v-10c0-8 18-14 40-14s40 6 40 14v10m-79-10c0 7 17 13 39 13s40-6 40-13m-40-14v-14h17m-17 76v61m24-64v62m-48-62v62" />
      <path d="M453 213c0 11 27 20 61 20s61-9 61-20v5c0 12-27 20-61 20s-61-8-61-20z" fill="url(#sector-hatching)" />
    </g>
    <g stroke="var(--hero-accent)" strokeWidth="1.5">
      <path d="M15 238h570M15 233v10m570-10v10M101 205v47m213-37v37m200-17v17" />
      <circle cx="101" cy="255" r="4" fill="var(--graphite)" />
      <circle cx="314" cy="255" r="4" fill="var(--graphite)" />
      <circle cx="514" cy="255" r="4" fill="var(--graphite)" />
    </g>
  </svg>;
}

export function IsolationBoundary() {
  return <svg viewBox="0 0 450 300" fill="none" aria-hidden="true">
    <path d="M32 66h386M32 234h386M74 33v234M376 33v234" stroke="#8ba7b4" strokeOpacity=".34" strokeDasharray="4 6" />
    <path d="M168 66h208v168H168z" fill="#01b0fc" fillOpacity=".075" stroke="var(--hero-accent)" strokeDasharray="5 5" />
    <path d="M168 84V66h18m172 0h18v18m0 132v18h-18m-172 0h-18v-18" stroke="var(--hero-accent)" strokeWidth="2" />
    <g stroke="#a9c1cb" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M32 143h112m-112 14h112m48-14h36m-36 14h36m-66-24h12v34h-12zm-18 3h8v28h-8zm40 0h8v28h-8z" />
      <path d="M228 130c0-13 24-24 53-24s53 11 53 24v45c0 13-24 24-53 24s-53-11-53-24zm0 0c0 13 24 24 53 24s53-11 53-24m-87 64v21m68-21v21m-71 0h7m60 0h7" />
      <path d="M273 105V91h17v14m44 46h20v-27m-20 39h32v-39m-15 0h18M32 137v26m42-26v26" />
    </g>
    <path d="M168 100v28m0 44v46" stroke="var(--hero-accent)" strokeWidth="2" />
    <circle cx="168" cy="98" r="4" fill="var(--hero-accent)" />
    <circle cx="168" cy="220" r="4" fill="var(--hero-accent)" />
  </svg>;
}
