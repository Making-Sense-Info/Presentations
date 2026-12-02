#### Activating DDI to automate scripts and visualize provenance

**EDDI 2026 - Bruxelles**

_Nicolas Laval - Making Sense_

<p style="margin-top:2.75rem;font-size:0.42em;opacity:0.45;letter-spacing:0.02em;">
  <a href="https://making-sense-info.github.io/Presentations/2026/20261202-activating-ddi/" style="color:inherit;text-decoration:underline;text-underline-offset:0.15em;">Interactive slides</a>
</p>

---

## Use case

A CSV. Three columns. **No metadata.**

Goal: 

compute net salary from gross, with a rate that depends on employment status.

--

### The data

| Column | Content |
| --- | --- |
| `id` | person identifier |
| `status` | public servant or private |
| `gross` | gross salary |

--

### The rule

| `status` | Net |
| --- | --- |
| private | `gross × 0.75` |
| public | `gross × 0.85` |

Simple business rule

-> The question is: how can we automate the process using metadata?

---

## Five levels of activation

How much of the workflow is documented, standardized, and executable?

</br>
<div style="display:flex;align-items:flex-end;justify-content:center;gap:0.85rem;height:8rem;margin:0.55rem auto 0.4rem;max-width:28rem;">
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:1.3rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;opacity:0.4;"></div>
    <div style="font-size:0.85em;font-weight:600;">1</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:2.6rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;opacity:0.55;"></div>
    <div style="font-size:0.85em;font-weight:600;">2</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:4.1rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;opacity:0.75;"></div>
    <div style="font-size:0.85em;font-weight:600;">3</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:5.6rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;"></div>
    <div style="font-size:0.85em;font-weight:600;">4</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:7.1rem;border-radius:0.25rem 0.25rem 0 0;border:2.5px dashed #2a76dd;background:transparent;box-sizing:border-box;"></div>
    <div style="font-size:0.85em;font-weight:600;opacity:0.75;">5</div>
  </div>
</div>

--

## Level 1

</br>
<div style="display:flex;align-items:flex-end;justify-content:center;gap:0.85rem;height:8rem;margin:0.55rem auto 0.4rem;max-width:28rem;">
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:1.3rem;border-radius:0.25rem 0.25rem 0 0;background:#e74c3c;"></div>
    <div style="font-size:0.85em;font-weight:600;">1</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:2.6rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;opacity:0.55;"></div>
    <div style="font-size:0.85em;font-weight:600;">2</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:4.1rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;opacity:0.75;"></div>
    <div style="font-size:0.85em;font-weight:600;">3</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:5.6rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;"></div>
    <div style="font-size:0.85em;font-weight:600;">4</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:7.1rem;border-radius:0.25rem 0.25rem 0 0;border:2.5px dashed #2a76dd;background:transparent;box-sizing:border-box;"></div>
    <div style="font-size:0.85em;font-weight:600;opacity:0.75;">5</div>
  </div>
</div>

No metadata

--

## Level 2

</br>
<div style="display:flex;align-items:flex-end;justify-content:center;gap:0.85rem;height:8rem;margin:0.55rem auto 0.4rem;max-width:28rem;">
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:1.3rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;opacity:0.4;"></div>
    <div style="font-size:0.85em;font-weight:600;">1</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:2.6rem;border-radius:0.25rem 0.25rem 0 0;background:#e74c3c;"></div>
    <div style="font-size:0.85em;font-weight:600;">2</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:4.1rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;opacity:0.75;"></div>
    <div style="font-size:0.85em;font-weight:600;">3</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:5.6rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;"></div>
    <div style="font-size:0.85em;font-weight:600;">4</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:7.1rem;border-radius:0.25rem 0.25rem 0 0;border:2.5px dashed #2a76dd;background:transparent;box-sizing:border-box;"></div>
    <div style="font-size:0.85em;font-weight:600;opacity:0.75;">5</div>
  </div>
</div>

Unstructured documentation

--

## Level 3

</br>
<div style="display:flex;align-items:flex-end;justify-content:center;gap:0.85rem;height:8rem;margin:0.55rem auto 0.4rem;max-width:28rem;">
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:1.3rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;opacity:0.4;"></div>
    <div style="font-size:0.85em;font-weight:600;">1</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:2.6rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;opacity:0.55;"></div>
    <div style="font-size:0.85em;font-weight:600;">2</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:4.1rem;border-radius:0.25rem 0.25rem 0 0;background:#e74c3c;"></div>
    <div style="font-size:0.85em;font-weight:600;">3</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:5.6rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;"></div>
    <div style="font-size:0.85em;font-weight:600;">4</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:7.1rem;border-radius:0.25rem 0.25rem 0 0;border:2.5px dashed #2a76dd;background:transparent;box-sizing:border-box;"></div>
    <div style="font-size:0.85em;font-weight:600;opacity:0.75;">5</div>
  </div>
