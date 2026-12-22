import { useMemo, useState } from "react";
import { REPO_MAP, type Origin } from "../content/repoMap";
import { ORIGINAL_REPO, ORIGINAL_SITE, originalFile } from "../content/models";

const FILTERS: { id: Origin | "all"; label: string }[] = [
  { id: "all", label: "All concepts" },
  { id: "core", label: "In the original" },
  { id: "foundation", label: "Atlas supplementary" },
  { id: "extends", label: "Extensions" },
];

export default function RepoPage() {
  const [filter, setFilter] = useState<Origin | "all">("all");
  const [query, setQuery] = useState("");
  const rows = useMemo(() => REPO_MAP.filter((r) => {
    if (filter !== "all" && r.origin !== filter) return false;
    const q = query.trim().toLowerCase();
    return !q || r.concept.toLowerCase().includes(q) || r.paths.join(" ").toLowerCase().includes(q) || r.atlasModule.toLowerCase().includes(q);
  }), [filter, query]);

  return (
    <main className="paper-grid bg-paper page-in">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <p className="lab-kicker">Explore the original implementation</p>
        <h1 tabIndex={-1} id="repo-title" className="mt-2 font-display text-5xl font-extrabold text-ink">From explanation to the exact file</h1>
        <p className="mt-3 max-w-3xl text-lg text-ink/75">
          The most important architectural rule of this atlas: <strong>theory here, implementation there</strong> — linked, never duplicated or fabricated.
          Every path below was verified in the LLMsExplained clone. Rows marked <em>Atlas foundation</em> are primers the original deliberately assumes;
          Atlas teaches them first and says so.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href={ORIGINAL_REPO} target="_blank" rel="noreferrer" className="btn-primary">LLMsExplained on GitHub ↗</a>
          <a href={ORIGINAL_SITE} target="_blank" rel="noreferrer" className="chip-btn">Original live site ↗</a>
          <label className="ml-auto flex items-center gap-2 text-sm font-semibold">
            Search files/concepts
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g. sampler, RoPE, lab" className="w-56 rounded-full border border-ink/25 bg-white px-4 py-2 font-normal focus:outline-none focus:ring-2 focus:ring-gold" />
          </label>
        </div>

        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by origin">
          {FILTERS.map((f) => (
            <button key={f.id} onClick={() => setFilter(f.id)} aria-pressed={filter === f.id} className={`chip-btn ${filter === f.id ? "chip-btn-active" : ""}`}>{f.label} ({f.id === "all" ? REPO_MAP.length : REPO_MAP.filter((r) => r.origin === f.id).length})</button>
          ))}
        </div>

        {/* Architecture diagram */}
        <section aria-labelledby="arch-title" className="mt-8 rounded-2xl bg-deep p-6 text-paper">
          <h2 id="arch-title" className="font-mono text-xs font-bold uppercase tracking-widest text-gold">Repository anatomy (verified)</h2>
          <div className="mt-4 grid gap-3 font-mono text-sm sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["src/lib/", "attention.ts · model.ts\nroute · progress · rough", "#e8b44a"],
              ["src/books/", "FieldBook shell · Books 02–07\ntraining/ sampling/ block/", "#0e7c6b"],
              ["src/<course>/ + src/content/", "6 courses · data canons\nlab/tinyRun.json + tests", "#f6f1e7"],
              ["scripts/", "tiny_*_lab.py ×6 (NumPy only)\nmanual backprop + AdamW", "#c2432b"],
            ].map(([t, b, c]) => (
              <div key={t} className="rounded-xl border border-paper/20 p-4">
                <p className="font-bold" style={{ color: c }}>{t}</p>
                <p className="mt-2 whitespace-pre-line text-paper/75">{b}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-paper/60">Stack: React 19 · TypeScript · Vite 7 · Tailwind v4 · Rough.js · Vitest — single-file <span className="font-mono">docs/index.html</span> via vite-plugin-singlefile. Atlas uses the same deploy shape (main/docs) without copying the hand-drawn art system.</p>
        </section>

        <section aria-labelledby="map-title" className="mt-10">
          <h2 id="map-title" className="font-display text-3xl font-extrabold text-ink">Concept → file map <span className="font-mono text-base font-bold text-ink/50">({rows.length} rows)</span></h2>
          <div className="mt-4 space-y-3">
            {rows.map((r) => (
              <article key={r.concept + r.atlasModule} className="rounded-2xl border border-ink/15 bg-white/85 p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-xl font-bold text-ink">{r.concept}</h3>
                  <span className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide ${r.origin === "core" ? "bg-teal-deep text-white" : r.origin === "foundation" ? "bg-gold text-ink" : "bg-ink text-paper"}`}>{r.originLabel}</span>
                  <span className="ml-auto font-mono text-xs font-bold text-ink/50">{r.atlasModule}</span>
                </div>
                <p className="mt-2 leading-relaxed text-ink/80">{r.note}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {r.paths.map((p) => (
                    <li key={p}>
                      <a href={originalFile(p)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-teal-deep/30 bg-teal-deep/5 px-3 py-1 font-mono text-xs font-semibold text-teal-deep hover:bg-teal-deep/12">
                        <span aria-hidden>↗</span>{p}
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
            {rows.length === 0 && <p className="rounded-xl bg-parchment p-6 text-ink/70">No rows match — clear the search or pick “All concepts”.</p>}
          </div>
        </section>

        <section className="mt-10 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border-2 border-ink bg-white/80 p-6">
            <h2 className="font-display text-2xl font-bold text-ink">Division of labour</h2>
            <dl className="mt-3 space-y-2 text-ink/85">
              <div><dt className="font-bold">Original repository owns</dt><dd>Implementation &amp; experiments: six NumPy labs, saved runs, drawn scenes, tests, canons.</dd></div>
              <div><dt className="font-bold">LLM Atlas owns</dt><dd>Understanding: prerequisites, visualisations, playgrounds, knowledge graph, progress, this map.</dd></div>
            </dl>
          </article>
          <article className="rounded-2xl bg-parchment p-6">
            <h2 className="font-display text-2xl font-bold text-ink">Rerun the labs yourself</h2>
            <pre className="mt-3 overflow-x-auto rounded-xl bg-deep p-4 font-mono text-[13px] leading-relaxed text-paper/90">{`npm install && npm run dev   # original site (localhost:5173)
npm test                    # original Vitest suite
python3 scripts/tiny_gpt2_lab.py   # ~25s CPU, writes tinyRun.json
python3 scripts/tiny_llama_lab.py  # …and bert/mixtral/qwen/gemma`}</pre>
            <p className="mt-2 text-sm text-ink/65">Analysis behind this page: <span className="font-mono font-semibold">REPOSITORY_ANALYSIS.md</span> in this repo (Phase 1 deliverable).</p>
          </article>
        </section>
      </div>
    </main>
  );
}
