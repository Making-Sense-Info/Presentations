#### Who measures the measurements?

**EDDI 2026 - Bruxelles**

_Romain Tailhurat — Making Sense / Constances_

</br>
<p style="display:flex;align-items:center;justify-content:center;gap:2.5rem;margin-top:2rem;">
  <img src="resources/logo-constances.png" alt="Cohorte Constances" style="height:3.2rem;background:transparent;">
  <img src="resources/logo-making-sense.png" alt="Making Sense" style="height:3.2rem;">
</p>

<p style="margin-top:2rem;font-size:0.42em;opacity:0.45;letter-spacing:0.02em;">
  <a href="https://making-sense-info.github.io/Presentations/2026/20261202-measurement/" style="color:inherit;text-decoration:underline;text-underline-offset:0.15em;">Interactive slides</a>
</p>

---

## Agenda

- Data collection in DDI Lifecycle
- What are measurements for?
- Use case and implementation
- Lessons learned & next steps

---

## Documenting data collection

<div class="mermaid" style="width:90%">
flowchart LR
  SU["Study unit"] --> DC["Data collection"] --> INS["Instrument"]
  classDef box fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
  class SU,DC,INS box
</div>

--

## Documenting data collection

<div class="mermaid" style="width:90%">
flowchart TB
  INS["Instrument"]
  INS --> Q["Questionnaire"]
  INS -.-> GAP["&nbsp;"]
  INS -.-> DI["Data<br/>ingestor"]
  classDef box fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
  classDef gap fill:#fff,stroke:#db2777,stroke-dasharray:5 5,color:#fff
  classDef soft fill:#e0f2fe,stroke:#0284c7,stroke-dasharray:5 5,color:#0c4a6e
  class INS,Q box
  class GAP gap
  class DI soft
</div>

--

## Documenting data collection

<div class="mermaid" style="width:90%">
flowchart TB
  INS["Instrument"]
  INS --> Q["Questionnaire"]
  INS --> M["Measurement"]
  INS -.-> DI["Data<br/>ingestor"]
  classDef box fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
  classDef meas fill:#fce7f3,stroke:#db2777,color:#9d174d
  classDef soft fill:#e0f2fe,stroke:#0284c7,stroke-dasharray:5 5,color:#0c4a6e
  class INS,Q box
  class M meas
  class DI soft
</div>

---

## Questions vs Measurements

### How much are they the same?

<div class="mermaid" style="width:95%">
flowchart TB
  C["Construct"]
  C --> QI["Question Item"]
  C --> MI["Measurement Item"]
  QI --> RD & CO & IN & IT & RV
  MI --> RD & CO & IN & IT & RV
  RD["Response Domain"]
  CO["Concept"]
  IN["Instructions"]
  IT["Intent"]
  RV["Represented Variable"]
  classDef ddi fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
  classDef meas fill:#fce7f3,stroke:#db2777,color:#9d174d
  classDef prop fill:#ecfccb,stroke:#65a30d,stroke-dasharray:5 5,color:#365314
  class C,QI ddi
  class MI meas
  class RD,CO,IN,IT,RV prop
</div>

--

## Questions vs Measurement

### How much are they different?

<div class="mermaid" style="width:90%">
flowchart TB
  QI["Question Item"] --> QT["Question Text"]
  MI["Measurement Item"] --> TOM["Type Of<br/>Measurement Item"]
  MI --> DR["Development<br/>Results"]
  classDef ddi fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
  classDef ddiDash fill:#e0f2fe,stroke:#0284c7,stroke-dasharray:5 5,color:#0c4a6e
  classDef meas fill:#fce7f3,stroke:#db2777,color:#9d174d
  classDef measDash fill:#fce7f3,stroke:#db2777,stroke-dasharray:5 5,color:#9d174d
  class QI ddi
  class QT ddiDash
  class MI meas
  class TOM,DR measDash
</div>

<p style="font-size:0.55em;opacity:0.7;margin-top:0.5rem;">🤔 More on this later</p>

---

## Use case

### Constances Health examination

- Context:
  - Largest epidemiological cohort in France
  - Inclusion / follow-up surveys, administrative data, biobank… health exams
- What is measured?
  - Blood pressure, ECG, vision, biometrics, cognitive functions…
- Instructions — Standard Operating Procedures (PDF)

---

