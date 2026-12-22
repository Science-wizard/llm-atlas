import { useMemo, useState } from "react";
import { FAN_LOGITS, FAN_WORDS, mulberry32, softmaxAt, trimTopK, trimTopP } from "../../lib/math";

// Atlas toy bigram table for the generation loop (labelled toy, inspired by Book 05 GEN_TABLE).
const TABLE: Record<string, [string, number][]> = {
  "^": [["The", 2.0], ["little", 0.4]],
  The: [["little", 2.0], ["small", 1.5], ["brave", 1.1]],
  little: [["boat", 2.4], ["leaf", 1.6]],
  small: [["boat", 2.4], ["leaf", 1.6]],
  brave: [["boat", 2.4], ["leaf", 1.6]],
  boat: [["drifted", 2.4], ["rocked", 2.0], ["turned", 1.5], ["sank", 1.0]],
  leaf: [["drifted", 2.0], ["turned", 1.6], ["sank", 1.2]],
  drifted: [["past", 2.0], ["silently", 1.8], ["on", 1.4], [".", 1.0]],
  rocked: [["gently", 2.0], ["softly", 1.8], [".", 1.2]],
  turned: [["once", 2.0], ["slowly", 1.8], [".", 0.9]],
  sank: [["slowly", 2.2], [".", 1.3]],
  past: [["." , 0]], silently: [["." , 0]], on: [["." , 0]], gently: [["." , 0]], softly: [["." , 0]], once: [["." , 0]], slowly: [["." , 0]],
  ".": [["It", 2.2], ["The", 1.8]],
  It: [["little", 2.0], ["small", 1.4]],
};

