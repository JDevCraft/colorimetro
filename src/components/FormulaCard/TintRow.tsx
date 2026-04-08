import type { TintCode } from "@/types/paint";
import { TINT_NAMES, TINT_COLORS } from "@/lib/constants";

interface TintRowProps {
  code: TintCode;
  oz: number;
}

export default function TintRow({ code, oz }: TintRowProps) {
  const color = TINT_COLORS[code] ?? "#ccc";
  const name = TINT_NAMES[code] ?? code;

  return (
    <div className="flex items-center gap-2.5 bg-surface rounded-lg px-3 py-2">
      <span
        className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/15"
        style={{ backgroundColor: color }}
      />
      <div className="flex-1 min-w-0">
        <div className="font-mono text-[11px] font-bold text-ink2">{code}</div>
        <div className="text-[10px] text-ink3 truncate">{name}</div>
      </div>
      <span className="font-mono text-xs font-bold text-ink tabular-nums shrink-0">
        {oz.toFixed(2)}{" "}
        <span className="font-normal text-ink3 text-[10px]">oz</span>
      </span>
    </div>
  );
}