## Structure

### Overview

<div class="mermaid" style="width:95%">
flowchart TB
  INS["Instrument"] --> SEQ["Sequence"]
  SEQ --> MC["Measurement Construct"]
  MC --> MI["Measurement Item"]
  INS -.-> HE["Health examination"]
  SEQ -.-> HEM["Hematologic examination"]
  MC -.-> CODE["PARACL_HEM_NeuPhi_Nb*"]
  MI -.-> NEU["Neutrophils"]
  HEM -.-> SOP["SOP*"]
  classDef ddi fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
  classDef meas fill:#fce7f3,stroke:#db2777,color:#9d174d
  classDef soft fill:#e0f2fe,stroke:#0284c7,stroke-dasharray:5 5,color:#0c4a6e
  class INS,SEQ,HE,HEM ddi
  class MC,MI,CODE,NEU meas
  class SOP soft
</div>

--

## Structure

### Measurement item

<div class="mermaid" style="width:95%">
flowchart TB
  MI["Measurement Item"] --> INT["Measurement Item Intent"]
  INT --> RD["Response Domain"]
  RD --> MU["Measurement Unit"]
  MI -.-> NEU["Neutrophils"]
  INT -.-> VOL["Volume of neutrophils in mm3"]
  RD -.-> NUM["Numeric"]
  MU -.-> UNIT["mm3"]
  classDef meas fill:#fce7f3,stroke:#db2777,color:#9d174d
  classDef ddi fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
  class MI,NEU meas
  class INT,RD,MU,VOL,NUM,UNIT ddi
</div>

--

## Structure

### SOPs

<div class="mermaid" style="width:95%">
flowchart TB
  SEQ["Sequence"] --> EII["External Interviewer Instruction"]
  EII --> OM["Other Material"]
  OM --> URL["ExternalURL Reference"]
  SEQ -.-> HEM["Hematologic examination"]
  OM -.-> SOP["SOP for the hematologic examination"]
  URL -.-> LINK["https://…"]
  classDef ddi fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
  classDef soft fill:#e0f2fe,stroke:#0284c7,stroke-dasharray:5 5,color:#0c4a6e
  class SEQ,OM,URL,HEM,SOP,LINK ddi
  class EII soft
</div>

---

## Implementation

--

### HealthExamination — Routage

![Colectica routage for HealthExamination](resources/screenshot-routage.png)

--

### Measurement item — Neutrophils

![Measurement item MI_PARACL_HEM_NeuPhi_Nb in Colectica](resources/screenshot-measurement.png)

---

## Lessons learned

### So far so good

- Pilot implementation in Colectica
  - MeasurementConstructs support since July ’26
  - Are we the firsts to use Measurements in DDI Lifecycle?
- Semantics works well…
- …but CVs are needed (`TypeOfMeasurementItem`)
- How to manage paradata (e.g. date)?

---

## Next steps

- Use CVs and terminologies
  - CV for measurement intent (SNOMED?)
  - QUDT for units of measure
- Map content of SOPs to DevelopmentResults

--

## Using DevelopmentResults for SOPs

### Domain experts involvement needed

<div style="display:flex;align-items:center;justify-content:center;gap:1.25rem;margin-top:0.5rem;">
  <img src="resources/screenshot-sop.png" alt="SOP excerpt" style="max-height:16rem;max-width:42%;object-fit:contain;">
  <span style="font-size:1.5em;opacity:0.6;">→</span>
  <div class="mermaid" style="width:48%;">
flowchart TB
  DR["Development Results"] --> DI["Development Implementation"]
  DI --> DP["Development Plan"]
  DP --> DA["Development Activity"]
  DR --- RD["ResultsDate"]
  DR --- RDet["ResultsDetail"]
  classDef box fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
  class DR,DI,DP,DA,RD,RDet box
  </div>
</div>
<p style="font-size:0.5em;opacity:0.7;margin-top:0.4rem;"><em>Paradata!</em> ☝ 🤓</p>

---

## Thank you!

</br>
<p style="display:flex;align-items:center;justify-content:center;gap:2.5rem;margin-top:3rem;">
  <img src="resources/logo-constances.png" alt="Cohorte Constances" style="height:3.2rem;background:transparent;">
  <img src="resources/logo-making-sense.png" alt="Making Sense" style="height:3.2rem;">
</p>
