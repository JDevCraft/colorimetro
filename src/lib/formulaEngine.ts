import type { RGB, FormulaResult, AdjustedTint, TintAmount } from "@/types/paint";
import { PAINT_DATA } from "@/lib/paintData";
import {
  euclideanDistance,
  luminance,
  saturation,
} from "@/lib/colorUtils";

const TOP_N = 5;

/**
 * Find the TOP_N closest paint formulas for a given RGB color.
 * Uses Euclidean distance in RGB space (KNN, k=5).
 */
export function findFormulas(target: RGB): FormulaResult[] {
  const { r, g, b } = target;

  const ranked = PAINT_DATA.map((record) => ({
    record,
    distance: euclideanDistance(r, g, b, record.r, record.g, record.b),
  }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, TOP_N);

  return ranked.map(({ record, distance }, i) => ({
    record,
    distance,
    adjustedTints: computeAdjustedTints(
      record.tints,
      { r: record.r, g: record.g, b: record.b },
      target
    ),
    rank: i + 1,
  }));
}

/**
 * Proportionally adjust tint amounts from a source color toward the target color.
 * Blends luminance ratio and saturation ratio with clamping.
 */
function computeAdjustedTints(
  tints: TintAmount[],
  src: RGB,
  tgt: RGB
): AdjustedTint[] {
  const srcLum = luminance(src);
  const tgtLum = luminance(tgt);
  const lumRatio = srcLum > 0.01 ? tgtLum / srcLum : 1.0;

  const srcSat = saturation(src);
  const tgtSat = saturation(tgt);
  const satRatio = srcSat > 1 ? tgtSat / srcSat : 1.0;

  const ratio = Math.min(Math.max(0.5 * (lumRatio + satRatio), 0.2), 4.0);

  return tints.map(({ code, oz }) => ({
    code,
    oz,
    origOz: oz,
    adjOz: Math.round(oz * ratio * 100) / 100,
  }));
}