</div>

Structured documentation generated by process

--

## Level 4

</br>
<div style="display:flex;align-items:flex-end;justify-content:center;gap:0.85rem;height:8rem;margin:0.55rem auto 0.4rem;max-width:28rem;">
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:1.3rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;opacity:0.4;"></div>
    <div style="font-size:0.85em;font-weight:600;">1</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:2.6rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;opacity:0.55;"></div>
    <div style="font-size:0.85em;font-weight:600;">2</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:4.1rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;opacity:0.75;"></div>
    <div style="font-size:0.85em;font-weight:600;">3</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:5.6rem;border-radius:0.25rem 0.25rem 0 0;background:#e74c3c;"></div>
    <div style="font-size:0.85em;font-weight:600;">4</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:7.1rem;border-radius:0.25rem 0.25rem 0 0;border:2.5px dashed #2a76dd;background:transparent;box-sizing:border-box;"></div>
    <div style="font-size:0.85em;font-weight:600;opacity:0.75;">5</div>
  </div>
</div>

Data documentation guides process execution

--

## Level 5

</br>
<div style="display:flex;align-items:flex-end;justify-content:center;gap:0.85rem;height:8rem;margin:0.55rem auto 0.4rem;max-width:28rem;">
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:1.3rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;opacity:0.4;"></div>
    <div style="font-size:0.85em;font-weight:600;">1</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:2.6rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;opacity:0.55;"></div>
    <div style="font-size:0.85em;font-weight:600;">2</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:4.1rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;opacity:0.75;"></div>
    <div style="font-size:0.85em;font-weight:600;">3</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:5.6rem;border-radius:0.25rem 0.25rem 0 0;background:#2a76dd;"></div>
    <div style="font-size:0.85em;font-weight:600;">4</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;flex:1;min-width:0;">
    <div style="width:100%;height:7.1rem;border-radius:0.25rem 0.25rem 0 0;border:2.5px dashed #e74c3c;background:rgba(231,76,60,0.2);box-sizing:border-box;"></div>
    <div style="font-size:0.85em;font-weight:600;">5</div>
  </div>
</div>

Unified active metadata: process and data

---

## Level 1

#### No metadata

Bare CSV + any language (Python, R, SAS…).

It works, but:

- logic exists only in the script
- nothing shared
- nothing documented outside the script file

---

## Level 2

#### Unstructured documentation

Write **a posteriori** documentation.

If the **script** or the **doc** changes -> **desync**.  

Documentation and execution drift apart.

Note:
Ideally DDI

---

## Level 3

#### Structured documentation generated by process

Introducing standards for the transformation:

<div style="text-align:center;margin-top:1.5rem;">
  <ul style="display:inline-block;text-align:left;font-size:1.35em;margin:0;">
    <li><a href="https://sdmx-twg.github.io/vtl/v2.2/index.html">VTL</a></li>
    <li><a href="https://docs.ddialliance.org/SDTL/dev/SDTH/">SDTH</a></li>
  </ul>
</div>

--

## VTL