export default function SamplingPlayground() {
  const [temp, setTemp] = useState(1.0);
  const [topK, setTopK] = useState(6);
  const [topP, setTopP] = useState(1.0);
  const [seed, setSeed] = useState(2);
  const [lastRoll, setLastRoll] = useState<{ u: number; word: string } | null>(null);
  const [story, setStory] = useState<string[]>([]);
  const [counter, setCounter] = useState(0);

  const probs = useMemo(() => softmaxAt(FAN_LOGITS, temp), [temp]);
  const afterK = useMemo(() => trimTopK(probs, topK), [probs, topK]);
  const display = useMemo(() => {
    const base = new Array(FAN_WORDS.length).fill(0) as number[];
    let keptIdx = afterK.kept;
    let vals = afterK.rescaled;
    if (topP < 1) {
      // Apply top-p on the already top-k-trimmed distribution, mapped back.
      const sub = trimTopP(vals, topP);
      keptIdx = sub.kept.map((i) => keptIdx[i]);
      vals = sub.rescaled;
    }
    keptIdx.forEach((idx, n) => { base[idx] = vals[n]; });
    return { base, kept: new Set(keptIdx) };
  }, [afterK, topP]);

  const rollOnce = () => {
    const rng = mulberry32(seed * 1000 + counter);
    const u = rng();
    let acc = 0; let word = FAN_WORDS[FAN_WORDS.length - 1];
    for (let i = 0; i < FAN_WORDS.length; i++) { acc += display.base[i]; if (u < acc) { word = FAN_WORDS[i]; break; } }
    setLastRoll({ u, word });
    setCounter((c) => c + 1);
  };

  const generateStep = () => {
    const rng = mulberry32(seed * 7919 + counter);
    let state = story.length ? story[story.length - 1] : "^";
    if (state === ".") state = ".";
    const row = TABLE[state] ?? TABLE["."];
    const logits = row.slice(0, Math.max(1, Math.min(row.length, topK))).map((r) => r[1]);
    const p = softmaxAt(logits, temp);
    const u = rng();
    let acc = 0; let pick = row[row.length - 1][0];
    for (let i = 0; i < p.length; i++) { acc += p[i]; if (u < acc) { pick = row[i][0]; break; } }
    setStory((s) => [...s.slice(-39), pick]);
    setCounter((c) => c + 1);
  };

  const resetStory = () => { setStory([]); setCounter(0); setLastRoll(null); };

  return (
    <section aria-labelledby="sampling-title" className="lab-shell">
      <p className="lab-kicker">Lab 06 · Next-token prediction & sampling</p>
      <h3 id="sampling-title" className="font-display text-2xl font-bold text-ink">The Maybe Fan: bend it, trim it, roll it</h3>
      <p className="mt-1 max-w-2xl text-sm text-ink/70">Book 05's fan: logits [2.0, 1.6, 1.3, 0.9, 0.3, −0.5] over drifted/rocked/turned/sank/sped/sang. Temperature bends shares; top-k counts; top-p budgets; a seeded roll picks by cumulative bands. Below, the same policy drives a tiny Atlas toy paragraph loop (labelled toy table).</p>

      <div className="mt-5 grid gap-6 lg:grid-cols-2">
        <div>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block"><span className="lab-label">Temperature T = {temp.toFixed(1)}</span>
              <input type="range" min={0.3} max={2} step={0.1} value={temp} onChange={(e) => setTemp(+e.target.value)} className="atlas-range" aria-label="Temperature" /></label>
            <label className="block"><span className="lab-label">Top-k = {topK}</span>
              <input type="range" min={1} max={6} step={1} value={topK} onChange={(e) => setTopK(+e.target.value)} className="atlas-range" aria-label="Top k" /></label>
            <label className="block"><span className="lab-label">Top-p = {topP.toFixed(2)}</span>
              <input type="range" min={0.5} max={1} step={0.05} value={topP} onChange={(e) => setTopP(+e.target.value)} className="atlas-range" aria-label="Top p" /></label>
          </div>

          <ul className="mt-4 space-y-1.5" aria-label="Candidate shares">
            {FAN_WORDS.map((w, i) => {
              const kept = display.kept.has(i);
              return (
                <li key={w} className="grid grid-cols-[72px_1fr_64px] items-center gap-2 text-sm">
                  <span className={`font-mono font-bold ${kept ? "text-ink" : "text-ink/35 line-through"}`}>{w}</span>
                  <span className="h-5 overflow-hidden rounded bg-ink/8"><span className="block h-full bg-teal-deep transition-all" style={{ width: `${Math.max(1, display.base[i] * 100)}%`, opacity: kept ? 1 : 0.25 }} /></span>
                  <span className="font-mono text-right text-xs font-bold">{kept ? `${(display.base[i] * 100).toFixed(1)}%` : "trimmed"}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-xs text-ink/60">Kept mass before renormalisation: {(afterK.mass * 100).toFixed(1)}% (top-k stage). Shares shown renormalise to 100%.</p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-sm font-semibold">Seed
              <input type="number" value={seed} min={0} max={99} onChange={(e) => { setSeed(Math.max(0, Math.min(99, Math.round(+e.target.value || 0)))); resetStory(); }} className="w-20 rounded-lg border border-ink/25 bg-white px-2 py-1.5 font-mono font-bold" aria-label="Seed" />
            </label>
            <button onClick={rollOnce} className="btn-primary">Roll the fan →</button>
            {lastRoll && <span className="font-mono text-sm" aria-live="polite">u={lastRoll.u.toFixed(3)} → <strong>“{lastRoll.word}”</strong></span>}
          </div>
          <p className="mt-2 text-xs text-ink/55">Greedy = top-k 1 (always the top card, no roll needed). Try T=0.3/k=2 (cold), T=1.0 (room), T=1.8 (warm tail) — Book 05's RECIPES with seeds 3/2/15.</p>
        </div>

        <div className="rounded-xl border border-ink/15 bg-white/80 p-5">
          <p className="lab-label">Generation loop (Atlas toy table)</p>
          <p className="mt-2 min-h-16 rounded-lg bg-paper px-4 py-3 font-display text-lg leading-relaxed text-ink" aria-live="polite">
            {story.length ? story.join(" ").replace(/ \./g, ".") : "The little paper boat …"}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button onClick={generateStep} className="btn-primary">Generate one token →</button>
            <button onClick={() => { for (let i = 0; i < 8; i++) generateStep(); }} className="chip-btn">×8 steps</button>
            <button onClick={resetStory} className="chip-btn">Reset story</button>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink/60">Each step: table logits for the current word → temperature → top-k trim → seeded roll → append → feed back. Same seed + dials replay the identical story. This table is an Atlas teaching toy in the spirit of Book 05's GEN_TABLE — the original's table and generator live in `src/books/sampling/sampler.ts`.</p>
          <p className="mt-2 font-mono text-xs text-ink/50">Tokens generated: {story.length} · seed {seed} · T {temp.toFixed(1)} · k {topK}</p>
        </div>
      </div>
    </section>
  );
}
