import { useMemo, useState } from "react";
import { GRAPH_EDGES, GRAPH_NODES } from "../content/knowledgeGraph";
import { lessonById, lessonHref } from "../content/lessons";
import { useProgress } from "../lib/progress";

export default function GraphPage() {
  const [selected, setSelected] = useState<string>("qkv");
  const progress = useProgress();
  const node = GRAPH_NODES.find((n) => n.id === selected);
  const lesson = node?.lessonId ? lessonById(node.lessonId) : undefined;
  const prereqs = useMemo(() => GRAPH_EDGES.filter((e) => e.to === selected).map((e) => GRAPH_NODES.find((n) => n.id === e.from)!).filter(Boolean), [selected]);
  const nexts = useMemo(() => GRAPH_EDGES.filter((e) => e.from === selected).map((e) => GRAPH_NODES.find((n) => n.id === e.to)!).filter(Boolean), [selected]);

  const W = 1820, H = 560;
  return (
    <main className="paper-grid bg-paper page-in">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <p className="lab-kicker">Connected knowledge</p>
        <h1 tabIndex={-1} id="graph-title" className="mt-2 font-display text-5xl font-extrabold text-ink">The knowledge graph</h1>
        <p className="mt-3 max-w-3xl text-lg text-ink/75">Each node is a concept; each arrow means “understand the tail before the head”. Reading left → right is the atlas route: foundations → mathematics → neurons → language → attention → transformer → training → inference → scale. Click any node — its prerequisites, dependents and lesson appear on the right.</p>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_360px]">
          <div className="overflow-x-auto rounded-2xl border border-ink/15 bg-deep p-3">
            <svg viewBox={`0 0 ${W} ${H}`} className="min-w-[980px] w-full" role="group" aria-label="Knowledge graph diagram">
              {GRAPH_EDGES.map((e, i) => {
                const a = GRAPH_NODES.find((n) => n.id === e.from)!;
                const b = GRAPH_NODES.find((n) => n.id === e.to)!;
                const active = e.from === selected || e.to === selected;
                const mx = (a.x + b.x) / 2;
                return (
                  <path key={i} d={`M${a.x + 52} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x - 52} ${b.y}`}
                    fill="none" stroke={active ? "#e8b44a" : "#f6f1e740"} strokeWidth={active ? 3 : 1.5} />
                );
              })}
              <defs>
                <marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0 0L7 3L0 6" fill="#e8b44a" /></marker>
              </defs>
              {GRAPH_NODES.map((n) => {
                const isSel = n.id === selected;
                const visited = n.lessonId ? progress.visited.includes(`#/lesson/${n.lessonId}`) : false;
                return (
                  <g key={n.id} transform={`translate(${n.x},${n.y})`} className="cursor-pointer" onClick={() => setSelected(n.id)}>
                    <rect x="-58" y="-26" width="116" height="52" rx="14" fill={isSel ? "#e8b44a" : n.kind === "lab" ? "#0e7c6b" : n.kind === "core" ? "#f6f1e7" : "#2b5ea7"} stroke={isSel ? "#fff" : "#10141b66"} strokeWidth={isSel ? 3 : 1.5} />
                    <text textAnchor="middle" dy="-2" fontSize="12.5" fontWeight="800" fill={isSel || n.kind !== "core" ? "#10141b" : "#14181d"} style={{ pointerEvents: "none" }}>{n.label.length > 18 ? n.label.slice(0, 17) + "…" : n.label}</text>
                    <text textAnchor="middle" dy="15" fontSize="10" fontWeight="700" fill={isSel || n.kind !== "core" ? "#10141b99" : "#14181d80"} style={{ pointerEvents: "none" }}>{visited ? "✓ visited" : n.kind === "lab" ? "lab run" : n.kind}</text>
                  </g>
                );
              })}
            </svg>
            <p className="px-2 pb-1 font-mono text-[11px] text-paper/50">Gold = foundation (Atlas) · cream = core (original) · teal = saved lab runs · gold ring = selected. Scroll sideways on small screens.</p>
          </div>

          <aside className="rounded-2xl border border-ink/15 bg-white/85 p-6" aria-live="polite">
            {node && (
              <>
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-rust">Selected concept</p>
                <h2 className="mt-1 font-display text-3xl font-extrabold text-ink">{node.label}</h2>
                {lesson && <p className="mt-2 font-display italic text-ink/65">{lesson.coord} · {lesson.subtitle}</p>}
                <div className="mt-5">
                  <h3 className="font-mono text-xs font-bold uppercase text-ink/50">Understand these first ↓</h3>
                  {prereqs.length ? <ul className="mt-2 space-y-1.5">{prereqs.map((n) => <li key={n.id}><button onClick={() => setSelected(n.id)} className="chip-btn !py-1 text-xs">← {n.label}</button></li>)}</ul> : <p className="mt-1 text-sm text-ink/60">Entry point — start here.</p>}
                </div>
                <div className="mt-5">
                  <h3 className="font-mono text-xs font-bold uppercase text-ink/50">Unlocks next →</h3>
                  {nexts.length ? <ul className="mt-2 space-y-1.5">{nexts.map((n) => <li key={n.id}><button onClick={() => setSelected(n.id)} className="chip-btn !py-1 text-xs">{n.label} →</button></li>)}</ul> : <p className="mt-1 text-sm text-ink/60">Frontier — capstone territory.</p>}
                </div>
                {lesson && <a href={lessonHref(lesson.id)} className="btn-primary mt-6 inline-block">Open lesson {lesson.coord} →</a>}
                <div className="mt-6 rounded-xl bg-paper p-4 text-sm text-ink/75">
                  <strong className="text-ink">Route tip:</strong> stuck on attention? Follow arrows backwards: Q·Kᵀ needs dot products (02.02) needs shapes (02.01). Stuck on training? Backprop needs gradients (02.04) needs loss (02.03).
                </div>
              </>
            )}
          </aside>
        </div>

        <nav aria-label="Graph nodes list" className="mt-6 flex flex-wrap gap-2">
          {GRAPH_NODES.map((n) => (
            <button key={n.id} onClick={() => setSelected(n.id)} aria-pressed={selected === n.id} className={`chip-btn !px-3 !py-1 text-xs ${selected === n.id ? "chip-btn-active" : ""}`}>{n.label}</button>
          ))}
        </nav>
      </div>
    </main>
  );
}
