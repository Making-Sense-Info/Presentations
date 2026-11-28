# Guidelines for handling variables in repeated contexts

Romain Tailhurat — Making Sense

<img src="resources/ill_making_sense-short.jpg" alt="Making Sense" style="max-height:6rem;width:auto;display:block;margin:1rem auto 0;">

<img src="resources/CC_BY_icon.svg" alt="CC BY" style="max-height:2.5rem;width:auto;display:block;margin:0.75rem auto 0;">

---

## A collective work — Why?

Managing repeated measures over time in order to:

- improve discovery and comparison
- enable better metadata management
- support harmonisation of data

--

## A collective work — Who?

Domain experts:

- CDSP
- CLOSER
- Constances
- France Cohortes
- Insee

Making Sense as a coordinator

--

## A collective work — How?

- Opportunistic meetings (in-person and remote)
- Open documentation ([Varese](Varese))

---

## What has been done so far?

- EDDI23 talk
- Identify more use cases
- Describe tools and patterns
- Draft a guideline document

---

## Use cases

- Original and new use cases from Constances, Insee and CLOSER
- and new ones from new partners, CDSP, France Cohortes

---

## CLOSER — Within studies

- Variables are referenced by the same conceptual variable within a single longitudinal study
- Definition of a conceptual variable within a study is strongly related to the question item within a questionnaire

--

![CLOSER within studies](resources/schema-closer-within-studies.png)

--

## CLOSER — Across studies

- Cross study conceptual variable groups are created which reference study level conceptual variables
- This enables a researcher to find similar variables across longitudinal population study (LPS) for potential harmonisation

--

![CLOSER across studies](resources/schema-closer-across-studies.png)

--

![CLOSER topics, concepts, variables](resources/schema-closer-topics-concepts-variables.png)

---

## Constances (wip) — Response domains

Documenting changes in response domains

--

![Constances variable cascade](resources/schema-constances-variable-cascade.png)

--

![Constances BasedOn](resources/schema-constances-basedon.png)

--

(Gesis) `IsBasedOn.DifferentResponseSchema`

--

## Constances (wip) — Concepts

Documenting change in concepts

--

![Constances concepts](resources/schema-constances-concepts.png)

--

### Constances (wip)

Use of SKOS to provide qualified relations between concepts?

--

## Constances (wip) — Universe

Documenting change in universe ❌

--

![Constances universes](resources/schema-constances-universes.png)

---

## France Cohortes (wip)

Changes in categories

--

![France Cohortes cascade](resources/schema-france-cohortes-cascade.png)

--

![France Cohortes category concepts](resources/schema-france-cohortes-catconcept.png)

--

![Concept granularity](resources/schema-concept-granularity.png)

---

## Patterns

- Grouping at the concept / variable level
- Grouping at the study level
- Direct qualified relations between variables
- Indirect relations using the variable cascade (harmonisation at the concept level)
- Linking universes using subuniverses or BasedOn attribute (proposed extension to Gesis vocab)

---

## Pending issues

- Relations between universes?
- Extension of the BasedOn links between variables
- Provide clues on which patterns to use?
  - cf. the Whys? Discovery/comparison, management, harmonisation

---

## Next steps

- Finish and publish the guidelines document
  - Publish on ddialliance.org?
- Work on issues
- Recruit!

---

## Sweet spot

![Sweet spot](resources/schema-sweet-spot.png)

---

## Thank you!
