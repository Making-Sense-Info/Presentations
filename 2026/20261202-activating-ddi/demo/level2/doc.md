# Net salary calculation

Simple documentation of the Python script in `../level1/script.py`.

## Input

CSV file `../data.csv` (semicolon-separated `;`):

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

CSV file `../level1/output.csv` (same `;` separator) with the same columns plus `net`.

## How to run

```sh
python3 ../level1/script.py
```

## Note

This documentation was written after the script. If the script or this file changes without the other, they can drift apart.
