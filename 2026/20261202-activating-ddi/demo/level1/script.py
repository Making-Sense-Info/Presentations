"""Level 1 — bare CSV, no metadata.

status: 1 = private, 2 = public
net = gross * 0.75 (private) | gross * 0.85 (public)
"""

import csv
from pathlib import Path

INPUT = Path(__file__).resolve().parent.parent / "data.csv"
OUTPUT = Path(__file__).resolve().parent / "output.csv"

RATE = {1: 0.75, 2: 0.85}
SEP = ";"

with INPUT.open(newline="", encoding="utf-8") as fin, OUTPUT.open(
    "w", newline="", encoding="utf-8"
) as fout:
    reader = csv.DictReader(fin, delimiter=SEP)
    writer = csv.DictWriter(
        fout, fieldnames=["id", "status", "gross", "net"], delimiter=SEP
    )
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
