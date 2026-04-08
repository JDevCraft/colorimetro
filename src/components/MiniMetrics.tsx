import { MODEL_METRICS } from "@/lib/constants";

export default function MiniMetrics() {
  const m = MODEL_METRICS;
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-widest text-ink3 mb-2">
        Métricas del dataset
      </p>
      <div className="grid grid-cols-2 gap-2">
        <MetricMini value={`${m.baseAccuracy}%`} label="Base accuracy" good />
        <MetricMini value={m.mae.toFixed(2)} label="MAE promedio" warn />
        <MetricMini value={`${m.deltaE.lt20}%`} label="ΔE < 20" good />
        <MetricMini value={m.rmse.toFixed(2)} label="RMSE (RGB)" />
      </div>
    </div>
  );
}

function MetricMini({
  value,
  label,
  good,
  warn,
}: {
  value: string;
  label: string;
  good?: boolean;
  warn?: boolean;
}) {
  const valColor = good
    ? "text-emerald-700"
    : warn
    ? "text-orange-600"
    : "text-ink";

  return (
    <div className="bg-surface border border-border rounded-lg px-2.5 py-2">
      <div className={`font-mono text-base font-semibold ${valColor}`}>
        {value}
      </div>
      <div className="text-[10px] text-ink3 mt-0.5">{label}</div>
    </div>
  );
}
