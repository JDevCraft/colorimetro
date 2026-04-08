import type { FormulaResult, RGB, TintCode } from "@/types/paint";
import { BASE_MAP } from "@/lib/constants";
import { distanceClass, distanceLabel, rgbToHex } from "@/lib/colorUtils";
import TintRow from "./TintRow";
import AdjustmentSection from "./AdjustmentSection";

interface FormulaCardProps {
  result: FormulaResult;
  target: RGB;
}

export default function FormulaCard({ result, target }: FormulaCardProps) {
  const { record, distance, adjustedTints, rank } = result;
  const isBest = rank === 1;
  const dc = distanceClass(distance);
  const dl = distanceLabel(distance);

  const srcHex = rgbToHex({ r: record.r, g: record.g, b: record.b });
  const tgtHex = rgbToHex(target);
  const baseName = BASE_MAP[record.baseCode];

  const distColor =
    dc === "good"
      ? "text-emerald-700"
      : dc === "ok"
      ? "text-amber-600"
      : "text-orange-700";

  return (
    <div
      className={`bg-white rounded-xl p-5 transition-shadow duration-200 hover:shadow-md animate-slide-up
        ${isBest ? "border-[1.5px] border-accent-2" : "border border-border"}`}
    >
      {/* Card header */}
      <div className="flex items-center gap-3.5 mb-4">
        {/* Source swatch */}
        <div
          className="w-12 h-12 rounded-lg shrink-0 border border-black/[0.08] shadow-sm"
          style={{ backgroundColor: srcHex }}
        />

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="font-mono text-[13px] font-bold text-ink">{baseName}</div>
          <div className="text-[11px] text-ink3 mt-0.5">
            RGB ({record.r}, {record.g}, {record.b}) ·{" "}
            <span className="text-ink2">
              {isBest ? "Más cercano" : `#${rank}`}
            </span>
          </div>
          <div className="text-[11px] mt-1 flex items-center gap-1.5">
            <span className="text-ink3">ΔE:</span>
            <span className={`font-mono font-bold ${distColor}`}>
              {distance.toFixed(1)}
            </span>
            <span className="text-ink3">{dl}</span>
          </div>
        </div>

        {/* Best badge + swatch compare */}
        <div className="flex flex-col items-end gap-2 shrink-0">
          {isBest && (
            <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full tracking-wide uppercase">
              ★ Mejor
            </span>
          )}
          {/* Swatch compare */}
          <div className="flex items-center gap-1">
            <span
              className="w-5 h-5 rounded block border border-black/[0.08]"
              style={{ backgroundColor: srcHex }}
            />
            <span className="text-ink3 text-xs">→</span>
            <span
              className="w-5 h-5 rounded block border border-black/[0.08]"
              style={{ backgroundColor: tgtHex }}
            />
          </div>
        </div>
      </div>

      {/* Tint grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
        {record.tints.map(({ code, oz }) => (
          <TintRow key={code} code={code as TintCode} oz={oz} />
        ))}
      </div>

      {/* Adjustment section (only when distance > 5) */}
      {distance > 5 && <AdjustmentSection tints={adjustedTints} />}
    </div>
  );
}
