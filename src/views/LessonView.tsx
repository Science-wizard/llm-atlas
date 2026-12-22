import { useEffect, useRef, type ComponentType } from "react";
import { MODULES, moduleById } from "../content/curriculum";
import { adjacent, lessonById, lessonHref, lessonsForModule, ALL_LESSONS } from "../content/lessons";
import { CodeFigure, EquationFigure, OriginBadge, QuizCard, RepoFileLink } from "../components/ui";
import { markVisited, useProgress } from "../lib/progress";
import MatrixPlayground from "../components/playgrounds/MatrixPlayground";
import NeuralPlayground from "../components/playgrounds/NeuralPlayground";
import TokenizerPlayground from "../components/playgrounds/TokenizerPlayground";
import AttentionPlayground from "../components/playgrounds/AttentionPlayground";
import TransformerExplorer from "../components/playgrounds/TransformerExplorer";
import SamplingPlayground from "../components/playgrounds/SamplingPlayground";
import TrainingPlayground from "../components/playgrounds/TrainingPlayground";

const LAB_COMPONENTS: Record<string, ComponentType<{ compact?: boolean }>> = {
  matrix: MatrixPlayground,
  neural: NeuralPlayground,
  tokenizer: TokenizerPlayground,
  attention: AttentionPlayground,
  transformer: TransformerExplorer,
  sampling: SamplingPlayground,
  training: TrainingPlayground,
};

export function labFor(id: string) { return LAB_COMPONENTS[id]; }

