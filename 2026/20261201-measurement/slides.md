#### Who measures the measurements?

**EDDI 2026 - Bruxelles**

_Romain Tailhurat — Making Sense / Constances_

</br>
<p style="display:flex;align-items:center;justify-content:center;gap:2.5rem;margin-top:2rem;">
  <img src="resources/logo-constances.png" alt="Cohorte Constances" style="height:3.2rem;background:transparent;">
  <img src="resources/logo-making-sense.png" alt="Making Sense" style="height:3.2rem;">
</p>

---

## Agenda

- Data collection in DDI Lifecycle
- What are measurements for?
- Use case and implementation
- Lessons learned & next steps

---

## Documenting data collection

![Study unit → Data collection → Instrument](resources/diagram-data-collection-chain.png)

--

## Documenting data collection

![Instrument with Questionnaire and Data extraction](resources/diagram-data-collection-gap.png)

--

## Documenting data collection

![Instrument with Questionnaire, Measurement, Data extraction](resources/diagram-data-collection-measurement.png)

---

## Questions vs Measurement

### How much are they the same?

![QuestionItem and MeasurementItem both have Response Domain](resources/diagram-questions-vs-measurement-same.png)

--

## Questions vs Measurement

### How much are they different?

![QuestionItem vs MeasurementItem structure](resources/diagram-questions-vs-measurement-diff.png)

---

## Use case

### Health examination

- Context
- What is measured?
- Instructions — Standard Operating Procedures as PDF

---

## Structure

### Overview

![Instrument / Sequence / Measurement Construct / Measurement Item](resources/diagram-structure-overview.png)

--

## Structure

### Measurement item

![Measurement Item → Neutrophils and related properties](resources/diagram-structure-measurement-item.png)

--

## Structure

### SOPs

![Sequence, Other Material, ExternalURL Reference mapped to SOP](resources/diagram-structure-sops.png)

---

## Screenshots !!!

---

## Lessons learned

### So far so good

- The first to implement it in Colectica?
  - No support for MeasurementConstructs until July ’26
- Semantics are nice…
- …but CVs needed?

---

## Next steps

- Use CVs and terminology
  - CV for intent
  - QUDT for units
- Articulate SOP with DevelopmentResults

--

## SOPs to DevelopmentResults

### Domain experts involvement needed!

---

## Thank you!

</br>
<p style="display:flex;align-items:center;justify-content:center;gap:2.5rem;margin-top:3rem;">
  <img src="resources/logo-constances.png" alt="Cohorte Constances" style="height:3.2rem;background:transparent;">
  <img src="resources/logo-making-sense.png" alt="Making Sense" style="height:3.2rem;">
</p>
