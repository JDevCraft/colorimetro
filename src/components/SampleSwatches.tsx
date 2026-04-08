"use client";

import type { RGB } from "@/types/paint";
import { SAMPLE_SWATCHES } from "@/lib/constants";

interface SampleSwatchesProps {
  onSelect: (rgb: RGB) => void;
}

export default function SampleSwatches({ onSelect }: SampleSwatchesProps) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-widest text-ink3 mb-2">
        Colores de muestra
      </p>
      <div className="grid grid-cols-8 gap-1">
        {SAMPLE_SWATCHES.map(([r, g, b], i) => (
          <button
            key={i}
            onClick={() => onSelect({ r, g, b })}
            title={`RGB(${r}, ${g}, ${b})`}
            className="h-6 rounded cursor-pointer border border-black/[0.08] hover:scale-110
                       hover:shadow-md transition-all duration-150 active:scale-95"
            style={{ backgroundColor: `rgb(${r},${g},${b})` }}
          />
        ))}
      </div>
    </div>
  );
}
