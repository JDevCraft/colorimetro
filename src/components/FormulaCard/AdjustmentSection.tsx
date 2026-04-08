import type { AdjustedTint, TintCode } from "@/types/paint";
import { TINT_COLORS } from "@/lib/constants";

interface AdjustmentSectionProps {
  tints: AdjustedTint[];
}

export default function AdjustmentSection({ tints }: AdjustmentSectionProps) {
  const maxOz = Math.max(...tints.map((t) => t.adjOz), 0.01);

  return (
    <div className="bg-surface rounded-xl px-4 py-3 mt-3">
      <p className="text-[10px] font-semibold uppercase tracking-widest text-ink3 mb-3">
        Ajuste proporcional hacia el color objetivo
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
        {tints.map(({ code, origOz, adjOz }) => {
          const barPct = maxOz > 0 ? (adjOz / maxOz) * 100 : 0;
          const delta = adjOz - origOz;
          const isUp = delta > 0.05;
          const isDn = delta < -0.05;
          const sign = isUp ? "+" : "";
          const color = TINT_COLORS[code as TintCode] ?? "#999";

          return (
            <div key={code} className="flex items-center gap-2">
              <span className="font-mono text-[11px] font-bold text-ink2 w-9 shrink-0">
                {code}
              </span>
              <div className="flex-1 h-1 bg-[#ddd] rounded-full relative overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${barPct.toFixed(1)}%`, backgroundColor: color }}
                />
              </div>
              <span className="font-mono text-[11px] text-ink w-11 text-right tabular-nums shrink-0">
                {adjOz.toFixed(2)}
              </span>
              <span
                className={`text-[10px] font-semibold px-1.5 py-0.5 rounded tabular-nums shrink-0 ${
                  isUp
                    ? "bg-emerald-100 text-emerald-700"
                    : isDn
                    ? "bg-orange-100 text-orange-700"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {sign}
                {delta.toFixed(2)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
