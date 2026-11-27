#### Activating DDI to automate scripts and visualize provenance

**EDDI 2026 - Bruxelles**

_Nicolas Laval - Making Sense_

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

Simple business rule - the question is how far we can **activate documentation** around it.

---

## Five steps of activation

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

## Five steps of activation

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

Without metadata

--

## Five steps of activation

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

Without metadata but with hand-made ad hoc documentation

--

## Five steps of activation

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

Generate automatically documentation from execution

--

## Five steps of activation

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

Reverse the pattern:
</br>
Document first, transform from metadata

--

## Five steps of activation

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

Also include the business script in the metadata

---

## Step 1 - No metadata

Bare CSV + any language (Python, R, SAS…).

Compute net. It works, but:

- logic lives only in the script
- nothing shared
- nothing inspectable outside that file

---

## Step 2 - Manual documentation

Write **a posteriori** documentation (or, a little better, document in DDI).

If the **script** or the **doc** changes -> **desync**.  
Documentation and execution drift apart.

---

## Step 3 - VTL + SDTH

Introduce standards for the transformation:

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
  - GSIM compliant
  - based on types, roles and value domains
- under the SDMX umbrella

--
## SDTH

- data lineage standard
- extends `PROV` to track fine-grained statistical data transformations
- distinction between:
  - prospective provenance
  - retrospective provenance
- under the DDI Alliance umbrella

--

## SDTH

<img src="./resources/sdth_diagram.png" alt="SDTH diagram" style="max-height:25rem;width:auto;max-width:85%;display:block;margin:0.5rem auto 0;">

--

### Trevas: a VTL engine

`vtl-prov` module

- prospective provenance: Preview before run
- retrospective provenance: Produced during execution

-> The transformation is no longer a black box.

-> Documentation and transformation are sync.

--

### VTL script

```vtl
input_data := loadCSV("../data.csv");

input_with_metadata := input_data[calc 
                                        identifier id := id,
                                        gross := cast(gross, number)
                                ];

result := input_with_metadata   [calc 
                                    net := case when status = "1" then gross * 0.75
                                                when status = "2" then gross * 0.85
                                                else cast(null, number)
                                ];

w <- writeCSV(result, "./output.csv");
```

--

### Workflow

![step3-flow](resources/step3-flow.jpg)

__

### The problem

The metadata is defined in the script

---

## Step 4 - Introduce DDI

Document the dataset **a priori** in DDI:

- variables
- VTL roles (`Identifier`/`Measure`/`Attribute`)
- types
- code lists

--

### What we can bind today

| Need | In DDI |
| --- | --- |
| VTL role | `VariableRole` + controlled vocabulary |
| Type | `ValueRepresentation` on `Variable` |
| Code list | `CodeRepresentation` -> `CodeList` |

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

![step4-flow](resources/step4-flow.jpg)

--

### VTL script

```vtl
input_with_metadata := loadDDI("./DDI.xml", "../data.csv");
// loadDDI("./DDI.xml") → structure only, 0 rows (no DataFileURI auto-load)

result := input_with_metadata [calc
    net := case when status = "1" then gross * 0.75
                when status = "2" then gross * 0.85
                else cast(null, number)
];

w <- writeCSV(result, "./output.csv");
```

---

## Step 5

Target workflow inspired from SDMX:

![step5-flow](resources/step5-flow.jpg)

--

Target VTL script:

```vtl
t := runDDI ( 
              "DDI-PI-path",
              "key/value-path-for-input-data",
              "key/value-path-for-output-data"
            );
```

--

### Why it’s not happening just yet?

- DDI: needs a clear DDI home for transformation code at dataset level:
  - Issue [#107](https://github.com/ddialliance/ddimodel/issues/107): `GenerationInsctruction`
  - Issue [#108](https://github.com/ddialliance/ddimodel/issues/108): Dataset mapping

- VTL: need a better `valuedomain` support

---

## Demo

--

## Tools

TODO diagram

--

## Video

(or backup sceeenshots)

<p style="text-align:center;font-size:4.5em;line-height:1;margin:1.2rem 0 0;color:var(--r-main-color,#2a76dd);">↓</p>

--

### Step 1

```python
"""Step 1 — bare CSV, no metadata.

status: 1 = private, 2 = public
net = gross * 0.75 (private) | gross * 0.85 (public)
"""

import csv
from pathlib import Path

INPUT = Path(__file__).resolve().parent.parent / "data.csv"
OUTPUT = Path(__file__).resolve().parent / "output.csv"

RATE = {1: 0.75, 2: 0.85}

with INPUT.open(newline="", encoding="utf-8") as fin, OUTPUT.open(
    "w", newline="", encoding="utf-8"
) as fout:
    reader = csv.DictReader(fin)
    writer = csv.DictWriter(fout, fieldnames=["id", "status", "gross", "net"])
    writer.writeheader()

    for row in reader:
        status = int(row["status"])
        gross = float(row["gross"])
        writer.writerow(
            {
                "id": row["id"],
                "status": status,
                "gross": gross,
                "net": round(gross * RATE[status], 2),
            }
        )

print(f"Wrote {OUTPUT}")
```

--

### Step 2

```markdown
# Net salary calculation

Simple documentation of the Python script in `../step1/script.py`.

## Input

CSV file `../data.csv`:

| Column   | Meaning                          |
| -------- | -------------------------------- |
| `id`     | Person identifier                |
| `status` | `1` = private, `2` = public      |
| `gross`  | Gross salary                     |

## Rule

| Status  | Code | Net salary        |
| ------- | ---- | ----------------- |
| Private | `1`  | `gross × 0.75`    |
| Public  | `2`  | `gross × 0.85`    |

## Output

CSV file `../step1/output.csv` with the same columns plus `net`.

## How to run

\```sh
python3 ../step1/script.py
\```

## Note

This documentation was written after the script. If the script or this file changes without the other, they can drift apart.
```

---

## Q & A

Thanks

_Making Sense - EDDI 2026_
