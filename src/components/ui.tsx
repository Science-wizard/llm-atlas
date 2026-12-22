import { useState, type ReactNode } from "react";
import type { CodeBlockData, EquationData, QuizQuestion } from "../content/lessonTypes";
import { ORIGINAL_REPO } from "../content/models";

export function highlightPython(code: string): ReactNode[] {
  const lines = code.split("\n");
  return lines.map((line, li) => {
    const commentIdx = line.indexOf("#");
    const main = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
    const comment = commentIdx >= 0 ? line.slice(commentIdx) : "";
    const parts: ReactNode[] = [];
    const re = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b\d+(?:\.\d+)?(?:e-?\d+)?\b|\b(import|from|def|return|for|in|if|else|print|range|len|list|round)\b)/g;
    let last = 0; let m: RegExpExecArray | null; let k = 0;
    while ((m = re.exec(main)) !== null) {
      if (m.index > last) parts.push(main.slice(last, m.index));
      const tok = m[0];
      const cls = tok.startsWith('"') || tok.startsWith("'") ? "tok-str" : /^\d/.test(tok) ? "tok-num" : "tok-kw";
      parts.push(<span key={k++} className={cls}>{tok}</span>);
      last = m.index + tok.length;
    }
    if (last < main.length) parts.push(main.slice(last));
    return (
      <div key={li} className="flex">
        <span className="w-8 shrink-0 select-none pr-3 text-right text-paper/30">{li + 1}</span>
        <span className="whitespace-pre">{parts.length ? parts : " "}{comment && <span className="tok-com">{comment}</span>}</span>
      </div>
    );
  });
}

export function CodeFigure({ data }: { data: CodeBlockData }) {
  const [showExplain, setShowExplain] = useState(true);
  return (
    <figure className="my-5">
      <figcaption className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold uppercase tracking-wide text-ink/60">{data.title} · {data.lang}</span>
        {data.explain && <button onClick={() => setShowExplain(!showExplain)} aria-expanded={showExplain} className="chip-btn !px-3 !py-1 text-xs">{showExplain ? "Hide line-by-line notes" : "Show line-by-line notes"}</button>}
      </figcaption>
      <div className="code-block" role="region" aria-label={data.title}><pre tabIndex={0}>{highlightPython(data.code)}</pre></div>
      {data.explain && showExplain && (
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink/70">
          {data.explain.map((e, i) => <li key={i}>{e}</li>)}
        </ul>
      )}
    </figure>
  );
}

export function EquationFigure({ data }: { data: EquationData }) {
  return (
    <figure className="my-5 overflow-hidden rounded-2xl border border-ink/15 bg-white/80">
      <div className="bg-deep px-5 py-4 text-center font-mono text-base font-bold text-paper sm:text-lg">{data.formula}</div>
      <dl className="grid gap-2 px-5 py-4 sm:grid-cols-2">
        {data.symbols.map(([sym, def]) => (
          <div key={sym} className="flex gap-3 rounded-lg bg-paper px-3 py-2">
            <dt className="min-w-16 font-mono text-sm font-extrabold text-rust">{sym}</dt>
            <dd className="text-sm text-ink/80">{def}</dd>
          </div>
        ))}
      </dl>
      {data.example && <p className="border-t border-ink/10 bg-gold/12 px-5 py-3 text-sm leading-relaxed text-ink/85"><strong>Worked example.</strong> {data.example}</p>}
    </figure>
  );
}

export function QuizCard({ quiz, index }: { quiz: QuizQuestion; index: number }) {
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked !== null;
  const correct = done && !!quiz.options[picked].correct;
  return (
    <div className="rounded-2xl border border-ink/15 bg-white/85 p-5">
      <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-rust">Knowledge check {index + 1}</p>
      <p className="mt-2 font-display text-lg font-bold leading-snug text-ink" id={`quiz-${index}-q`}>{quiz.q}</p>
      <div className="mt-3 space-y-2" role="group" aria-labelledby={`quiz-${index}-q`}>
        {quiz.options.map((o, i) => {
          const isPicked = picked === i;
          const cls = !done ? "border-ink/25 bg-paper hover:border-ink/60" : o.correct ? "border-teal-deep bg-teal-deep/10" : isPicked ? "border-rust bg-rust/8" : "border-ink/15 bg-paper opacity-60";
          return (
            <button key={i} onClick={() => setPicked(i)} aria-pressed={isPicked} disabled={done && !o.correct}
              className={`block w-full rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${cls}`}>
              <span className="mr-2 font-mono text-xs font-bold text-ink/50">{String.fromCharCode(65 + i)}.</span>{o.label}
              {done && (o.correct ? <span className="ml-2 font-bold text-teal-deep">✓</span> : isPicked ? <span className="ml-2 font-bold text-rust">— nudge below</span> : null)}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {done && (
          <div className={`mt-3 rounded-xl px-4 py-3 text-sm leading-relaxed ${correct ? "bg-teal-deep/10 text-ink" : "bg-gold/15 text-ink"}`}>
            <p><strong>{correct ? "Right. " : "Not quite — here's the nudge. "}</strong>{quiz.options[picked].why}</p>
            {correct && <p className="mt-1 font-semibold">{quiz.reveal}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

export function OriginBadge({ origin }: { origin: string }) {
  const map: Record<string, [string, string]> = {
    core: ["In the original", "bg-teal-deep text-white"],
    foundation: ["Atlas foundation", "bg-gold text-ink"],
    mixed: ["Original + Atlas glue", "bg-ink text-paper"],
  };
  const [label, cls] = map[origin] ?? map.mixed;
  return <span className={`inline-block rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wide ${cls}`}>{label}</span>;
}

export function RepoFileLink({ path, label }: { path: string; label?: string }) {
  return (
    <a href={`${ORIGINAL_REPO}/blob/main/${path}`} target="_blank" rel="noreferrer"
      className="group inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-teal-deep underline decoration-teal-deep/40 underline-offset-4 hover:decoration-teal-deep">
      <span aria-hidden>↗</span>{label ?? path}
    </a>
  );
}

export function LossSpark({ points, color, width = 260, height = 64, label }: { points: { step: number; loss: number }[]; color: string; width?: number; height?: number; label: string }) {
  const maxStep = Math.max(...points.map((p) => p.step), 1);
  const maxLoss = 5.8;
  const path = points.map((p, i) => {
    const x = 6 + (p.step / maxStep) * (width - 12);
    const y = height - 8 - (p.loss / maxLoss) * (height - 16);
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label={label}>
      <line x1="6" y1={height - 8} x2={width - 6} y2={height - 8} stroke="#14181d22" />
      <line x1="6" y1="10" x2={width - 6} y2="10" stroke="#14181d11" strokeDasharray="3 4" />
      <path d={path} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx={6 + (points[points.length - 1].step / maxStep) * (width - 12)} cy={height - 8 - (points[points.length - 1].loss / maxLoss) * (height - 16)} r="3.5" fill={color} stroke="#fff" strokeWidth="1.5" />
      <text x="8" y="12" fontSize="9" fill="#14181d99" fontWeight="700">loss 5.5</text>
    </svg>
  );
}
