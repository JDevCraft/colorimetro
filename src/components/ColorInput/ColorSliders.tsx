"use client";

import type { RGB } from "@/types/paint";

interface ColorSlidersProps {
  rgb: RGB;
  onChange: (channel: keyof RGB, value: number) => void;
}

const CHANNELS: {
  key: keyof RGB;
  label: string;
  color: string;
  gradient: string;
  thumb: string;
}[] = [
  {
    key: "r",
    label: "R",
    color: "#cc3333",
    gradient: "linear-gradient(to right, #000, #ff0000)",
    thumb: "#ff4444",
  },
  {
    key: "g",
    label: "G",
    color: "#228844",
    gradient: "linear-gradient(to right, #000, #00cc44)",
    thumb: "#22bb44",
  },
  {
    key: "b",
    label: "B",
    color: "#2255cc",
    gradient: "linear-gradient(to right, #000, #2266ff)",
    thumb: "#2266ff",
  },
];

export default function ColorSliders({ rgb, onChange }: ColorSlidersProps) {
  return (
    <div className="flex flex-col gap-3">
      {CHANNELS.map(({ key, label, color, gradient }) => (
        <div key={key} className="flex items-center gap-3">
          <span
            className="font-mono text-[11px] font-bold w-4 shrink-0 select-none"
            style={{ color }}
          >
            {label}
          </span>
          <input
            type="range"
            min={0}
            max={255}
            value={rgb[key]}
            onChange={(e) => onChange(key, parseInt(e.target.value))}
            className="flex-1 h-1 rounded-full outline-none cursor-pointer appearance-none
                       [&::-webkit-slider-thumb]:appearance-none
                       [&::-webkit-slider-thumb]:w-4
                       [&::-webkit-slider-thumb]:h-4
                       [&::-webkit-slider-thumb]:rounded-full
                       [&::-webkit-slider-thumb]:bg-white
                       [&::-webkit-slider-thumb]:border-2
                       [&::-webkit-slider-thumb]:border-ink
                       [&::-webkit-slider-thumb]:cursor-pointer
                       [&::-webkit-slider-thumb]:shadow-sm
                       [&::-webkit-slider-thumb]:transition-transform
                       [&::-webkit-slider-thumb]:hover:scale-110"
            style={{ background: gradient }}
          />
          <span className="font-mono text-xs w-7 text-right text-ink2 tabular-nums select-none">
            {rgb[key]}
          </span>
        </div>
      ))}
    </div>
  );
}
