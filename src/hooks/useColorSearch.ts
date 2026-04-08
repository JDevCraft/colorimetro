"use client";

import { useState, useCallback, useRef } from "react";
import type { RGB, FormulaResult } from "@/types/paint";
import { clamp, hexToRgb, rgbToHex } from "@/lib/colorUtils";
import { findFormulas } from "@/lib/formulaEngine";

interface UseColorSearchReturn {
  rgb: RGB;
  hex: string;
  results: FormulaResult[];
  activeTab: "formulas" | "metrics";
  setActiveTab: (tab: "formulas" | "metrics") => void;
  updateRGB: (rgb: RGB) => void;
  updateChannel: (channel: keyof RGB, value: number) => void;
  updateHex: (hex: string) => void;
}

const DEFAULT_RGB: RGB = { r: 190, g: 214, b: 206 };

export function useColorSearch(): UseColorSearchReturn {
  const [rgb, setRgb] = useState<RGB>(DEFAULT_RGB);
  const [hex, setHex] = useState<string>(rgbToHex(DEFAULT_RGB));
  const [results, setResults] = useState<FormulaResult[]>(() =>
    findFormulas(DEFAULT_RGB)
  );
  const [activeTab, setActiveTab] = useState<"formulas" | "metrics">("formulas");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleSearch = useCallback((color: RGB) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setResults(findFormulas(color));
    }, 200);
  }, []);

  const updateRGB = useCallback(
    (newRgb: RGB) => {
      const safe: RGB = {
        r: clamp(newRgb.r),
        g: clamp(newRgb.g),
        b: clamp(newRgb.b),
      };
      setRgb(safe);
      setHex(rgbToHex(safe));
      scheduleSearch(safe);
    },
    [scheduleSearch]
  );

  const updateChannel = useCallback(
    (channel: keyof RGB, value: number) => {
      setRgb((prev) => {
        const next = { ...prev, [channel]: clamp(value) };
        setHex(rgbToHex(next));
        scheduleSearch(next);
        return next;
      });
    },
    [scheduleSearch]
  );

  const updateHex = useCallback(
    (raw: string) => {
      const parsed = hexToRgb(raw);
      if (parsed) {
        setRgb(parsed);
        setHex(rgbToHex(parsed));
        scheduleSearch(parsed);
      }
    },
    [scheduleSearch]
  );

  return {
    rgb,
    hex,
    results,
    activeTab,
    setActiveTab,
    updateRGB,
    updateChannel,
    updateHex,
  };
}
