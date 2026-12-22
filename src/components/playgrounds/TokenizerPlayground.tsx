import { useMemo, useState } from "react";

// Curated teaching vocabulary for greedy subword mode. IDs are shelf indices.
const SUBWORD_VOCAB: string[] = [
  " the", " cat", " sat", " on", " mat", "The", "the", "un", "believ", "able", "play", "ing", "harbor", " at", " dawn", " was", " quiet", "gulls", ".", ",", "ing", "ed", "er", " ", "a", "t", "h", "e", "c", "s", "o", "n", "m", "r",
];
const SUBWORD_SORTED = [...SUBWORD_VOCAB].sort((a, b) => b.length - a.length);

function greedySubword(text: string): { piece: string; id: number }[] {
  const out: { piece: string; id: number }[] = [];
  let i = 0;
  const s = text;
  while (i < s.length) {
    const rest = s.slice(i);
    const hit = SUBWORD_SORTED.find((p) => rest.startsWith(p));
    if (hit) { out.push({ piece: hit, id: SUBWORD_VOCAB.indexOf(hit) }); i += hit.length; }
    else { const ch = s[i]; out.push({ piece: ch, id: 1000 + ch.charCodeAt(0) % 256 }); i += 1; }
  }
  return out;
}

type Mode = "words" | "bytes" | "chars" | "subword";

export default function TokenizerPlayground() {
  const [text, setText] = useState("The cat sat on the mat because it was tired.");
  const [mode, setMode] = useState<Mode>("subword");

  const tokens = useMemo(() => {
    if (mode === "words") return text.match(/\S+|\s+/g)?.filter((t) => t.trim() !== "") ?? [];
    if (mode === "bytes") return Array.from(new TextEncoder().encode(text)).map((b) => ({ v: b }));
    if (mode === "chars") return Array.from(text);
    return greedySubword(text);
  }, [text, mode]) as unknown[];

  const rows: { piece: string; id: string }[] = useMemo(() => {
    if (mode === "words") return (tokens as string[]).map((p, i) => ({ piece: p, id: `#${i}` }));
    if (mode === "bytes") return (tokens as { v: number }[]).map((t) => ({ piece: t.v === 32 ? "␣" : String.fromCharCode(t.v), id: `${t.v}` }));
    if (mode === "chars") return (tokens as string[]).map((ch, i) => ({ piece: ch === " " ? "␣" : ch, id: `#${i}` }));
    return (tokens as { piece: string; id: number }[]).map((t) => ({ piece: t.piece.replace(/ /g, "␣"), id: `${t.id}` }));
  }, [tokens, mode]);

  const modes: { id: Mode; label: string; desc: string }[] = [
    { id: "words", label: "Words", desc: "One token per word. Simple — but every rare word/name needs its own slot." },
    { id: "bytes", label: "Bytes (256)", desc: "UTF-8 bytes: the tiny labs' choice. Universal, lossless, longest sequences. IDs are byte values." },
    { id: "chars", label: "Characters", desc: "Letters as pieces. Too fine-grained to learn patterns efficiently." },
    { id: "subword", label: "Greedy subwords", desc: "Longest-match from a small teaching shelf (like BPE outcomes): “␣the”, “␣cat” whole; rarer strings split." },
  ];
  const active = modes.find((m) => m.id === mode)!;

  return (
    <section aria-labelledby="tokenizer-title" className="lab-shell">
      <p className="lab-kicker">Lab 03 · Tokenisation playground</p>
      <h3 id="tokenizer-title" className="font-display text-2xl font-bold text-ink">Cut the sentence four ways</h3>
      <p className="mt-1 max-w-xl text-sm text-ink/70">Type anything. The model never sees letters — only pieces with IDs. Compare sequence length vs vocabulary size across cuts (Module 05).</p>

      <label className="lab-label mt-4 block" htmlFor="tok-input">Your sentence</label>
      <input id="tok-input" value={text} onChange={(e) => setText(e.target.value.slice(0, 120))}
        className="mt-1 w-full rounded-xl border border-ink/25 bg-white px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-gold" placeholder="Type a sentence…" />

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Tokenisation mode">
        {modes.map((m) => (
          <button key={m.id} onClick={() => setMode(m.id)} aria-pressed={mode === m.id} className={`chip-btn ${mode === m.id ? "chip-btn-active" : ""}`}>{m.label}</button>
        ))}
      </div>
      <p className="mt-2 text-xs text-ink/60">{active.desc}</p>

      <div className="mt-4 flex flex-wrap gap-2" aria-live="polite" aria-label={`${rows.length} tokens`}>
        {rows.map((r, i) => (
          <span key={i} className="inline-flex flex-col items-center rounded-lg border border-ink/20 bg-white px-2.5 py-1.5 shadow-sm">
            <span className="font-mono text-sm font-bold text-ink">{r.piece}</span>
            <span className="font-mono text-[10px] text-ink/50">id {r.id}</span>
          </span>
        ))}
        {rows.length === 0 && <span className="text-sm text-ink/50">Empty — type above.</span>}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="stat-box"><span className="stat-num">{rows.length}</span><span className="stat-label">tokens for this cut</span></div>
        <div className="stat-box"><span className="stat-num">{mode === "bytes" ? 256 : mode === "subword" ? "50,257 (GPT-2 real)" : mode === "words" ? "unbounded*" : 52}</span><span className="stat-label">vocabulary shelf size</span></div>
        <div className="stat-box"><span className="stat-num">{text.length}</span><span className="stat-label">characters in input</span></div>
      </div>
      <p className="mt-2 text-[11px] text-ink/50">*Word-level vocabularies explode with names/typos — the problem subwords solve. Real shelves: GPT-2 50,257 · BERT 30,522 · Llama 3 128,256 · Gemma 2 256,000. Tiny labs: 256 bytes.</p>
    </section>
  );
}
