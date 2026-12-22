import { useState } from "react";
import { MODELS, ORIGINAL_SITE, originalCourse, type RebuildModel } from "../content/models";
import { fmt as fmtNum } from "../lib/math";
import { LossSpark, RepoFileLink } from "../components/ui";

function fmtCount(n: number): string {
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  return fmtNum(n);
}

function ModelDetail({ m }: { m: RebuildModel }) {
  return (
    <article className="rounded-2xl border border-ink/15 bg-white/85 p-6" aria-labelledby={`model-${m.id}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-bold" style={{ color: m.color }}>COURSE {m.no} · BUILDING LLM</p>
          <h3 id={`model-${m.id}`} className="mt-1 font-display text-4xl font-extrabold text-ink">Rebuilding {m.name}</h3>
          <p className="font-display text-lg italic text-ink/65">{m.tagline} — {m.keyIdea}</p>
        </div>
        <div className="flex gap-2">
          <a href={originalCourse(m.courseHash)} target="_blank" rel="noreferrer" className="btn-primary !px-4 !py-2 text-sm">Original course ↗</a>
          <a href={`${ORIGINAL_SITE}${m.courseHash}`} onClick={(e) => e.preventDefault()} className="chip-btn hidden" aria-hidden tabIndex={-1}>.</a>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="lab-label">Saved lab run · {m.labScript}</p>
          <div className="mt-2 rounded-xl border border-ink/12 bg-paper p-4">
            <LossSpark points={m.lossCurve} color={m.color} width={420} height={110} label={`${m.name} loss curve from ${m.lossStart} to ${m.lossEnd} over ${m.labSteps} steps`} />
            <p className="font-mono text-sm font-bold text-ink">{m.labSteps} steps · {m.lossStart.toFixed(6)} → {m.lossEnd.toFixed(6)} <span className="font-normal text-ink/55">(−{(m.lossStart - m.lossEnd).toFixed(3)} nats)</span></p>
            <p className="mt-1 font-mono text-xs text-ink/60">prompt “{m.prompt}” → top “{m.topToken}”</p>
          </div>
          <p className="mt-3 leading-relaxed text-ink/85">{m.changed}</p>
          <p className="mt-3 text-sm text-ink/65">Train it yourself: <span className="font-mono font-bold text-ink">python3 {m.labScript}</span> in the original repo (NumPy only, CPU).</p>
          <p className="mt-2"><RepoFileLink path={m.labScript} label={m.labScript} /></p>
        </div>
        <dl className="space-y-2.5">
          {[
            ["Tiny lab model", m.tinyLabel],
            ["Full scale-up", `${m.fullLabel} · ${fmtNum(m.fullParams)} params (${fmtCount(m.fullParams)})`],
            ["Vocabulary", m.vocab],
            ["Attention", m.attention],
            ["Feed-forward", m.ffn],
            ["Norm", m.norm],
            ["Head", m.head],
            ["Position", m.position],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[120px_1fr] gap-3 rounded-lg bg-paper px-3 py-2">
              <dt className="font-mono text-xs font-bold uppercase tracking-wide text-ink/55">{k}</dt>
              <dd className="text-sm font-semibold text-ink/90">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

export default function ModelsPage() {
  const [activeId, setActiveId] = useState("gpt2");
  const active = MODELS.find((m) => m.id === activeId)!;
  const maxLog = Math.log10(Math.max(...MODELS.map((m) => m.fullParams)));

  return (
    <main className="paper-grid bg-paper page-in">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <p className="lab-kicker">Building LLM · the workshop companion</p>
        <h1 tabIndex={-1} id="models-title" className="mt-2 font-display text-5xl font-extrabold text-ink">Six rebuilds, one ruler</h1>
        <p className="mt-3 max-w-3xl text-lg text-ink/75">GPT-2 → Llama 3 → BERT → Mixtral → Qwen 2.5 → Gemma 2. Same one-job shell, six dial-settings, six saved training runs. Counts and curves are the original's <span className="font-mono text-sm">data.ts</span> canons and <span className="font-mono text-sm">tinyRun.json</span> outputs — sampled, never invented.</p>

        {/* Log ruler */}
        <section aria-labelledby="ruler-title" className="mt-8 rounded-2xl bg-deep p-6 text-paper">
          <h2 id="ruler-title" className="font-mono text-xs font-bold uppercase tracking-widest text-gold">Parameter ruler (log scale) — tiny labs to full models</h2>
          <div className="mt-5 space-y-4">
            {MODELS.map((m) => {
              const tinyPct = (Math.log10(m.tinyParams) / maxLog) * 100;
              const fullPct = (Math.log10(m.fullParams) / maxLog) * 100;
              return (
                <button key={m.id} onClick={() => setActiveId(m.id)} aria-pressed={activeId === m.id} className="block w-full text-left">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-lg font-bold">{m.no} {m.name}</span>
                    <span className="font-mono text-xs text-paper/60">tiny {fmtNum(m.tinyParams)} · full {fmtCount(m.fullParams)}</span>
                  </span>
                  <span className="relative mt-1 block h-5 rounded-full bg-paper/12">
                    <span className="absolute top-0 h-full rounded-full" style={{ left: 0, width: `${fullPct}%`, background: `${m.color}99` }} />
                    <span className="absolute top-0 h-full rounded-full border-r-4 border-gold" style={{ left: 0, width: `${Math.max(2, tinyPct)}%`, background: m.color }} title={`Tiny: ${m.tinyParams}`} />
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-paper/55">Solid = tiny lab model (~10⁵). Faint extension = full reference (to 72,706,203,648 for Qwen2.5-72B in-course; 7B shown as headline). Mixtral full bar is installed params; active is 12,879,925,248.</p>
        </section>

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Choose a model">
          {MODELS.map((m) => (
            <button key={m.id} role="tab" aria-selected={activeId === m.id} onClick={() => setActiveId(m.id)}
              className={`chip-btn ${activeId === m.id ? "chip-btn-active" : ""}`} style={activeId === m.id ? { background: m.color, borderColor: m.color } : undefined}>
              {m.no} · {m.name}
            </button>
          ))}
        </div>

        <div className="mt-6"><ModelDetail key={active.id} m={active} /></div>

        {/* Comparison table */}
        <section aria-labelledby="compare-title" className="mt-12">
          <h2 id="compare-title" className="font-display text-3xl font-extrabold text-ink">All six, side by side</h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-ink/15 bg-white/85">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead className="bg-deep text-paper">
                <tr>{["Model", "Tiny params", "Full params", "Attention", "FFN / Norm / Head", "Lab loss"].map((h) => <th key={h} scope="col" className="px-4 py-3 font-mono text-xs uppercase tracking-wide">{h}</th>)}</tr>
              </thead>
              <tbody>
                {MODELS.map((m) => (
                  <tr key={m.id} className={`border-t border-ink/10 ${m.id === activeId ? "bg-gold/12" : ""}`}>
                    <th scope="row" className="px-4 py-3">
                      <button onClick={() => setActiveId(m.id)} className="font-display text-base font-bold text-ink underline decoration-gold decoration-2 underline-offset-4">{m.no} {m.name}</button>
                      <span className="block text-xs font-normal text-ink/55">{m.tagline}</span>
                    </th>
                    <td className="px-4 py-3 font-mono font-bold">{fmtNum(m.tinyParams)}</td>
                    <td className="px-4 py-3 font-mono">{fmtNum(m.fullParams)}</td>
                    <td className="px-4 py-3 text-ink/80">{m.attention}</td>
                    <td className="px-4 py-3 text-ink/80">{m.ffn} · {m.norm} · {m.head}</td>
                    <td className="px-4 py-3 font-mono whitespace-nowrap">{m.lossStart.toFixed(3)}→{m.lossEnd.toFixed(3)}<span className="block text-xs text-ink/50">{m.labSteps} steps</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-ink/60">Sources: <RepoFileLink path="src/content/seriesChanges.ts" label="src/content/seriesChanges.ts" /> bridges + per-course <span className="font-mono">data.ts</span> canons. Open any course at <a href={ORIGINAL_SITE} target="_blank" rel="noreferrer" className="font-bold text-teal-deep underline">the original live site ↗</a> (hashes <span className="font-mono">#gpt2/1/0</span> … <span className="font-mono">#gemma/1/0</span>).</p>
        </section>
      </div>
    </main>
  );
}