- neutral language (defined by a [formal grammar](https://github.com/sdmx-twg/vtl/blob/develop/v2.2/src/main/antlr4/org/sdmx/vtl/Vtl.g4))
- dataset level
- made for business users
- metadata oriented:
  - [GSIM](https://unece.org/statistics/modernstats/gsim) compliant add link
  - based on types, roles and value domains
- part of the SDMX standard

Note:
GSIM UNECE: generic statistical information model

--

## SDTH

- data lineage standard
- extends `PROV` to track fine-grained statistical data transformations
- can represent:
  - prospective provenance
  - retrospective provenance
- part of the DDI Alliance

--

## SDTH

<img src="resources/sdth_diagram.png" alt="SDTH diagram" style="max-height:25rem;width:auto;max-width:85%;display:block;margin:0.5rem auto 0;">

--

### Trevas: a VTL engine

`vtl-prov` module

- prospective provenance: Preview before run
- retrospective provenance: Produced during execution

-> The transformation is no longer a black box.

-> Documentation and transformation in sync.

--

### VTL script

```vtl
input_data := loadCSV("../data.csv");

input_with_metadata := 
      input_data [calc 
                      identifier id := id,
                      gross := cast(gross, number)
                  ];

result := 
  input_with_metadata [calc 
            net := case when status = "1" then gross * 0.75
                        when status = "2" then gross * 0.85
                        else cast(null, number)
            ];

file <- writeCSV(result, "./output.csv");
```

--

### Workflow

![level3-flow](resources/level3-flow.jpg)

--

### The problem

The metadata is defined in the script

---

## Level 4

#### Data documentation guides process execution

Document the dataset **a priori** in DDI:

- variables
- VTL roles (`Identifier`/`Measure`/`Attribute`)
- types
- code lists

--

### What we can bind today

| Need | In DDI |
| --- | --- |
| VTL role | `VariableRole` (controlled vocabulary) |
| Type | `ValueRepresentation` on `Variable` |
| Code list | `CodeRepresentation` -> `CodeList` |

<p style="font-size:0.42em;opacity:0.55;margin-top:1.5rem;">(Thanks to CASD for contribution/co-funding)</p>

--

### DDI content

```text
DDIInstance
└─ ResourcePackage
   ├─ LogicalProduct
   │  └─ DataRelationship -> LogicalRecord "salary"
   │       VariablesInRecord -> id, status, gross
   ├─ PhysicalInstance -> "salary"
   │  └─ DataFileURI -> ../data.csv
   ├─ CategoryScheme -> private / public
   ├─ CodeList STATUS
   │  └─ 1 -> private - 2 -> public
   └─ VariableScheme
      ├─ id     -> Identifier - Text
      ├─ status -> Measure - Text - VD STATUS
      └─ gross  -> Measure - Decimal
```

--

### Workflow

![level4-flow](resources/level4-flow.jpg)

--

### VTL script

```vtl
input_with_metadata := loadDDI("./DDI.xml", "../data.csv");

result := input_with_metadata
  [calc
    net := case when status = "1" then gross * 0.75
                when status = "2" then gross * 0.85
                else cast(null, number)
  ];

file <- writeCSV(result, "./output.csv");
```

---

## Level 5

Target workflow inspired from SDMX:

![level5-flow](resources/level5-flow.jpg)

--

### Blockers

- need a clear DDI representation for transformation code at dataset level:
  - Issue [#107](https://github.com/ddialliance/ddimodel/issues/107): `GenerationInstruction`
  - Issue [#108](https://github.com/ddialliance/ddimodel/issues/108): Dataset mapping

- need a better `valuedomain` support in VTL

---

## Demo

--

### Level 1

![Level1 demo](./resources/demo/level1.png)

--

### Level 2

![Level2 demo](./resources/demo/level2.png)

--

## VTL Tools

<img src="resources/tools-diagram.png" alt="Vestal consumes DDI file and VTL script; Trevas is the VTL engine library inside Vestal" style="max-height:20rem;width:auto;max-width:85%;display:block;margin:0.4rem auto 0;">

\* Vestal is Trevas in VS Code - on steroids.

--

## Level 3 & 4

<video class="ms-demo-video" controls playsinline preload="metadata" style="max-width:92%;max-height:30.6rem;">
  <source src="https://making-sense.info/videos/20261202-activating-ddi.mp4" type="video/mp4">
</video>
<p class="ms-demo-video-link" style="margin-top:0.75rem;font-size:0.55em;">
  <a href="https://making-sense.info/videos/20261202-activating-ddi.mp4">Watch the demo video</a>
</p>

<p style="text-align:center;font-size:0.45em;opacity:0.55;margin:0.85rem 0 0;">
  (or backup screenshots) <span style="color:var(--r-main-color,#2a76dd);margin-left:0.35em;">↓</span>
</p>

--

## Level 3

![Level3-0 demo](./resources/demo/level3-0.png)

--

## Level 3

![Level3-1 demo](./resources/demo/level3-1.png)

--

## Level 3

![Level3-2 demo](./resources/demo/level3-2.png)

--

## Level 3

![Level3-3 demo](./resources/demo/level3-3.png)

--

## Level 4

![Level4-1 demo](./resources/demo/level4-1.png)

--

## Level 4

![Level4-2 demo](./resources/demo/level4-2.png)

--

## Level 4

![Level4-3 demo](./resources/demo/level4-3.png)

---

## Q & A

Thanks

_Making Sense - EDDI 2026_
