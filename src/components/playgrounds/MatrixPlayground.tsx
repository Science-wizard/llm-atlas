import { useMemo, useState } from "react";
import { matmul } from "../../lib/math";

function NumInput({ v, onChange, label }: { v: number; onChange: (n: number) => void; label: string }) {
  return (
    <input aria-label={label} type="number" step={1} value={v}
      onChange={(e) => onChange(Number.isFinite(+e.target.value) ? Math.max(-9, Math.min(9, Math.round(+e.target.value))) : 0)}
      className="w-14 rounded-lg border border-ink/25 bg-white px-2 py-1.5 text-center font-mono text-sm font-bold focus:outline-none focus:ring-2 focus:ring-gold" />
  );
}

export default function MatrixPlayground() {
  const [A, setA] = useState([[1, 2], [3, 4]]);
  const [B, setB] = useState([[5, 6], [7, 8]]);
  const [cell, setCell] = useState<[number, number]>([0, 0]);
  const C = useMemo(() => matmul(A, B), [A, B]);
  const [i, j] = cell;
  const terms = A[i].map((a, k) => ({ a, b: B[k][j], prod: a * B[k][j] }));
  const presets: [string, number[][], number[][]][] = [
    ["Identity × anything", [[1, 0], [0, 1]], [[2, 3], [4, 5]]],
    ["Swap rows", [[0, 1], [1, 0]], [[2, 3], [4, 5]]],
    ["Attention-like scores", [[1, 2], [0, 1]], [[2, 0], [1, 3]]],
  ];
  return (
    <section aria-labelledby="matrix-title" className="lab-shell">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="lab-kicker">Lab 01 · Matrix multiplication</p>
          <h3 id="matrix-title" className="font-display text-2xl font-bold text-ink">Every cell is a dot product</h3>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-ink/70">Edit A and B (integers −9…9). Click a cell of C to see its row × column dot product assembled term by term. This one operation is Q·K, every projection and every MLP.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {presets.map(([label, a, b]) => (
            <button key={label} onClick={() => { setA(a); setB(b); }} className="chip-btn">{label}</button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid items-start gap-5 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <div>
          <p className="lab-label">A · weights (2×2)</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {A.flatMap((row, r) => row.map((v, c) => <NumInput key={`${r}${c}`} v={v} label={`A row ${r + 1} column ${c + 1}`} onChange={(n) => setA(A.map((row2, r2) => row2.map((v2, c2) => (r2 === r && c2 === c ? n : v2))))} />))}
          </div>
          <p className="mt-2 text-xs text-ink/55">Row {i + 1} will meet columns of B.</p>
        </div>
        <div className="pt-10 font-display text-2xl font-bold text-ink/50" aria-hidden>×</div>
        <div>
          <p className="lab-label">B · inputs (2×2)</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {B.flatMap((row, r) => row.map((v, c) => <NumInput key={`${r}${c}`} v={v} label={`B row ${r + 1} column ${c + 1}`} onChange={(n) => setB(B.map((row2, r2) => row2.map((v2, c2) => (r2 === r && c2 === c ? n : v2))))} />))}
          </div>
          <p className="mt-2 text-xs text-ink/55">Column {j + 1} will meet rows of A.</p>
        </div>
        <div className="pt-10 font-display text-2xl font-bold text-ink/50" aria-hidden>=</div>
        <div>
          <p className="lab-label">C = A·B — click a cell</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {C.flatMap((row, r) => row.map((v, c) => (
              <button key={`${r}${c}`} onClick={() => setCell([r, c])} aria-pressed={r === i && c === j}
                className={`rounded-lg border px-2 py-2 font-mono text-base font-bold transition ${r === i && c === j ? "border-gold bg-gold/25 text-ink ring-2 ring-gold" : "border-ink/25 bg-white hover:border-ink/50"}`}>
                {v}
              </button>
            )))}
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-ink/15 bg-white/70 p-4" aria-live="polite">
        <p className="font-mono text-sm text-ink">
          C[{i + 1},{j + 1}] = dot(A row {i + 1}, B col {j + 1}) ={" "}
          {terms.map((t, k) => <span key={k}>{k > 0 ? " + " : ""}({t.a}×{t.b}={t.prod})</span>)} = <strong>{C[i][j]}</strong>
        </p>
        <p className="mt-1 text-xs text-ink/60">Shape contract: A is (2×2), B is (2×2) — inner 2s match, outer 2×2 survives. In LLMs read (m×n)@(n×p) → (m×p) the same way, with n split into heads when needed.</p>
      </div>
    </section>
  );
}
