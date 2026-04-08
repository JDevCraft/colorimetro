import type { RGB } from "@/types/paint";

export function clamp(v: number): number {
  return Math.max(0, Math.min(255, Math.round(v)));
}

export function rgbToHex({ r, g, b }: RGB): string {
  return (
    "#" +
    [r, g, b]
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

export function hexToRgb(hex: string): RGB | null {
  const m = hex.trim().match(/^#?([0-9a-f]{6})$/i);
  if (!m) return null;
  const h = m[1];
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  };
}

export function euclideanDistance(
  r1: number, g1: number, b1: number,
  r2: number, g2: number, b2: number
): number {
  return Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2);
}

export function distanceClass(d: number): "good" | "ok" | "bad" {
  if (d < 10) return "good";
  if (d < 25) return "ok";
  return "bad";
}

export function distanceLabel(d: number): string {
  if (d < 10) return "≈ Imperceptible";
  if (d < 20) return "≈ Aceptable";
  if (d < 35) return "≈ Notorio";
  return "≈ Alta diferencia";
}

export function luminance({ r, g, b }: RGB): number {
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

export function saturation({ r, g, b }: RGB): number {
  return Math.max(r, g, b) - Math.min(r, g, b);
}

/** True if a color is "dark" (luminance < 0.5) */
export function isDark({ r, g, b }: RGB): boolean {
  return luminance({ r, g, b }) < 0.5;
}
