import { ArrowUpRight } from "lucide-react";
import { skyIAboutTeam as content } from "@/content/skyi-about-team";
import styles from "./SkyIAboutTeam.module.css";

export function SkyIAboutTeam() {
  return <section id="about-team" className={styles.section} aria-labelledby="about-team-title" tabIndex={-1}>
    <svg className={styles.backdrop} viewBox="0 0 1500 1100" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs><pattern id="about-team-paper" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" stroke="currentColor" strokeOpacity=".1"/></pattern></defs>
      <path fill="url(#about-team-paper)" d="M0 0H1500V1100H0Z"/>
      <g stroke="currentColor" strokeOpacity=".15"><circle cx="1270" cy="340" r="360"/><circle cx="1270" cy="340" r="310"/><circle cx="1270" cy="340" r="260"/><path d="M1270-20V700M910 340H1630M1015 85L1525 595M1015 595L1525 85M28 980H480V940H900V1030H1470M1140 875H1470V545"/></g>
    </svg>
    <div className={styles.container}>
      <header className={styles.intro}>
        <p className={styles.eyebrow} data-skyi-reveal="left">{content.eyebrow}</p>
        <h2 id="about-team-title" className={styles.heading}><span data-skyi-reveal="left">{content.heading}</span><em data-skyi-reveal="right" data-scroll-delay="100">{content.emphasis}</em></h2>
        <p className={styles.introduction} data-skyi-reveal="right" data-scroll-delay="160">{content.intro}</p>
      </header>
      <div className={styles.ensemble}>
        <div className={styles.hub} data-skyi-reveal="about-team-hub">
          <svg className={styles.hubLines} viewBox="0 0 360 360" fill="none" aria-hidden="true"><circle cx="180" cy="180" r="173"/><circle cx="180" cy="180" r="150"/><path d="M180 7A173 173 0 0 1 353 180M7 180A173 173 0 0 0 180 353"/><circle cx="353" cy="180" r="4"/><circle cx="7" cy="180" r="4"/></svg>
          <span className={styles.hubKicker}>One team, around</span>
          <p className={styles.hubWord}>your site.</p>
        </div>
        <ul className={styles.contributors} aria-label="The five complementary roles in our team">
          {content.members.map((member, index) => <li key={member.name} data-skyi-reveal={index % 2 ? "about-team-role-right" : "about-team-role-left"} data-scroll-delay={index * 65}>
            <span className={styles.node} aria-hidden="true"/>
            <div className={styles.person}><span className={styles.discipline}>{member.discipline}<span>{member.role}</span></span><h3>{member.name}</h3></div>
          </li>)}
        </ul>
      </div>
      <div className={styles.closing}>
        <a href={content.action.href} className={styles.action} data-skyi-reveal="contact-fade">{content.action.label}<ArrowUpRight aria-hidden="true" size={21}/></a>
      </div>
    </div>
  </section>;
}
