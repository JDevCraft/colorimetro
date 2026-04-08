import type { TintCode, BaseCode, ModelMetrics } from "@/types/paint";

export const BASE_MAP: Record<BaseCode, string> = {
  A: "Accent Base",
  P: "Pastel Base",
  M: "Medium Tint Base",
};

export const TINT_NAMES: Record<TintCode, string> = {
  AXX: "Organic Yellow",
  B: "Lamp Black",
  BS: "Magenta",
  BVE: "Hi-Strength Yellow",
  C: "Yellow Oxide",
  DXE: "Hi-Strength Green",
  E: "Phthalo Blue",
  F: "Red Oxide",
  KX: "Titanium Dioxide",
  L: "Raw Umber",
  ORE: "Hi-Strength Orange",
  REE: "Hi-Strength Red",
  RS: "Blue HS",
  ZS: "Violet",
};

export const TINT_COLORS: Record<TintCode, string> = {
  AXX: "#f5c842",
  B: "#1a1a1a",
  BS: "#e040a0",
  BVE: "#f0e020",
  C: "#c8a030",
  DXE: "#2a8a40",
  E: "#1a60d0",
  F: "#a03020",
  KX: "#f0f0f0",
  L: "#7a5030",
  ORE: "#e07020",
  REE: "#d02020",
  RS: "#1050c0",
  ZS: "#6a20a0",
};

export const SAMPLE_SWATCHES: Array<[number, number, number]> = [
  [83, 117, 108],
  [165, 229, 220],
  [0, 124, 104],
  [203, 208, 33],
  [169, 202, 40],
  [227, 74, 60],
  [236, 109, 91],
  [101, 79, 142],
  [185, 67, 108],
  [254, 152, 44],
  [197, 80, 74],
  [89, 76, 131],
  [68, 65, 64],
  [129, 112, 98],
  [175, 179, 184],
  [254, 194, 37],
];

export const MODEL_METRICS: ModelMetrics = {
  mae: 13.82,
  rmse: 28.64,
  baseAccuracy: 88.4,
  r2R: 0.768,
  r2G: 0.881,
  r2B: 0.95,
  deltaE: {
    lt10: 20.9,
    lt20: 45.7,
    lt30: 65.1,
    lt50: 86,
  },
  byBase: {
    accent: { mean: 9.46, lt10: 65.2, lt20: 91.3, n: 46 },
    pastel: { mean: 6.49, lt10: 82, lt20: 96.7, n: 61 },
    medium: { mean: 11.71, lt10: 45.5, lt20: 90.9, n: 22 },
  },
  byTintCount: {
    two: { mean: 6.65, n: 12 },
    three: { mean: 8.12, n: 88 },
    four: { mean: 10.16, n: 29 },
  },
};
