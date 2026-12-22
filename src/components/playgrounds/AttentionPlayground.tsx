import { useMemo, useState } from "react";
import { HEAD_MATRICES, HEAD_NAMES, SCORES, TOKENS, softmax, type HeadId } from "../../lib/math";

const HEAD_COLORS: Record<HeadId, string> = { A: "#d99a16", B: "#c2432b", C: "#2b5ea7", D: "#6d4ac8" };

export default function AttentionPlayground({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState(7); // "it"
  const [head, setHead] = useState<HeadId>("B");
  const [sharpness, setSharpness] = useState(1);
  const [causal, setCausal] = useState(false);

  const weights = useMemo(() => {
    const row = HEAD_MATRICES[head][query].map((s, j) => (causal && j > query ? -30 : s * sharpness));
    return softmax(row);
  }, [head, query, sharpness, causal]);

  const topIdx = weights.indexOf(Math.max(...weights));
  const topPair = `${TOKENS[query]} → ${TOKENS[topIdx]} (${(weights[topIdx] * 100).toFixed(1)}%)`;

  return (
    <section aria-labelledby="attention-title" className={`lab-shell ${compact ? "border-gold/40" : ""}`}>
      <p className="lab-kicker">Lab 04 · Attention playground — the original's toy sentence</p>
      <h3 id="attention-title" className="font-display text-2xl font-bold text-ink">Spotlight: how much should “{TOKENS[query]}” look?</h3>
      <p className="mt-1 max-w-2xl text-sm text-ink/70">
        Scores are LLMsExplained Book 01's matrix (illustrative numbers, real behaviour): row = the token doing the looking.
        Pick a query token and head, turn sharpness, optionally impose GPT-2's causal curtain. Weights are live softmax — they always sum to 100%.
      </p>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Query token">
        {TOKENS.map((t, i) => (
          <button key={t + i} onClick={() => setQuery(i)} aria-pressed={query === i}
            className={`rounded-lg border px-3 py-1.5 font-mono text-sm font-bold transition ${query === i ? "border-ink bg-ink text-paper" : "border-ink/25 bg-white hover:border-ink/60"}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Attention head">
        <span className="text-xs font-bold uppercase tracking-wide text-ink/50">Head</span>
        {(["A", "B", "C", "D"] as HeadId[]).map((h) => (
          <button key={h} onClick={() => setHead(h)} aria-pressed={head === h} title={`Head ${h}: ${HEAD_NAMES[h]}`}
            className={`chip-btn ${head === h ? "chip-btn-active" : ""}`} style={head === h ? { borderColor: HEAD_COLORS[h], boxShadow: `inset 0 0 0 2px ${HEAD_COLORS[h]}` } : undefined}>
            <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full" style={{ background: HEAD_COLORS[h] }} aria-hidden />
            {h} · {HEAD_NAMES[h]}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm font-semibold text-ink/80">
              Sharpness ×{sharpness.toFixed(1)}
              <input type="range" min={0.2} max={2.5} step={0.1} value={sharpness} onChange={(e) => setSharpness(+e.target.value)} className="atlas-range w-40" aria-label="Sharpness" />
            </label>
            <button onClick={() => setCausal(!causal)} aria-pressed={causal} className={`chip-btn ${causal ? "chip-btn-active" : ""}`}>
              Causal mask (GPT-2 style): {causal ? "ON — future hidden" : "OFF — bidirectional toy"}
            </button>
          </div>
          <ul className="space-y-1.5" aria-label={`Attention weights for ${TOKENS[query]}`}>
            {TOKENS.map((t, j) => {
              const masked = causal && j > query;
              return (
                <li key={t + j} className="grid grid-cols-[64px_1fr_64px] items-center gap-2 text-sm">
                  <span className={`font-mono font-bold ${masked ? "text-ink/30 line-through" : "text-ink"}`}>{t}</span>
                  <span className="h-5 overflow-hidden rounded bg-ink/8" role="img" aria-label={`${t}: ${(weights[j] * 100).toFixed(1)} percent`}>
                    <span className="block h-full transition-all duration-200" style={{ width: `${Math.max(1.5, weights[j] * 100)}%`, background: masked ? "#999" : HEAD_COLORS[head], opacity: masked ? 0.25 : 0.35 + weights[j] * 0.65 }} />
                  </span>
                  <span className="font-mono text-right text-xs font-bold text-ink/80">{masked ? "masked" : `${(weights[j] * 100).toFixed(1)}%`}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 rounded-lg bg-gold/15 px-3 py-2 font-mono text-sm font-bold text-ink" aria-live="polite">Top look: {topPair} · raw score {SCORES[query][topIdx].toFixed(1)} (Head B canon)</p>
        </div>

        <div>
          <p className="lab-label">Full grid (Head {head}) — click a row to query</p>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full border-collapse text-center font-mono text-[11px]">
              <thead>
                <tr>
                  <th className="p-1 text-left text-ink/50" scope="col">↓looks · sees→</th>
                  {TOKENS.map((t, j) => <th key={j} scope="col" className={`p-1 ${j === topIdx && !causal ? "text-rust" : "text-ink/60"}`}>{t.slice(0, 3)}</th>)}
                </tr>
              </thead>
              <tbody>
                {TOKENS.map((t, r) => {
                  const rowW = softmax(HEAD_MATRICES[head][r].map((s, j) => (causal && j > r ? -30 : s)));
                  return (
                    <tr key={r} className={r === query ? "bg-gold/20" : ""}>
                      <th scope="row" className="p-0">
                        <button onClick={() => setQuery(r)} aria-pressed={query === r} className="w-full rounded px-1 py-1 text-left font-bold text-ink hover:bg-gold/30">{t}</button>
                      </th>
                      {rowW.map((w, c) => (
                        <td key={c} className="p-1" style={{ background: causal && c > r ? "transparent" : `rgba(232,180,74,${(w * 0.85).toFixed(3)})`, color: w > 0.35 ? "#10141b" : "#14181d66", fontWeight: w > 0.3 ? 800 : 400 }}>
                          {causal && c > r ? "—" : Math.round(w * 100)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-ink/60">Percentages per row (sharpness 1; causal rows renormalise over allowed past). Head B is the reference head: “it” → “cat” dominates. Try Head C (nearby) — the spotlight collapses to neighbours. Turn causal ON and watch “tired.” vanish from every row before it.</p>
          <p className="mt-2 text-xs text-ink/50">Source: LLMsExplained `src/lib/model.ts` ({`SCORES`}, heads A–D). Atlas replays, never alters, these numbers.</p>
        </div>
      </div>
    </section>
  );
}
