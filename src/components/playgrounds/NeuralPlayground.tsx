import { useMemo, useState } from "react";
import { geluTanh, sigmoid, silu } from "../../lib/math";

const ACTS = [
  { id: "sigmoid" as const, label: "Sigmoid σ(z)", fn: sigmoid, note: "Squashes to (0,1) — a probability-like vote. Saturates: big |z| ⇒ tiny slope." },
  { id: "silu" as const, label: "SiLU z·σ(z)", fn: silu, note: "Near-linear for positives, damped below zero. The gate bend in SwiGLU." },
  { id: "gelu" as const, label: "GELU (tanh approx)", fn: geluTanh, note: "GPT-2's softer switch; Gemma's GeGLU gate uses the same shape." },
];

function Slider({ label, value, min, max, step, onChange, fmt }: { label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void; fmt?: (n: number) => string }) {
  const display = fmt ? fmt(value) : value.toFixed(2);
  return (
    <label className="block">
      <span className="flex justify-between text-xs font-semibold text-ink/70"><span>{label}</span><span className="font-mono text-ink">{display}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} className="atlas-range" />
    </label>
  );
}

export default function NeuralPlayground() {
  const [x1, setX1] = useState(0.8);
  const [x2, setX2] = useState(0.6);
  const [w1, setW1] = useState(2.0);
  const [w2, setW2] = useState(1.0);
  const [b, setB] = useState(-1.5);
  const [actId, setActId] = useState<(typeof ACTS)[number]["id"]>("sigmoid");
  const act = ACTS.find((a) => a.id === actId)!;
  const z = w1 * x1 + w2 * x2 + b;
  const y = act.fn(z);
  const saturated = actId === "sigmoid" && Math.abs(z) > 4;
  const barPct = useMemo(() => {
    if (actId === "sigmoid") return Math.round(y * 100);
    return Math.round(Math.max(0, Math.min(100, (y / 4) * 100)));
  }, [y, actId]);

  return (
    <section aria-labelledby="neural-title" className="lab-shell">
      <p className="lab-kicker">Lab 02 · Neural network playground</p>
      <h3 id="neural-title" className="font-display text-2xl font-bold text-ink">One neuron, live: z = Σwx + b, then bend</h3>
      <p className="mt-1 max-w-xl text-sm text-ink/70">Move inputs, weights and bias. Watch the weighted sum z, its bend φ(z), and saturation — where the slope vanishes and learning stalls. Weather toy: cloud cover x₁, humidity x₂ → rain leaning.</p>

      <div className="mt-5 grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Slider label={`Input x₁ (clouds)`} value={x1} min={0} max={1} step={0.05} onChange={setX1} />
            <Slider label={`Input x₂ (humidity)`} value={x2} min={0} max={1} step={0.05} onChange={setX2} />
            <Slider label={`Weight w₁`} value={w1} min={-3} max={3} step={0.1} onChange={setW1} />
            <Slider label={`Weight w₂`} value={w2} min={-3} max={3} step={0.1} onChange={setW2} />
          </div>
          <Slider label="Bias b (threshold / leaning)" value={b} min={-4} max={4} step={0.1} onChange={setB} />
          <div>
            <p className="text-xs font-semibold text-ink/70">Activation bend φ</p>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Activation function">
              {ACTS.map((a) => (
                <button key={a.id} onClick={() => setActId(a.id)} aria-pressed={actId === a.id} className={`chip-btn ${actId === a.id ? "chip-btn-active" : ""}`}>{a.label}</button>
              ))}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ink/60">{act.note}</p>
          </div>
        </div>

        <div className="rounded-xl border border-ink/15 bg-white/80 p-5" aria-live="polite">
          <svg viewBox="0 0 340 150" className="w-full" role="img" aria-label={`Neuron diagram: inputs ${x1.toFixed(2)} and ${x2.toFixed(2)} through weights ${w1.toFixed(1)} and ${w2.toFixed(1)} plus bias ${b.toFixed(1)} give z ${z.toFixed(2)}, output ${y.toFixed(3)}`}>
            <circle cx="52" cy="42" r="20" fill="#fff" stroke="#b4842c" strokeWidth="2.5" />
            <text x="52" y="47" textAnchor="middle" fontSize="13" fontWeight="700" fill="#14181d">{x1.toFixed(2)}</text>
            <circle cx="52" cy="108" r="20" fill="#fff" stroke="#2d6a7a" strokeWidth="2.5" />
            <text x="52" y="113" textAnchor="middle" fontSize="13" fontWeight="700" fill="#14181d">{x2.toFixed(2)}</text>
            <line x1="72" y1="42" x2="158" y2="72" stroke={w1 >= 0 ? "#c2432b" : "#2b5ea7"} strokeWidth={2 + Math.abs(w1)} />
            <line x1="72" y1="108" x2="158" y2="82" stroke={w2 >= 0 ? "#c2432b" : "#2b5ea7"} strokeWidth={2 + Math.abs(w2)} />
            <text x="108" y="42" fontSize="11" fill="#14181d" fontWeight="700">w₁ {w1.toFixed(1)}</text>
            <text x="108" y="122" fontSize="11" fill="#14181d" fontWeight="700">w₂ {w2.toFixed(1)}</text>
            <rect x="160" y="52" width="68" height="48" rx="10" fill="#10141b" />
            <text x="194" y="74" textAnchor="middle" fontSize="12" fill="#f6f1e7" fontWeight="700">Σ + b</text>
            <text x="194" y="92" textAnchor="middle" fontSize="11" fill="#e8b44a">b={b.toFixed(1)}</text>
            <line x1="228" y1="76" x2="262" y2="76" stroke="#14181d" strokeWidth="2.5" />
            <circle cx="288" cy="76" r="22" fill="#e8b44a" stroke="#14181d" strokeWidth="2.5" />
            <text x="288" y="81" textAnchor="middle" fontSize="13" fontWeight="800" fill="#14181d">{y.toFixed(2)}</text>
            <text x="170" y="135" fontSize="12" fill="#14181d">z = {z.toFixed(2)} → y = φ(z)</text>
          </svg>
          <div className="mt-3 font-mono text-sm text-ink">
            z = ({w1.toFixed(1)}×{x1.toFixed(2)}) + ({w2.toFixed(1)}×{x2.toFixed(2)}) + ({b >= 0 ? "+" : ""}{b.toFixed(1)}) = <strong>{z.toFixed(2)}</strong>
            <br />y = φ(z) = <strong>{y.toFixed(3)}</strong>
          </div>
          <div className="mt-3 h-3 overflow-hidden rounded-full bg-ink/10" role="img" aria-label={`Output bar at ${barPct} percent of display scale`}>
            <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${barPct}%` }} />
          </div>
          {saturated && <p className="mt-3 rounded-lg bg-rust/10 px-3 py-2 text-xs font-semibold text-rust">Saturated: |z| &gt; 4 under sigmoid — output pinned near 0/1 and slope ≈ 0. Gradient descent learns almost nothing here (Module 04.03).</p>}
          {!saturated && <p className="mt-3 text-xs text-ink/60">Try b = −4 with strong positive weights: evidence must overcome the threshold. Bias is a learned leaning, not a detail.</p>}
        </div>
      </div>
    </section>
  );
}
