"use client";

import type { RGB } from "@/types/paint";
import { isDark } from "@/lib/colorUtils";

interface ColorPreviewProps {
  rgb: RGB;
  hex: string;
}

export default function ColorPreview({ rgb, hex }: ColorPreviewProps) {
  const textColor = isDark(rgb) ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.55)";

  return (
    <div
      className="relative rounded-xl h-28 overflow-hidden transition-all duration-500 shadow-inner"
      style={{ backgroundColor: `rgb(${rgb.r},${rgb.g},${rgb.b})` }}
    >
      {/* Gloss overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, transparent 55%)",
        }}
      />
      {/* HEX badge */}
      <span
        className="absolute bottom-2.5 right-3 font-mono text-[11px] px-2 py-0.5 rounded backdrop-blur-sm select-all"
        style={{
          background: "rgba(0,0,0,0.28)",
          color: "#fff",
          letterSpacing: "0.06em",
        }}
      >
        {hex}
      </span>
      {/* RGB badge */}
      <span
        className="absolute bottom-2.5 left-3 font-mono text-[10px] px-2 py-0.5 rounded backdrop-blur-sm"
        style={{ background: "rgba(0,0,0,0.22)", color: "#fff" }}
      >
        {rgb.r} · {rgb.g} · {rgb.b}
      </span>
    </div>
  );
}
