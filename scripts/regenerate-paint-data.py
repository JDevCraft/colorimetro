#!/usr/bin/env python3
"""
regenerate-paint-data.py
========================
Re-generates src/lib/paintData.ts from dataset_fase2_ml_ready.csv.

Usage:
    python scripts/regenerate-paint-data.py --input dataset_fase2_ml_ready.csv

The CSV must contain columns:
  color_code, base_type, tint_1..4, tint_1..4_amount, r, g, b
"""

import argparse, json, sys
from pathlib import Path

BASE_CODE = {
    "Accent Base": "A",
    "Pastel Base": "P",
    "Medium Tint Base": "M",
}

TINT_COLS = ["tint_1", "tint_2", "tint_3", "tint_4"]
AMT_COLS  = ["tint_1_amount", "tint_2_amount", "tint_3_amount", "tint_4_amount"]

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True, help="Path to dataset_fase2_ml_ready.csv")
    parser.add_argument("--output", default="src/lib/paintData.ts")
    args = parser.parse_args()

    try:
        import pandas as pd
    except ImportError:
        sys.exit("pandas is required: pip install pandas")

    df = pd.read_csv(args.input)
    records = []

    for _, row in df.iterrows():
        tints = []
        for tc, ac in zip(TINT_COLS, AMT_COLS):
            code = str(row[tc]) if pd.notna(row[tc]) else ""
            amt  = float(row[ac]) if pd.notna(row[ac]) else 0.0
            if code and code != "NONE" and amt > 0:
                tints.append({"code": code, "oz": round(amt, 4)})

        records.append({
            "r": int(row["r"]),
            "g": int(row["g"]),
            "b": int(row["b"]),
            "baseCode": BASE_CODE.get(str(row["base_type"]), "P"),
            "tints": tints,
        })

    ts = (
        'import type { PaintRecord } from "@/types/paint";\n\n'
        f"// Auto-generated from {args.input} ({len(records)} records)\n"
        f"export const PAINT_DATA: PaintRecord[] = {json.dumps(records, separators=(',', ':'))};\n"
    )

    Path(args.output).write_text(ts)
    print(f"✓ Written {len(records)} records → {args.output}")

if __name__ == "__main__":
    main()
