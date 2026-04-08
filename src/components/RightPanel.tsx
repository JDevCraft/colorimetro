"use client";

import type { FormulaResult, RGB } from "@/types/paint";
import FormulaCard from "./FormulaCard/FormulaCard";
import MetricsDashboard from "./MetricsDashboard/MetricsDashboard";

interface RightPanelProps {
  results: FormulaResult[];
  target: RGB;
  activeTab: "formulas" | "metrics";
  onTabChange: (tab: "formulas" | "metrics") => void;
}

export default function RightPanel({
  results,
  target,
  activeTab,
  onTabChange,
}: RightPanelProps) {
  return (
    <main className="flex flex-col gap-7 p-8 min-h-screen">
      {/* Header */}
      <div>
        <h1 className="font-mono text-lg font-bold text-ink">Color → Fórmula</h1>
        <p className="text-[13px] text-ink3 mt-1">
          Ingresa un RGB para obtener la fórmula de pintura más cercana y sus
          ajustes.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-border -mb-4">
        <Tab
          label="Fórmulas encontradas"
          active={activeTab === "formulas"}
          onClick={() => onTabChange("formulas")}
        />
        <Tab
          label="Métricas exhaustivas"
          active={activeTab === "metrics"}
          onClick={() => onTabChange("metrics")}
        />
      </div>

      {/* Tab: Formulas */}
      {activeTab === "formulas" && (
        <div className="flex flex-col gap-4">
          {results.length > 0 ? (
            <>
              <div className="flex items-baseline gap-3">
                <span className="text-sm font-medium text-ink">
                  {results.length} fórmulas más cercanas
                </span>
                <span className="font-mono text-xs text-ink3">
                  ΔE = distancia Euclidean al color objetivo
                </span>
              </div>
              {results.map((r) => (
                <FormulaCard key={r.rank} result={r} target={target} />
              ))}
            </>
          ) : (
            <EmptyState />
          )}
        </div>
      )}

      {/* Tab: Metrics */}
      {activeTab === "metrics" && <MetricsDashboard />}
    </main>
  );
}

function Tab({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-[13px] font-medium border-b-2 -mb-px transition-all duration-150
        ${
          active
            ? "border-accent text-accent"
            : "border-transparent text-ink3 hover:text-ink2"
        }`}
    >
      {label}
    </button>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center py-16 text-ink3 text-sm gap-4">
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        className="opacity-30"
      >
        <circle cx="24" cy="24" r="20" stroke="#888" strokeWidth="2" />
        <path
          d="M16 24h16M24 16v16"
          stroke="#888"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <p className="text-center">
        Mueve los sliders o ingresa un RGB
        <br />
        para encontrar la fórmula de pintura.
      </p>
    </div>
  );
}
