"use client";

import type { RGB } from "@/types/paint";
import ColorPreview from "./ColorInput/ColorPreview";
import ColorSliders from "./ColorInput/ColorSliders";
import RGBNumberInputs from "./ColorInput/RGBNumberInputs";
import HexInput from "./ColorInput/HexInput";
import SampleSwatches from "./SampleSwatches";
import MiniMetrics from "./MiniMetrics";

interface LeftPanelProps {
  rgb: RGB;
  hex: string;
  onRGBChange: (channel: keyof RGB, value: number) => void;
  onHexChange: (hex: string) => void;
  onSwatchSelect: (rgb: RGB) => void;
}

export default function LeftPanel({
  rgb,
  hex,
  onRGBChange,
  onHexChange,
  onSwatchSelect,
}: LeftPanelProps) {
  return (
    <aside className="bg-white border-r border-border flex flex-col gap-5 p-7 sticky top-0 h-screen overflow-y-auto">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 28 28" fill="none" className="w-7 h-7 shrink-0">
          <rect x="2" y="2" width="24" height="24" rx="6" fill="#2d4a3e" />
          <circle cx="10" cy="10" r="3" fill="#6fcf97" />
          <circle cx="18" cy="10" r="3" fill="#f2994a" />
          <circle cx="10" cy="18" r="3" fill="#2f80ed" />
          <circle cx="18" cy="18" r="3" fill="#e84393" />
        </svg>
        <div>
          <div className="font-mono text-[13px] font-bold tracking-wider text-ink">
            PAINT FORMULA
          </div>
          <div className="text-[11px] text-ink3">Color → Fórmula Engine</div>
        </div>
      </div>

      {/* Color Preview */}
      <ColorPreview rgb={rgb} hex={hex} />

      {/* Sliders */}
      <ColorSliders rgb={rgb} onChange={onRGBChange} />

      {/* Number inputs */}
      <RGBNumberInputs rgb={rgb} onChange={onRGBChange} />

      {/* HEX input */}
      <HexInput hex={hex} onSearch={onHexChange} />

      <div className="h-px bg-border" />

      {/* Mini metrics */}
      <MiniMetrics />

      <div className="h-px bg-border" />

      {/* Sample swatches */}
      <SampleSwatches onSelect={onSwatchSelect} />
    </aside>
  );
}
