import { MODEL_METRICS } from "@/lib/constants";

export default function MetricsDashboard() {
  const m = MODEL_METRICS;

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Global metrics */}
      <Section title="Métricas globales — Test set (n=129)">
        <div className="grid grid-cols-3 gap-3">
          <MetricCard value={m.mae.toFixed(2)} label="MAE global" sub="Error absoluto medio" />
          <MetricCard value={m.rmse.toFixed(2)} label="RMSE (Euclidean RGB)" sub="Raíz del error cuadrático" />
          <MetricCard value={`${m.baseAccuracy}%`} label="Base type accuracy" sub="RGB → base correcta" />
        </div>
      </Section>

      {/* R² by channel */}
      <Section title="R² por canal">
        <div className="grid grid-cols-3 gap-3">
          <ChannelCard value={m.r2R} label="Canal R" color="#cc3333" />
          <ChannelCard value={m.r2G} label="Canal G" color="#228844" />
          <ChannelCard value={m.r2B} label="Canal B" color="#2255cc" />
        </div>
      </Section>

      {/* Delta-E */}
      <Section title="Delta-E — Diferencia perceptual de color">
        <div className="flex flex-col gap-2">
          <DeltaBar label="ΔE < 10 (imperceptible)" pct={m.deltaE.lt10} color="#2d6a4f" />
          <DeltaBar label="ΔE < 20 (aceptable)" pct={m.deltaE.lt20} color="#4a9e6a" />
          <DeltaBar label="ΔE < 30 (notorio)" pct={m.deltaE.lt30} color="#b56e0c" />
          <DeltaBar label="ΔE < 50" pct={m.deltaE.lt50} color="#999" />
        </div>
      </Section>

      {/* By base */}
      <Section title="Métricas por base">
        <div className="grid grid-cols-3 gap-3">
          <MetricCard
            value={m.byBase.accent.mean.toFixed(2)}
            label="Accent Base — ΔE medio"
            sub={`n=${m.byBase.accent.n} · ${m.byBase.accent.lt10}% dentro ΔE<10`}
          />
          <MetricCard
            value={m.byBase.pastel.mean.toFixed(2)}
            label="Pastel Base — ΔE medio ✓"
            sub={`n=${m.byBase.pastel.n} · ${m.byBase.pastel.lt10}% dentro ΔE<10`}
            good
          />
          <MetricCard
            value={m.byBase.medium.mean.toFixed(2)}
            label="Medium Tint — ΔE medio"
            sub={`n=${m.byBase.medium.n} · ${m.byBase.medium.lt10}% dentro ΔE<10`}
            warn
          />
        </div>
      </Section>

      {/* By tint count */}
      <Section title="Rendimiento por número de tintes">
        <div className="grid grid-cols-3 gap-3">
          <MetricCard value={m.byTintCount.two.mean.toFixed(2)} label="2 tintes — ΔE medio" sub={`n=${m.byTintCount.two.n} registros`} />
          <MetricCard value={m.byTintCount.three.mean.toFixed(2)} label="3 tintes — ΔE medio" sub={`n=${m.byTintCount.three.n} registros`} />
          <MetricCard value={m.byTintCount.four.mean.toFixed(2)} label="4 tintes — ΔE medio" sub={`n=${m.byTintCount.four.n} registros`} />
        </div>
      </Section>

      {/* Interpretation note */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <p className="text-xs font-semibold text-amber-900 mb-1.5">⚠ Interpretación de métricas</p>
        <p className="text-xs text-amber-800 leading-relaxed">
          El canal R tiene menor R² (0.768) porque la gama de rojos/naranjas es
          más difícil de interpolar con los tintes disponibles. Los colores
          Pastel Base son los más precisos por la densidad de muestras (612
          registros). Medium Tint Base con solo 219 registros necesita más datos
          para mejorar la precisión. La estrategia KNN es más confiable dentro
          del espacio convexo del dataset — colores muy saturados o atípicos
          tendrán mayor error.
        </p>
      </div>
    </div>
  );
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-widest text-ink3 mb-3">{title}</p>
      {children}
    </div>
  );
}

function MetricCard({
  value, label, sub, good, warn,
}: {
  value: string; label: string; sub: string; good?: boolean; warn?: boolean;
}) {
  const valColor = good ? "text-emerald-700" : warn ? "text-orange-700" : "text-ink";
  return (
    <div className="bg-white border border-border rounded-xl p-3.5">
      <div className={`font-mono text-xl font-bold ${valColor}`}>{value}</div>
      <div className="text-[11px] text-ink3 mt-1">{label}</div>
      <div className="text-[10px] text-ink3 mt-1">{sub}</div>
    </div>
  );
}

function ChannelCard({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <div className="bg-white border border-border rounded-xl p-3.5">
      <div className="font-mono text-xl font-bold" style={{ color }}>{value.toFixed(3)}</div>
      <div className="text-[11px] text-ink3 mt-1">R² {label}</div>
      <div className="h-1 bg-gray-100 rounded-full mt-2">
        <div className="h-1 rounded-full" style={{ width: `${value * 100}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}

function DeltaBar({ label, pct, color }: { label: string; pct: number; color: string }) {
  return (
    <div className="flex items-center gap-3 text-xs">
      <span className="w-48 text-ink2 shrink-0">{label}</span>
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-2 rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
      <span className="font-mono font-bold w-12 text-right tabular-nums" style={{ color }}>{pct}%</span>
    </div>
  );
}
