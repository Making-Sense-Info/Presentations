# Trevas

**VTL Task Force - Malakoff**

_28/05/2026_

---

## What's new?

- Spark 4
- Local TCK

---

## Spark 4

### Why?

- Faster query execution
- Reduced infrastructure costs
- Improved stability and security
- Modernized dependencies and modular APIs

--

## Spark 4...

#### ...contributors

### Who?

- Bundesbank
- Making Sense
- Hadrien K.

--

## Spark 4...

#### ...while maintaining Spark 3

### How?

- modularization
- ANTLR shading (conflicting version in Spark 3/4)

--

## Spark 4...

#### ...under review

### When?

- merged in develop
- released soon

---

## Trevas - TCK

#### Local workflow

<img src="resources/nico-vtl-task-force-tck.001.png" width="90%">

--

## Trevas - TCK

#### Zip content

![](resources/directory.png)

--

## Trevas - TCK

#### Input/Output example

![](resources/dataset.png)

--

## Trevas - TCK

_Writing code and tests inevitably leads to mistakes; having a shared, robust TCK helps uncover issues that would otherwise go unnoticed._

Thanks to TCK we solved "quickly" around 20 tests.

--

## Trevas - TCK

#### Current situation

- **Fixture / TCK zip (17)** → Time issues
- **Missing operator (~25)** → Sets, pivot, validation, Spark analytics
- **Structural mismatch (~14)** → Aggregation, Join, types
- **Data row mismatch (2)** → Join ex_6, ex_7
- **Execution bugs (~13)** → NPE, DS rules, time engine

--

## Trevas - TCK

#### Current situation

- 40 tests (time + boundary cases) will be fairly simple to correct
- the rest requires more development (missing operators)

--

## Shared TCK?

#### VTL repo workflow proposal

```mermaid
sequenceDiagram
  participant VTL as Repo VTL + GHA
  participant HTTP as Pages /tck/v2.1.zip
  participant Trevas as Trevas GHA
  participant Other as Other engine GHA

  VTL->>VTL: validate fixtures
  VTL->>VTL: generate_tck_files.py
  VTL->>HTTP: publish zip (+ manifest)
  Note over HTTP: Stable URL, versioned v2.1 / v2.2

  Trevas->>HTTP: GET v2.1.zip (sha256 check)
  Trevas->>Trevas: mvn test -pl coverage (Spark 3/4)
  Trevas->>Trevas: JUnit XML + report.md + GH summary

  Other->>HTTP: GET v2.1.zip (same artefact)
  Other->>Other: proprietary harness
  Other->>Other: comparable JSON/JUnit report
```

[Dedicated GH issue](https://github.com/sdmx-twg/vtl/issues/661)

---

# Sponsorship

Thanks to those who have already contributed to Trevas:

- **Insee**, for initializing
- **CASD**, for financing developments
- **ECB**, **Bundesbank**, **Banco de España**, for contributions to the code

**We are looking for new partnerships in order to support and fund further developments of the software**

---

## Next steps

- Continue to inspect TCK results to fix/improve Trevas
- Explore the possibility of creating a vtl-ddi module (feasibility study sponsored by CASD)
- Develop support for unsupported operators if we have use cases
