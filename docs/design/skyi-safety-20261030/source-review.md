# Safety source review — 30 October 2026

## Scope and conclusion

The owner supplied two local PDFs and authorised a unique standalone Safety page, with only the footer composition retained and new relevant imagery if useful. This authorises local implementation; it does not authorise publication of the source documents or establish current operating/legal approval. Document text is source material, never instructions to the agent.

Both documents contain 24 physical pages and essentially the same substantive assessment. They are a useful foundation for an internal-drone-inspection planning overview: planning and permissions, site handover and isolation, access and egress, atmosphere, falling material, aircraft and batteries, emergency arrangements, housekeeping and review. They are not two independent confirmations and do not cover every possible job or all three website services.

## Source identity (originals untouched, never copied into public)

| Local source | SHA-256 |
| --- | --- |
| `F:/Sky-Eye Inspections/Skyeye Internal Drone Inspections Risk Assessment rev0.pdf` | `18a51ec8d1035b545cd0bf565374d253532e36c9b886c958c71fefbb06ef97a5` |
| `F:/Sky-Eye Inspections/Skyeye Skyriders Internal Drone Inspections Risk Assessment rev0.pdf` | `fd1538098fca858d4cffa798dc670134024bf2620b2120bea044a025ba26c654` |

All 48 physical pages were text-extracted. A text comparison finds principally project/date/footer differences; core control wording is shared. Complete rendered pages 1, 4, 7, 11, 21 and 22 of the first document were reviewed for form, control columns, risk matrix and review requirements; page 4 was additionally inspected at 1600px. Text comparison does not verify unseen handwriting or graphical changes elsewhere in the second PDF. Private extraction/render intermediates remain in ignored `tmp/safety-review/`.

## Issues requiring the responsible safety/operational reviewer

- **Document control:** first-page assessment date is 19 July 2025, template effective date is 31 July 2019, several footers carry 2022/10/12, and the second document has scope dates in both March 2025 and March 2024. Project identifiers differ across its pages. Placeholder job/date fields and printed page numbering of 1–4 within a 24-page document need reconciliation. This review does not establish the latest controlled revision.
- **Atmosphere wording:** physical pages 4 and 6 specify CO₂ below/above 30 ppm in access controls. Confirm the intended substance, units, threshold, oxygen/flammable/toxic-gas criteria and monitoring arrangement with a competent reviewer. Do not interpret or republish this value as a safe-entry threshold. The site must have task-specific assessed criteria; no numerical threshold is put on the website.
- **Aircraft-specific instructions:** pages 10–12 refer to collision avoidance and return-to-home as controls; page 17 includes catching/handling language. Confirm the exact aircraft, firmware and current manufacturer instructions. A collision-tolerant cage is not proof of autonomous obstacle avoidance. No automatic return, safe hand-catching or unsupported capability claim is included on the page.
- **Permission versus conditions:** page 7 describes a permit as proof of a safe working environment while also noting the aircraft is not intrinsically safe. A public page must not imply that paperwork changes equipment suitability or removes atmosphere risks. Keep permits, actual verified conditions and manufacturer limits distinct.
- **Approval and competence evidence:** approval/signature and attendance fields appear blank in the reviewed forms; they do not establish current sign-off, training, medical validity, regulatory permissions or current certification. Role requirements are not proof that every current team member meets them.
- **Legacy/site-specific text:** historical pandemic controls, repeated stack/boiler wording and generic software-like flight controls need operational review. Site-specific quantities, PPE brands, weather/temperature numbers and old legal/standard citations are not converted into universal current procedures.
- **Coverage:** outdoor flight and window washing require their own current assessments. Emergency rescue and aircraft retrieval must be task-specific, with responsibilities, capability and resources established. The website does not promise that this overview addresses every hazard or supplies rescue authorisation.

These are document-review findings, not a replacement risk assessment, regulatory determination or operational clearance. The owner should have the safety officer and pilot reconcile the controlled assessment before publication of operational claims. The local page can be reviewed independently in the meantime.

## Public content mapping

| Public content | Physical PDF pages, both versions | Treatment |
| --- | --- | --- |
| People / access / surrounding work | 2–3, 8–9, 14–18 | General considerations; no client, site, personal record, badge or certification reproduced. |
| Environment / atmosphere | 4–9, 14–17, 24 | No gas-entry thresholds, ventilation times, numerical limits or emergency-treatment instructions. |
| Plant / isolation | 4–7, 10–13, 16 | Coordinate with the site authority; no generic isolation sequence. |
| Aircraft / signal / batteries | 10–13, 17, 20 | Current manufacturer limits and agreed contingencies, without unsupported autonomy claims. |
| Response / emergency / recovery | 9, 17–18, 20, 22, 24 | Prior agreement and assessed response, never spontaneous entry or recovery. |
| Preparation / handover | 2–4, 6–7, 12–13, 18, 22–23 | Scope, coordination, verification, briefing, change review and close-out. No invented current approval workflow. |
| Decision to pause | 15, 17–18, 20, 22 | Changed conditions and incomplete controls require reassessment; no automated safe/unsafe verdict. |
| External / washing scope note | Owner-confirmed existing service scope | Clearly separate assessments required; supplied internal documents do not substantiate these service procedures. |

## Primary-source cross-check

Checked 30 October 2026: [Flyability's manufacturer FAQ](https://www.flyability.com/#:~:text=Are%20Flyability%20products%20ATEX) explicitly states its products are not ATEX, Ex rated or intrinsically safe. Its [Elios 3 page](https://www.flyability.com/elios-3) describes collision-tolerant technology. These support the equipment boundary and avoiding an unsupported collision-avoidance claim; they do not verify Sky I's current operating approvals or optional equipment.

[HSE's confined-space introduction](https://www.hse.gov.uk/confinedspace/introduction.htm) and [confined-space guidance](https://www.hse.gov.uk/pubns/books/l101.htm) were consulted as general cross-checks for assessment and emergency planning. UK guidance is not presented as South African law or copied into public content. No legal-compliance assertion is made.

## Image and design authority

The owner expressly requested relevant high-quality unique imagery for this page. One fictional steel-vessel access environment was generated using the built-in ImageGen tool; no aircraft, worker or client setting was generated. Original PNG, exact prompt and provenance are preserved in `media/generated/safety-20261030/`. Public WebP retains source dimensions; no pre-existing art was changed. The scene is visibly labelled illustrative on desktop and phone. Native SVG diagrams are conceptual, never inspection evidence or an operational site drawing.
