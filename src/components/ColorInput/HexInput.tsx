"use client";

import { useState } from "react";

interface HexInputProps {
  hex: string;
  onSearch: (hex: string) => void;
}

export default function HexInput({ hex, onSearch }: HexInputProps) {
  const [value, setValue] = useState(hex);

  // Keep in sync when hex changes externally (e.g. from sliders)
  if (value.toUpperCase() !== hex) {
    setValue(hex);
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setValue(v);
    onSearch(v);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") onSearch(value);
  };

  return (
    <div className="flex gap-2 items-end">
      <div className="flex-1 flex flex-col gap-1">
        <label className="text-[10px] font-semibold uppercase tracking-widest text-ink3">
          Código HEX
        </label>
        <input
          type="text"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="#A3C4BC"
          className="w-full px-3 py-1.5 border border-border rounded-md font-mono text-sm
                     bg-surface text-ink outline-none focus:border-accent-2 transition-colors uppercase"
          maxLength={7}
        />
      </div>
      <button
        onClick={() => onSearch(value)}
        className="shrink-0 px-4 py-1.5 bg-accent text-white rounded-md text-sm font-medium
                   hover:bg-accent-2 active:scale-95 transition-all duration-150"
      >
        Buscar →
      </button>
    </div>
  );
}
