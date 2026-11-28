# DDI and DCAT

---

## What is DCAT?

- A standard for data catalogues
- Lightweight vocabulary, simple model, no cardinalities
- Implemented through profiles (national, sectorial...)
  - Examples: [DCAT-US](https://resources.data.gov/resources/dcat-us-3-updates/), [DCAT-AP](https://interoperable-europe.ec.europa.eu/collection/semic-support-centre/solution/dcat-application-profile-data-portals-europe/releases)

Note:
- DCAT is a W3C Recommendation with a RDF vocabulary, currently in version 3

--

## The DCAT model

<div class="mermaid" style="width:90%">
flowchart TB
  Catalog["dcat:Catalog"]
  Resource["dcat:Resource"]
  CatalogRecord["dcat:CatalogRecord"]
  Dataset["dcat:Dataset"]
  DataService["dcat:DataService"]
  Distribution["dcat:Distribution"]
  DatasetSeries["dcat:DatasetSeries"]
  Catalog -->|dcat:resource| Resource
  Catalog -->|dcat:record| CatalogRecord
  Catalog -->|dcat:dataset| Dataset
  Catalog -->|dcat:service| DataService
  CatalogRecord -->|foaf:primaryTopic| Resource
  Dataset -.->|subClassOf| Resource
  DataService -.->|subClassOf| Resource
  Catalog -.->|subClassOf| Dataset
  DatasetSeries -.->|subClassOf| Dataset
  Dataset -->|dcat:distribution| Distribution
  DataService -->|dcat:servesDataset| Dataset
  Distribution -->|dcat:accessService| DataService
  Dataset -->|dcat:inSeries| DatasetSeries
  classDef cCatalog fill:#F7E08A,stroke:#333,color:#111
  classDef cResource fill:#F0A0A0,stroke:#333,color:#111
  classDef cRecord fill:#9EC5E8,stroke:#333,color:#111
  classDef cDataset fill:#D9D9D9,stroke:#333,color:#111
  classDef cService fill:#A8D5A2,stroke:#333,color:#111
  classDef cDist fill:#C9B1E0,stroke:#333,color:#111
  classDef cSeries fill:#F0B27A,stroke:#333,color:#111
  class Catalog cCatalog
  class Resource cResource
  class CatalogRecord cRecord
  class Dataset cDataset
  class DataService cService
  class Distribution cDist
  class DatasetSeries cSeries
</div>

[Full model](https://www.w3.org/TR/vocab-dcat-3/images/dcat-all-attributes.svg)

--

## What is a DCAT Application Profile

- Additional classes/properties
- Stricter cardinalities
- Controlled vocabularies

Note:
- [mobilityDCAT-AP](https://mobilitydcat-ap.github.io/mobilityDCAT-AP/releases/3.0.0/) introduces a `MobilityDataStandard` class and a `mobilityTheme` mandatory property
- [HealthDCAT-AP](https://data.health.europa.eu/healthdcat-ap/releases/latest/) defines a mandatory `healthCategory` property of datasets, which is bound to a [controlled vocabulary](https://hdeu-dcat.data.health.europa.eu/resource/authority/healthcategories/) (concept scheme, based on [Article 51]())

--

## Shortcommings

- No variable-level documentation
- Limited metadata types

---

## DCAT is important

- FAIR
- Sometimes it is even mandatory
  - National profiles: DCAT-US, DCAT-AP-DONL, DCAT-AP.de, DCAT-AP-IT, DCAT-AP-ES...
  - European profiles: DCAT-AP, DCAT-AP HVD, HealthDCAT-AP

Note:
- FAIR
  - By definition, catalogues implemnent Findable and Accessible
  - Interoperable and Reusable more difficult, necessitate variable-level documentation with concept references
- Why am I talking about DCAT in a DDI conference?
- [DCAT-AP now an ETSI standard](https://interoperable-europe.ec.europa.eu/interoperable-europe/news/etsi-standard-establishes-dcat-ap-reference-model) ([here](https://www.etsi.org/deliver/etsi_en/304100_304199/304199/01.01.01_60/en_304199v010101p.pdf))
- DCAT-AP HVD extends DCAT-AP (e.g. adds `dcatap:hvdCategory`)
- HealthDCAT-AP explicitly referenced in [Implementing Regulation](https://eur-lex.europa.eu/eli/reg_impl/2026/2098/oj/eng) of Article 77 of the [EHDS Regulation](https://eur-lex.europa.eu/eli/reg/2025/327/oj/eng)

---

## DDI can help

- Facilitate the production of DCAT metadata for DDI-documented data?

---

## The Dedicate initiative

- Description

---

## Example: DDI-L to HealthDCAT-AP

- Description

--

### Dedicator

![Dedicator home](resources/dedicator-home.png)

--

### H-DCAT validation report

![Dedicator validation](resources/dedicator-validation.png)

--

### H-DCAT produced

![Dedicator HealthDCAT result](resources/dedicator-HDCAT-result.png)

--

### Tree view

![Dedicator tree](resources/dedicator-tree.png)

--

### Bubble view

![Dedicator bubble](resources/dedicator-bubble.png)

---

## Call for contributions

- (and funding)

---

## The future

- VVD
- "New DCAT"

---

## Conclusion

With image

![External Image](https://ichef.bbci.co.uk/ace/standard/976/cpsprodpb/26AC/production/_107000990_grumpycat5.jpg.webp)