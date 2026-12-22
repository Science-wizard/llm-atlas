import { useEffect, useMemo, useRef, useState } from "react";
import { lossFromP, sigmoid } from "../../lib/math";

// Book 04 toy A: w = log-odds for "mat", p = sigmoid(w), loss = -ln p = ln(1+e^-w), slope = p-1.
const W_MIN = -2, W_MAX = 4.5;
const X0 = 30, X1 = 460, Y0 = 30, Y1 = 190;

export default function TrainingPlayground() {
  const [w, setW] = useState(-Math.LN2);
  const [lr, setLr] = useState(2.0);
  const [history, setHistory] = useState<{ w: number; p: number; loss: number }[]>([]);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | null>(null);

  const p = sigmoid(w);
  const loss = lossFromP(p);
  const slope = p - 1;

  const curve = useMemo(() => {
    let d = "";
    for (let i = 0; i <= 80; i++) {
      const ww = W_MIN + ((W_MAX - W_MIN) * i) / 80;
      const ll = lossFromP(sigmoid(ww));
      const x = X0 + ((ww - W_MIN) / (W_MAX - W_MIN)) * (X1 - X0);
      const y = Y1 - (ll / 2.3) * (Y1 - Y0);
      d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${Math.max(Y0, Math.min(Y1, y)).toFixed(1)} `;
    }
    return d;
  }, []);

  const xOf = (ww: number) => X0 + ((ww - W_MIN) / (W_MAX - W_MIN)) * (X1 - X0);
  const yOf = (ll: number) => Y1 - (ll / 2.3) * (Y1 - Y0);

  const step = () => {
    setHistory((h) => [...h.slice(-11), { w, p, loss }]);
    setW((ww) => Math.max(W_MIN, Math.min(W_MAX, ww - lr * (sigmoid(ww) - 1))));
  };

  useEffect(() => {
    if (!playing) return;
    timer.current = window.setInterval(() => {
      setHistory((h) => [...h.slice(-11), { w, p, loss }]);
      setW((ww) => {
        const next = Math.max(W_MIN, Math.min(W_MAX, ww - lr * (sigmoid(ww) - 1)));
        if (Math.abs(next - ww) < 1e-4) setPlaying(false);
        return next;
      });
    }, 450);
    return () => { if (timer.current) window.clearInterval(timer.current); };
  }, [playing, lr, w, p, loss]);

  const reset = () => { setW(-Math.LN2); setHistory([]); setPlaying(false); };

  return (
    <section aria-labelledby="training-title" className="lab-shell">
      <p className="lab-kicker">Lab 07 · Training visualisation — Book 04's one dial</p>
      <h3 id="training-title" className="font-display text-2xl font-bold text-ink">Roll downhill: w learns “mat” beats “moon”</h3>
      <p className="mt-1 max-w-2xl text-sm text-ink/70">One dial w (log-odds for “mat”), p = sigmoid(w), loss = −ln p, slope = p−1. Step: w ← w − η·slope. Start w=−0.693 (p=⅓, loss 1.10) — Book 04's untrained guess. Feel η: 0.3 crawls, 2.0 strides, 5+ overshoots.</p>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <svg viewBox="0 0 490 220" className="w-full rounded-xl border border-ink/15 bg-white/85" role="img"
            aria-label={`Loss curve versus w. Current w ${w.toFixed(2)}, probability of mat ${(p * 100).toFixed(1)} percent, loss ${loss.toFixed(3)}, slope ${slope.toFixed(3)}.`}>
            <line x1={X0} y1={Y1} x2={X1} y2={Y1} stroke="#14181d33" />
            <path d={curve} fill="none" stroke="#c2432b" strokeWidth="3" />
            {history.map((h, i) => (
              <circle key={i} cx={xOf(h.w)} cy={Math.max(Y0, Math.min(Y1, yOf(h.loss)))} r="4" fill="#e8b44a" stroke="#14181d" strokeWidth="1.2" opacity={0.45 + (i / Math.max(1, history.length)) * 0.55} />
            ))}
            <circle cx={xOf(w)} cy={Math.max(Y0, Math.min(Y1, yOf(loss)))} r="8" fill="#10141b" stroke="#e8b44a" strokeWidth="3" />
            <text x={X0} y="212" fontSize="11" fill="#14181d88">w = −2 (p≈12%)</text>
            <text x={X1 - 90} y="212" fontSize="11" fill="#14181d88">w = 4.5 (p≈99%)</text>
            <text x={X0 + 4} y="22" fontSize="11" fill="#14181d88">loss ↓ as w → right</text>
          </svg>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button onClick={step} className="btn-primary" disabled={playing}>Step once (−η·slope)</button>
            <button onClick={() => setPlaying(!playing)} className="chip-btn" aria-pressed={playing}>{playing ? "Pause" : "Play ×"}</button>
            <button onClick={reset} className="chip-btn">Reset to untrained</button>
          </div>
          <label className="mt-4 block max-w-md">
            <span className="lab-label">Learning rate η = {lr.toFixed(1)}{lr > 3.5 ? " — reckless: watch overshoot" : lr < 0.6 ? " — timid: watch crawling" : lr > 1.2 && lr < 3 ? " — Goldilocks zone for this toy" : ""}</span>
            <input type="range" min={0.1} max={5} step={0.1} value={lr} onChange={(e) => setLr(+e.target.value)} className="atlas-range" aria-label="Learning rate" />
          </label>
        </div>

        <div className="rounded-xl border border-ink/15 bg-white/80 p-5" aria-live="polite">
          <dl className="grid grid-cols-2 gap-3 font-mono text-sm">
            <div className="stat-box"><dt className="stat-label">w (dial)</dt><dd className="stat-num text-xl">{w.toFixed(3)}</dd></div>
            <div className="stat-box"><dt className="stat-label">p(mat)=σ(w)</dt><dd className="stat-num text-xl">{p.toFixed(3)}</dd></div>
            <div className="stat-box"><dt className="stat-label">loss −ln p</dt><dd className="stat-num text-xl">{loss.toFixed(3)}</dd></div>
            <div className="stat-box"><dt className="stat-label">slope p−1</dt><dd className="stat-num text-xl">{slope.toFixed(3)}</dd></div>
          </dl>
          <div className="mt-4">
            <div className="flex justify-between text-xs font-bold"><span>“mat” vs “moon” odds</span><span>{(p * 100).toFixed(1)}% / {((1 - p) * 100).toFixed(1)}%</span></div>
            <div className="mt-1 flex h-4 overflow-hidden rounded-full" role="img" aria-label={`${(p * 100).toFixed(1)} percent mat`}>
              <div className="bg-teal-deep transition-all" style={{ width: `${p * 100}%` }} />
              <div className="bg-ink/25 transition-all" style={{ width: `${(1 - p) * 100}%` }} />
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink/75">
            Next step moves w by <strong className="font-mono">−η·slope = {(-lr * slope >= 0 ? "+" : "")}{(-lr * slope).toFixed(3)}</strong> → w ≈ {(w - lr * slope).toFixed(3)}.
            {" "}{p < 0.5 ? "Slope is negative here, so downhill is +w: the dial must climb toward “mat”." : "Past 50%: slope still negative (p−1<0) until p→1 asymptote — loss grinds toward 0."}
          </p>
          {history.length > 0 && (
            <p className="mt-3 font-mono text-[11px] leading-relaxed text-ink/55">
              Trail: {[...history.slice(-4).map((h) => `w${h.w.toFixed(2)}/L${h.loss.toFixed(2)}`), `w${w.toFixed(2)}/L${loss.toFixed(2)}`].join(" → ")}
            </p>
          )}
          <p className="mt-3 text-xs text-ink/55">Book 04 runs six loops at η=2.0 to w=2.4608 (p≈0.92, loss≈0.08) — try to land there. Real labs: 120,576 such dials × 800 steps (Module 09).</p>
        </div>
      </div>
    </section>
  );
}
