"use client";

import type { RGB } from "@/types/paint";

interface RGBNumberInputsProps {
  rgb: RGB;
  onChange: (channel: keyof RGB, value: number) => void;
}

const CHANNELS: { key: keyof RGB; label: string; color: string }[] = [
  { key: "r", label: "R", color: "#cc3333" },
  { key: "g", label: "G", color: "#228844" },
  { key: "b", label: "B", color: "#2255cc" },
];

export default function RGBNumberInputs({ rgb, onChange }: RGBNumberInputsProps) {
  return (
    <div className="flex gap-2">
      {CHANNELS.map(({ key, label, color }) => (
        <div key={key} className="flex-1 flex flex-col gap-1">
          <label
            className="text-[10px] font-semibold uppercase tracking-widest text-ink3 text-center"
            style={{ color }}
          >
            {label}
          </label>
          <input
            type="number"
            min={0}
            max={255}
            value={rgb[key]}
            onChange={(e) => onChange(key, parseInt(e.target.value) || 0)}
            className="w-full px-2 py-1.5 border border-border rounded-md font-mono text-sm text-center
                       bg-surface text-ink outline-none focus:border-accent-2 transition-colors"
          />
        </div>
      ))}
    </div>
  );
}
