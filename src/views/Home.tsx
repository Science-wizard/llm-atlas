import { MODULES } from "../content/curriculum";
import { ALL_LESSONS, lessonHref } from "../content/lessons";
import { MODELS, ORIGINAL_REPO, ORIGINAL_SITE, fmtLabel } from "../content/homeData";
import { LossSpark } from "../components/ui";
import AttentionPlayground from "../components/playgrounds/AttentionPlayground";
import { useProgress } from "../lib/progress";

export default function Home() {
  const progress = useProgress();
  const done = progress.visited.length;
  const total = ALL_LESSONS.length;
  const lastHash = progress.last;
  const lastLesson = lastHash ? ALL_LESSONS.find((l) => l.id === lastHash.replace("#/lesson/", "")) : undefined;

  return (
    <main className="page-in">
      {/* HERO */}
      <section className="contour-bg bg-deep text-paper">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-14 sm:px-8 sm:pt-20">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-gold">LLM Atlas · Inside the Intelligence</p>
          <h1 id="home-title" tabIndex={-1} className="mt-4 max-w-3xl font-display text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
            Understand how<br />intelligence <span className="text-gold">is built.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-paper/80">
            Don't just use intelligence. Understand how it is engineered — the mathematics, code and architecture
            behind large language models, from your first neuron to rebuilding GPT-2, Llama 3, BERT, Mixtral,
            Qwen 2.5 and Gemma 2 in Python + NumPy.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={lessonHref(ALL_LESSONS[0].id)} className="btn-gold">Start learning →</a>
            <a href="#/graph" className="rounded-full border-2 border-paper/40 px-6 py-3 font-bold text-paper transition hover:border-paper hover:bg-paper/10">Explore the architecture ⤢</a>
          </div>
          <dl className="mt-12 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              ["11", "modules, zero → builder"],
              ["44", "lessons with checks"],
              ["7", "live playgrounds"],
              ["6", "real lab rebuilds"],
            ].map(([n, l]) => (
              <div key={l} className="border-l-2 border-gold/60 pl-3">
                <dd className="font-display text-3xl font-extrabold text-paper">{n}</dd>
                <dt className="mt-1 text-xs font-semibold uppercase tracking-wide text-paper/60">{l}</dt>
              </div>
            ))}
          </dl>
          <svg viewBox="0 0 1200 90" className="mt-10 w-full opacity-70" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <path key={i} d={`M0 ${20 + i * 16} C 200 ${4 + i * 16}, 420 ${44 + i * 16}, 620 ${18 + i * 16} S 1020 ${30 + i * 16}, 1200 ${14 + i * 16}`} fill="none" stroke="#e8b44a" strokeOpacity={0.12 + i * 0.06} strokeWidth="1.5" />
            ))}
            <circle cx="620" cy="28" r="5" fill="#e8b44a" />
            <text x="632" y="24" fill="#f6f1e7" fontSize="12" fontWeight="700">you are here: the next token</text>
          </svg>
        </div>
      </section>

      {/* CONTINUE */}
      {(done > 0 || lastLesson) && (
        <section className="border-b border-ink/10 bg-parchment">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 py-3 sm:px-8">
            <span className="font-mono text-xs font-bold uppercase tracking-wide text-ink/60">Continue where you left off</span>
            {lastLesson ? <a href={lessonHref(lastLesson.id)} className="font-semibold text-teal-deep underline underline-offset-4">{lastLesson.coord} · {lastLesson.title} →</a> : <span className="text-sm text-ink/60">{done} lessons visited</span>}
            <span className="ml-auto font-mono text-xs font-bold text-ink/60">{done}/{total} lessons · {Math.round((done / total) * 100)}%</span>
          </div>
          <div className="h-1.5 bg-ink/10"><div className="h-full bg-gold transition-all" style={{ width: `${(done / total) * 100}%` }} /></div>
        </section>
      )}

      <div className="paper-grid bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          {/* PHILOSOPHY */}
          <section aria-labelledby="phil-title">
            <p className="lab-kicker">How this atlas teaches</p>
            <h2 id="phil-title" className="mt-2 font-display text-4xl font-extrabold text-ink">Why before how. Always connected.</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                ["First principles", "Never meet an equation before the problem it solves. Attention arrives only after you feel why “it” needs the cat — and why compression bottlenecks fail.", "01.01 → 06.01"],
                ["Zero to mastery", "Every subject climbs: intuition → definition → why → how → mathematics → picture → numbers → Python → connections → check. No assumed prerequisites, no skipped rungs.", "Module 02 → 04 → 06"],
                ["Connected knowledge", "Linear algebra → tensors → neurons → embeddings → attention → transformers → training → inference. The knowledge graph is the syllabus — click any node to travel its prerequisites.", "See the graph →"],
              ].map(([t, b, foot]) => (
                <article key={t} className="border-t-4 border-ink bg-white/70 p-6 shadow-sm">
                  <h3 className="font-display text-2xl font-bold text-ink">{t}</h3>
                  <p className="mt-3 leading-relaxed text-ink/80">{b}</p>
                  <p className="mt-4 font-mono text-xs font-bold text-rust">{foot}</p>
                </article>
              ))}
            </div>
          </section>

          {/* LIVE ATTENTION */}
          <section aria-labelledby="live-attn-title" className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="lab-kicker">Try it now — real maths, right here</p>
                <h2 id="live-attn-title" className="mt-2 font-display text-4xl font-extrabold text-ink">Attention, played with your hands</h2>
              </div>
              <a href={lessonHref("attn-qkv-scaled")} className="font-bold text-teal-deep underline underline-offset-4">Lesson 06.02 in full →</a>
            </div>
            <p className="mt-2 max-w-2xl text-ink/70">This is the original project's toy sentence and score matrix, replayed live. Pick “it”, watch softmax hand 57.1% of its looking to “cat”. That small miracle, understood, unlocks everything after it.</p>
            <div className="mt-5"><AttentionPlayground compact /></div>
          </section>

          {/* ROADMAP */}
          <section aria-labelledby="roadmap-title" className="mt-20">
            <p className="lab-kicker">The learning roadmap</p>
            <h2 id="roadmap-title" className="mt-2 font-display text-4xl font-extrabold text-ink">Eleven territories, one route north</h2>
            <p className="mt-2 max-w-2xl text-ink/70">Read in order for the full climb, or jump by prerequisite from the <a className="font-bold text-teal-deep underline" href="#/graph">knowledge graph</a>. Badges mark what's in Abhinav's original repository vs Atlas foundations — never blurred.</p>
            <ol className="mt-8 divide-y divide-ink/12 border-y-2 border-ink">
              {MODULES.map((m, i) => {
                const lessons = ALL_LESSONS.filter((l) => l.moduleId === m.id);
                const visitedIn = progress.visited.filter((v) => lessons.some((l) => `#/lesson/${l.id}` === v)).length;
                return (
                  <li key={m.id} className="group grid gap-3 py-5 sm:grid-cols-[84px_1fr_auto] sm:items-center sm:gap-6">
                    <span className="flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full font-display text-lg font-extrabold text-white" style={{ background: m.color }}>{m.no}</span>
                      <span className="font-mono text-xs text-ink/45 sm:hidden">{String(i + 1).padStart(2, "0")} / 11</span>
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold leading-tight text-ink">
                        <a href={lessonHref(lessons[0].id)} className="hover:underline decoration-gold decoration-4 underline-offset-4">{m.title}</a>
                      </h3>
                      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink/70"><em className="font-semibold not-italic text-ink">“{m.question}”</em> — {m.promise}</p>
                      <p className="mt-2 flex flex-wrap gap-2">
                        <span className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-white" style={{ background: m.color }}>{m.originLabel}</span>
                        {lessons.map((l) => <a key={l.id} href={lessonHref(l.id)} className="rounded-full border border-ink/20 bg-white/70 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink/70 hover:border-ink/50">{l.coord} {l.title.split(":")[0].slice(0, 28)}</a>)}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-bold text-ink/60">{visitedIn}/{lessons.length} ✓</span>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* SIX REBUILDS STRIP */}
          <section aria-labelledby="rebuilds-title" className="mt-20">
            <p className="lab-kicker">Building LLM, mapped</p>
            <h2 id="rebuilds-title" className="mt-2 font-display text-4xl font-extrabold text-ink">Six models rebuilt from scratch — loss curves are saved runs</h2>
            <p className="mt-2 max-w-2xl text-ink/70">Each spark below is sampled from the original's <span className="font-mono text-sm">tinyRun.json</span> lab output (700–1,500 CPU steps, Python + NumPy only). Full census on the <a href="#/models" className="font-bold text-teal-deep underline">Models page</a>.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {MODELS.map((m) => (
                <a key={m.id} href="#/models" className="group rounded-2xl border border-ink/15 bg-white/80 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-ink/50">Course {m.no}</span>
                    <span className="h-3 w-3 rounded-full" style={{ background: m.color }} aria-hidden />
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-ink">{m.name}</h3>
                  <p className="text-sm text-ink/65">{m.tagline}</p>
                  <div className="mt-3"><LossSpark points={m.lossCurve} color={m.color} label={`${m.name} lab loss from ${m.lossStart.toFixed(2)} to ${m.lossEnd.toFixed(3)}`} /></div>
                  <p className="font-mono text-xs font-bold text-ink/70">{m.labSteps} steps · {m.lossStart.toFixed(3)} → {m.lossEnd.toFixed(3)}</p>
                  <p className="mt-1 truncate font-mono text-xs text-ink/55">“{m.prompt.trim()}” → “{m.topToken.trim()}”</p>
                </a>
              ))}
            </div>
          </section>

          {/* LABS TEASER + REPO */}
          <section className="mt-20 grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl bg-deep p-7 text-paper">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-gold">Seven playgrounds</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold">See concepts happen,<br />don't just read them</h2>
              <ul className="mt-4 space-y-2 text-paper/80">
                {["Matrix multiplication — every cell a dot product", "Neuron — weights, bias, bends, saturation", "Tokeniser — four cuts of your sentence", "Attention spotlight — the toy matrix, live", "Transformer explorer — click each station", "Sampling fan — temperature, top-k/p, seeds", "Training valley — η timid, Goldilocks, reckless"].map((s) => <li key={s} className="flex gap-2"><span className="text-gold" aria-hidden>▸</span>{s}</li>)}
              </ul>
              <a href="#/labs" className="btn-gold mt-6 inline-block">Open the labs →</a>
            </article>
            <article className="rounded-2xl border-2 border-ink bg-white/80 p-7">
              <p className="lab-kicker">Explore the original implementation</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-ink">Every claim points home</h2>
              <p className="mt-3 leading-relaxed text-ink/80">
                LLM Atlas explains; <strong>LLMsExplained</strong> implements. Each lesson links the exact file —
                <span className="font-mono text-sm"> src/lib/attention.ts</span>, <span className="font-mono text-sm">scripts/tiny_gpt2_lab.py</span>,
                curricula, saved lab JSON — and labels Atlas-only foundations as supplementary. No fabricated paths, ever.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href="#/repo" className="btn-primary">Repo explorer →</a>
                <a href={ORIGINAL_SITE} target="_blank" rel="noreferrer" className="chip-btn">Original live site ↗</a>
                <a href={ORIGINAL_REPO} target="_blank" rel="noreferrer" className="chip-btn">GitHub repo ↗</a>
              </div>
              <p className="mt-4 text-sm text-ink/60">By Abhinav Prabhakar · MIT · Field Notes (7 books, 56 chapters) + Building LLM (6 courses, 144 chapters). Atlas is a companion, not a copy.</p>
            </article>
          </section>

          {/* GRAPH TEASER */}
          <section aria-labelledby="graph-title" className="mt-20 rounded-2xl border border-ink/15 bg-white/70 p-7">
            <p className="lab-kicker">Knowledge graph</p>
            <h2 id="graph-title" className="mt-2 font-display text-3xl font-extrabold text-ink">Linear algebra → … → inference, as one travelled route</h2>
            <p className="mt-2 max-w-2xl text-ink/75">Studying attention? Trace backwards: Q·K needs dot products (02.02), which need shapes (02.01), which need… The graph page draws every prerequisite edge and jumps to the lesson.</p>
            <a href="#/graph" className="btn-primary mt-5 inline-block">Open the knowledge graph →</a>
          </section>
        </div>
      </div>
    </main>
  );
}
