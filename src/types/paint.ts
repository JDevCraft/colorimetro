// ─── Color Types ─────────────────────────────────────────────────────────────

export interface RGB {
  r: number;
  g: number;
  b: number;
}

// ─── Tint / Formula Types ────────────────────────────────────────────────────

export type TintCode =
  | "AXX" | "B" | "BS" | "BVE" | "C" | "DXE"
  | "E" | "F" | "KX" | "L" | "ORE" | "REE" | "RS" | "ZS";

export type BaseCode = "A" | "P" | "M";

export interface TintAmount {
  code: TintCode;
  oz: number;
}

export interface AdjustedTint extends TintAmount {
  origOz: number;
  adjOz: number;
}

export interface PaintRecord {
  r: number;
  g: number;
  b: number;
  baseCode: BaseCode;
  tints: TintAmount[];
}

export interface FormulaResult {
  record: PaintRecord;
  distance: number;
  adjustedTints: AdjustedTint[];
  rank: number;
}

// ─── Metrics Types ───────────────────────────────────────────────────────────

export interface ModelMetrics {
  mae: number;
  rmse: number;
  baseAccuracy: number;
  r2R: number;
  r2G: number;
  r2B: number;
  deltaE: {
    lt10: number;
    lt20: number;
    lt30: number;
    lt50: number;
  };
  byBase: {
    accent: { mean: number; lt10: number; lt20: number; n: number };
    pastel: { mean: number; lt10: number; lt20: number; n: number };
    medium: { mean: number; lt10: number; lt20: number; n: number };
  };
  byTintCount: {
    two: { mean: number; n: number };
    three: { mean: number; n: number };
    four: { mean: number; n: number };
  };
}