export default function LessonView({ lessonId }: { lessonId: string }) {
  const lesson = lessonById(lessonId) ?? ALL_LESSONS[0];
  const mod = moduleById(lesson.moduleId);
  const { prev, next } = adjacent(lesson.id);
  const progress = useProgress();
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const Lab = lesson.playground ? LAB_COMPONENTS[lesson.playground] : undefined;

  useEffect(() => {
    markVisited(`#/lesson/${lesson.id}`);
    document.title = `${lesson.coord} ${lesson.title} · LLM Atlas`;
    h1Ref.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [lesson.id, lesson.coord, lesson.title]);

  const moduleLessons = lessonsForModule(mod.id);

  return (
    <div className="paper-grid flex flex-col bg-paper lg:block">
      <aside aria-label="Curriculum" className="order-2 border-t border-ink/15 bg-parchment lg:fixed lg:inset-y-0 lg:left-0 lg:order-none lg:w-80 lg:overflow-y-auto lg:border-b-0 lg:border-r lg:border-t-0 lg:pt-[76px]">
        <div className="p-4 lg:p-5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink/50">Curriculum · {progress.visited.length}/{ALL_LESSONS.length} visited</p>
          <div className="mt-2 h-2 rounded-full bg-ink/10" role="img" aria-label={`${progress.visited.length} of ${ALL_LESSONS.length} lessons visited`}>
            <div className="h-full rounded-full bg-gold" style={{ width: `${(progress.visited.length / ALL_LESSONS.length) * 100}%` }} />
          </div>
          <nav className="mt-4 space-y-4">
            {MODULES.map((m) => (
              <div key={m.id}>
                <p className="flex items-center gap-2 font-display text-sm font-extrabold text-ink">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold text-white" style={{ background: m.color }}>{m.no}</span>
                  {m.short}
                </p>
                <ul className="mt-1.5 space-y-0.5 pl-8">
                  {lessonsForModule(m.id).map((l) => {
                    const visited = progress.visited.includes(`#/lesson/${l.id}`);
                    const active = l.id === lesson.id;
                    return (
                      <li key={l.id}>
                        <a href={lessonHref(l.id)} aria-current={active ? "page" : undefined}
                          className={`block rounded-lg px-2 py-1.5 text-[13px] leading-snug ${active ? "bg-ink font-bold text-paper" : "text-ink/75 hover:bg-ink/8 hover:text-ink"}`}>
                          <span className="font-mono text-[11px] opacity-70">{l.coord}</span> {l.title} {visited && !active && <span className="text-teal-deep" aria-label="visited">✓</span>}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </aside>

      <article className="page-in order-1 mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 lg:ml-80 lg:mr-auto lg:order-none">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold text-ink/55">
          <a href="#/" className="hover:text-ink">LLM Atlas</a><span aria-hidden>/</span>
          <span style={{ color: mod.color }}>Module {mod.no} · {mod.title}</span>
        </nav>

        <header className="mt-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm font-extrabold" style={{ color: mod.color }}>{lesson.coord}</span>
            <OriginBadge origin={lesson.origin} />
            <span className="font-mono text-xs text-ink/50">≈ {lesson.minutes} min</span>
          </div>
          <h1 ref={h1Ref} tabIndex={-1} className="mt-3 font-display text-4xl font-extrabold leading-[1.08] text-ink outline-none sm:text-5xl">{lesson.title}</h1>
          <p className="mt-3 font-display text-xl italic text-ink/70">{lesson.subtitle}</p>
        </header>

        <section aria-labelledby="objectives-title" className="mt-7 rounded-2xl bg-deep p-6 text-paper">
          <h2 id="objectives-title" className="font-mono text-xs font-bold uppercase tracking-widest text-gold">By the end you can</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-gold">
            {lesson.objectives.map((o) => <li key={o} className="leading-relaxed text-paper/90">{o}</li>)}
          </ul>
        </section>

        <section aria-labelledby="why-title" className="mt-8 rounded-2xl border-l-8 bg-gold/15 p-6" style={{ borderLeftColor: mod.color }}>
          <h2 id="why-title" className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">Why this exists — the problem first</h2>
          <p className="mt-2 text-lg leading-relaxed text-ink">{lesson.why}</p>
        </section>

        <div className="mt-8 space-y-10">
          {lesson.sections.map((s, i) => (
            <section key={i} aria-labelledby={`sec-${lesson.id}-${i}`}>
              <h2 id={`sec-${lesson.id}-${i}`} className="flex items-baseline gap-3 font-display text-3xl font-bold text-ink">
                <span className="font-mono text-sm font-bold" style={{ color: mod.color }}>{String(i + 1).padStart(2, "0")}</span>
                {s.heading}
              </h2>
              {s.body.map((p, j) => <p key={j} className="mt-3 text-[17px] leading-relaxed text-ink/88">{p}</p>)}
              {s.bullets && <ul className="mt-4 space-y-2">{s.bullets.map((b) => <li key={b} className="flex gap-3 rounded-xl bg-white/70 px-4 py-3 leading-relaxed text-ink/85"><span className="mt-0.5 shrink-0" style={{ color: mod.color }} aria-hidden>▸</span><span>{b}</span></li>)}</ul>}
              {s.equation && <EquationFigure data={s.equation} />}
              {s.code && <CodeFigure data={s.code} />}
            </section>
          ))}
        </div>

        {Lab && (
          <section aria-labelledby="lesson-lab-title" className="mt-12">
            <h2 id="lesson-lab-title" className="font-display text-3xl font-extrabold text-ink">Play it: feel the concept</h2>
            <p className="mt-1 text-ink/65">This lab runs the exact arithmetic of this lesson. <a href="#/labs" className="font-bold text-teal-deep underline">All seven labs →</a></p>
            <div className="mt-4 [&>*]:p-5"><Lab /></div>
          </section>
        )}

        <section aria-labelledby="repo-title" className="mt-12 rounded-2xl border-2 border-ink bg-white/80 p-6">
          <p className="lab-kicker">Explore the original implementation</p>
          <h2 id="repo-title" className="mt-1 font-display text-2xl font-bold text-ink">Where this lives in LLMsExplained</h2>
          <ul className="mt-3 space-y-2.5">
            {lesson.repoLinks.map((r) => (
              <li key={r.path} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <RepoFileLink path={r.path} label={r.label} />
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink/60">Links open the original files on GitHub (Abhinav-Prabhakar/LLMsExplained). Atlas explains; the original implements. See the <a href="#/repo" className="font-bold text-teal-deep underline">full repo map</a>.</p>
        </section>

        <section aria-labelledby="takeaways-title" className="mt-10">
          <h2 id="takeaways-title" className="font-display text-3xl font-extrabold text-ink">Key takeaways</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {lesson.takeaways.map((t, i) => (
              <li key={t} className="rounded-2xl p-5 text-paper" style={{ background: i === 1 ? mod.color : "#14181d" }}>
                <span className="font-mono text-xs font-bold text-gold">0{i + 1}</span>
                <p className="mt-2 leading-relaxed">{t}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="connections-title" className="mt-10">
          <h2 id="connections-title" className="font-display text-2xl font-bold text-ink">Connections</h2>
          <ul className="mt-3 space-y-2">
            {lesson.connections.map((c) => <li key={c} className="rounded-xl bg-parchment px-4 py-3 text-ink/85">↗ {c}</li>)}
          </ul>
        </section>

        <section aria-labelledby="quiz-title" className="mt-12">
          <h2 id="quiz-title" className="font-display text-3xl font-extrabold text-ink">Check yourself</h2>
          <p className="mt-1 text-ink/65">Predict first. Wrong answers get a nudge, never a red cross — Atlas keeps the original's manners.</p>
          <div className="mt-5 space-y-4">
            {lesson.quiz.map((q, i) => <QuizCard key={i} quiz={q} index={i} />)}
          </div>
        </section>

        <nav aria-label="Lesson navigation" className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink/15 pt-6">
          {prev ? <a href={lessonHref(prev.id)} className="chip-btn">← {prev.coord} {prev.title.slice(0, 42)}…</a> : <span className="chip-btn opacity-40">← Start of atlas</span>}
          <span className="font-mono text-xs font-bold text-ink/50">Module {mod.no} · {moduleLessons.findIndex((l) => l.id === lesson.id) + 1} of {moduleLessons.length}</span>
          {next ? <a href={lessonHref(next.id)} className="btn-primary">Next: {next.coord} {next.title.slice(0, 42)}… →</a> : <a href="#/models" className="btn-primary">Finish — see the six models →</a>}
        </nav>
      </article>
    </div>
  );
}
