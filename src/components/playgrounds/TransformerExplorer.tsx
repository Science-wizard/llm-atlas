import { useState } from "react";

interface Station {
  id: string; name: string; shape: string; role: string; formula: string;
  dials: string; original: string;
}

const STATIONS: Station[] = [
  { id: "embed", name: "Embedding + Position", shape: "ids (T,) → (T,C)", role: "Lookup each token's vector; stamp its seat (learned table or RoPE prep). Meaning starts as geometry here.", formula: "x = Wte[ids] + Wpe[seat]  (GPT-2) · RoPE rotates Q/K later (Llama)", dials: "Tiny: (256,64). GPT-2 small: (50,257,768). RoPE θ: 500k Llama · 1M Qwen/Mixtral · 10k Gemma", original: "Book 02 + GPT-2 Lesson 2; Llama Lesson 2 RoPE" },
  { id: "norm1", name: "Norm (pre)", shape: "(T,C) → (T,C)", role: "Calm each row's scale before heavy math. LayerNorm centres+scales; RMSNorm only scales; Gemma wraps both sides.", formula: "h = Norm(x)  — γ gain (+β in LayerNorm); Gemma (1+w)", dials: "ε: 1e-5 GPT-2/Llama · 1e-6 Qwen/Gemma. Gemma: 4 norms/block", original: "Book 03 LayerNorm; Llama RMSNorm; Gemma sandwich" },
  { id: "attn", name: "Attention (causal / bidirectional)", shape: "(T,C) → mix (T,C)", role: "Q asks, K advertises, V hands over. Scores÷√d, mask, softmax, weighted V. Tokens exchange context here — the only mixing station.", formula: "softmax(QKᵀ/√d + mask)·V, per head, merged", dials: "GPT-2 causal 4×16 tiny · Llama GQA 4Q/2KV · BERT bidirectional 12×64 · Gemma local/global+softcap50", original: "Book 01 + Book 03; every course Lesson 3" },
  { id: "res1", name: "Residual add ①", shape: "x + edit → (T,C)", role: "Keep the original page; append attention's edit. Gradient highway too — blame splits to stream and branch.", formula: "x ← x + Attn(Norm(x))", dials: "Never optional in these rebuilds; Gemma adds post-norm after it", original: "Book 03 residual ribbon chapter" },
  { id: "norm2", name: "Norm (pre-MLP)", shape: "(T,C) → (T,C)", role: "Re-calm the edited stream before per-token thinking. Second norm of the block (Gemma: post-norms flank both sublayers).", formula: "h = Norm(x)", dials: "Same family dial as norm1 per model", original: "Book 03; Gemma four-norm census" },
  { id: "mlp", name: "Feed-forward (per token)", shape: "(T,C) → (T,hidden) → (T,C)", role: "Each token thinks alone in a wider room: widen, bend/gate, narrow. No cross-token talk here.", formula: "GELU: W₂·gelu(W₁x) · SwiGLU: Wd(SiLU(Wg x)⊙Wu x) · GeGLU: tanh-GELU gate", dials: "Hidden tiny: GELU 256 · SwiGLU 176 · GeGLU 256. Real: 3,072 / 14,336 / 18,944(7B)", original: "Book 03 MLP; GPT-2 GELU · Llama SwiGLU · Gemma GeGLU lessons" },
  { id: "res2", name: "Residual add ② → stack", shape: "(T,C) → (T,C)", role: "Append MLP edit; output has identical shape, so blocks stack ×2 (tiny) to ×80 (Llama 70B).", formula: "x ← x + MLP(Norm(x)); repeat N×", dials: "Layers: tiny 2 · GPT-2 12 · BERT 12 · Llama 8B 32/70B 80 · Qwen 7B 28 · Gemma 2B 26", original: "Book 03 stack chapter; Book 07 Pocket Press" },
  { id: "head", name: "Final norm + Head", shape: "(T,C) → logits (T,V)", role: "Polish once, then score every vocabulary piece. Tied heads reuse Wteᵀ; untied learn a second matrix. Softcap (Gemma) last.", formula: "logits = Norm(x) @ Wheadᵀ  (+ 30·tanh(z/30) Gemma final)", dials: "Tied: GPT-2/BERT/Gemma (+0) · Untied: Llama/Qwen (+V×C)", original: "GPT-2 tied-head chapter; Llama untied; Gemma softcap" },
];

export default function TransformerExplorer() {
  const [active, setActive] = useState("attn");
  const st = STATIONS.find((s) => s.id === active)!;
  const idx = STATIONS.findIndex((s) => s.id === active);

  return (
    <section aria-labelledby="explorer-title" className="lab-shell">
      <p className="lab-kicker">Lab 05 · Transformer architecture explorer</p>
      <h3 id="explorer-title" className="font-display text-2xl font-bold text-ink">Click a station. Read its contract.</h3>
      <p className="mt-1 max-w-2xl text-sm text-ink/70">A decoder block (GPT-2/Llama family shown; BERT and Gemma variants noted). The stream keeps shape (T,C) through the stack — that invariance is what makes depth possible.</p>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        <ol className="space-y-2" aria-label="Block stations in order">
          {STATIONS.map((s, i) => (
            <li key={s.id}>
              <button onClick={() => setActive(s.id)} aria-pressed={active === s.id} aria-current={active === s.id ? "step" : undefined}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition ${active === s.id ? "border-ink bg-ink text-paper shadow-md" : "border-ink/20 bg-white hover:border-ink/50"}`}>
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold ${active === s.id ? "bg-gold text-ink" : "bg-gold/25 text-ink"}`}>{i + 1}</span>
                <span className="min-w-0">
                  <span className="block truncate font-display text-base font-bold">{s.name}</span>
                  <span className={`block truncate font-mono text-[11px] ${active === s.id ? "text-paper/70" : "text-ink/55"}`}>{s.shape}</span>
                </span>
                {i < STATIONS.length - 1 && <span className="ml-auto text-ink/30" aria-hidden>↓</span>}
              </button>
            </li>
          ))}
          <p className="pt-1 text-center font-mono text-xs text-ink/50">… stack ×N … → final norm + head → softmax → next-token shares</p>
        </ol>

        <article className="rounded-xl border border-ink/15 bg-white/85 p-5" aria-live="polite">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-rust">Station {idx + 1} of {STATIONS.length}</p>
          <h4 className="mt-1 font-display text-2xl font-bold text-ink">{st.name}</h4>
          <p className="mt-1 font-mono text-sm font-bold text-teal-deep">{st.shape}</p>
          <p className="mt-3 leading-relaxed text-ink/85">{st.role}</p>
          <div className="mt-4 rounded-lg bg-ink px-4 py-3 font-mono text-sm text-paper">{st.formula}</div>
          <dl className="mt-4 space-y-3 text-sm">
            <div><dt className="font-bold text-ink">Dials across the six rebuilds</dt><dd className="mt-0.5 text-ink/75">{st.dials}</dd></div>
            <div><dt className="font-bold text-ink">In the original</dt><dd className="mt-0.5 text-ink/75">{st.original}</dd></div>
          </dl>
          <div className="mt-5 flex gap-2">
            <button className="chip-btn" disabled={idx === 0} onClick={() => setActive(STATIONS[idx - 1].id)}>← Previous station</button>
            <button className="chip-btn" disabled={idx === STATIONS.length - 1} onClick={() => setActive(STATIONS[idx + 1].id)}>Next station →</button>
          </div>
        </article>
      </div>
    </section>
  );
}
