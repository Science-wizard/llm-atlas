// Core mathematics for every Atlas playground.
// Pure functions, no React. The attention score matrix and sampler canon are
// reused (with credit) from LLMsExplained: src/lib/model.ts and
// src/books/sampling/sampler.ts — illustrative numbers, real behaviour.

export function dot(a: number[], b: number[]): number {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s;
}
export function norm(a: number[]): number {
  return Math.sqrt(dot(a, a));
}
export function cosine(a: number[], b: number[]): number {
  const d = norm(a) * norm(b);
  return d === 0 ? 0 : dot(a, b) / d;
}
export function clamp(x: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, x));
}
/** Numerically stable softmax. */
export function softmax(xs: number[]): number[] {
  if (!xs.length) return [];
  const m = Math.max(...xs);
  const e = xs.map((x) => Math.exp(x - m));
  const t = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / t);
}
/** softmax(z / T). T>1 flattens, T<1 sharpens. */
export function softmaxAt(logits: readonly number[], T: number): number[] {
  const t = Math.max(T, 0.05);
  return softmax(logits.map((z) => z / t));
}
export function sigmoid(x: number): number {
  return 1 / (1 + Math.exp(-x));
}
export function silu(x: number): number {
  return x * sigmoid(x);
}
export function geluTanh(x: number): number {
  return 0.5 * x * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (x + 0.044715 * x ** 3)));
}
export function softcap(x: number, c = 50): number {
  return c * Math.tanh(x / c);
}
/** Cross-entropy for "the correct token had probability p": -ln p. */
export function lossFromP(p: number): number {
  return -Math.log(clamp(p, 1e-12, 1));
}
/** Matrix multiply C = A @ B, row-major. Throws on shape mismatch. */
export function matmul(A: number[][], B: number[][]): number[][] {
  const rows = A.length;
  const inner = B.length;
  const cols = B[0]?.length ?? 0;
  if ((A[0]?.length ?? 0) !== inner) throw new Error(`matmul shape mismatch: (${rows}x${A[0]?.length}) @ (${inner}x${cols})`);
  return Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => dot(A[i], B.map((r) => r[j]))),
  );
}
export function weightedSum(weights: number[], vectors: number[][]): number[] {
  if (!vectors.length) return [];
  const dim = vectors[0].length;
  const out = new Array(dim).fill(0);
  weights.forEach((w, i) => {
    for (let d = 0; d < dim; d++) out[d] += w * vectors[i][d];
  });
  return out;
}
/** Seeded PRNG identical in spirit to LLMsExplained Book 05 (mulberry32). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export interface TrimResult { kept: number[]; mass: number; rescaled: number[] }
export function trimTopK(probs: readonly number[], k: number): TrimResult {
  const ranked = probs.map((_, i) => i).sort((x, y) => probs[y] - probs[x] || x - y);
  const kept = ranked.slice(0, Math.max(1, Math.min(probs.length, Math.round(k))));
  const mass = kept.reduce((s, i) => s + probs[i], 0);
  return { kept, mass, rescaled: kept.map((i) => probs[i] / mass) };
}
export function trimTopP(probs: readonly number[], p: number): TrimResult {
  const ranked = probs.map((_, i) => i).sort((x, y) => probs[y] - probs[x] || x - y);
  const kept: number[] = [];
  let mass = 0;
  for (const i of ranked) {
    kept.push(i);
    mass += probs[i];
    if (mass >= p - 1e-12) break;
  }
  return { kept, mass, rescaled: kept.map((i) => probs[i] / mass) };
}
export function fmt(n: number): string {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
export function pct(p: number, digits = 1): string {
  return `${(p * 100).toFixed(digits)}%`;
}

// ---------------------------------------------------------------------------
// Toy sentence canon — copied from LLMsExplained src/lib/model.ts (MIT).
// "The cat sat on the mat because it was tired." Head B scores (row = query).
// ---------------------------------------------------------------------------
export const TOKENS = ["The", "cat", "sat", "on", "the", "mat", "because", "it", "was", "tired."] as const;
export const SCORES: number[][] = [
  [0.2, 1.6, 0.1, -0.2, 0.0, 0.5, 0.0, 0.0, -0.3, 0.1],
  [0.4, 0.3, 1.5, 0.0, 0.2, 0.2, 0.0, 0.5, 0.2, 0.3],
  [0.0, 2.3, 0.4, 0.5, 0.0, 0.3, 0.2, 0.0, 0.0, 0.1],
  [0.0, 0.2, 0.3, 0.2, 0.2, 1.4, 0.0, 0.0, 0.0, 0.0],
  [0.3, 0.2, 0.0, 0.2, 0.2, 1.6, 0.0, 0.0, 0.0, 0.0],
  [0.3, 0.2, 0.1, 0.9, 1.1, 0.4, 0.0, 0.0, 0.0, 0.0],
  [0.0, 0.2, 0.2, 0.0, 0.0, 0.2, 0.3, 0.6, 0.4, 2.0],
  [0.1, 2.8, 0.3, -0.5, -0.1, 0.2, 0.4, 0.0, 0.3, 1.2],
  [0.0, 0.3, 0.6, 0.0, 0.0, 0.0, 0.2, 1.8, 0.0, 1.2],
  [0.0, 1.0, 0.3, 0.0, 0.0, 0.1, 0.8, 0.9, 0.9, 0.2],
];
function withPairs(pairs: [number, number, number][]): number[][] {
  const m = TOKENS.map(() => TOKENS.map(() => 0));
  for (const [f, t, v] of pairs) m[f][t] = v;
  return m;
}
export type HeadId = "A" | "B" | "C" | "D";
export const HEAD_NAMES: Record<HeadId, string> = {
  A: "who did what",
  B: "what “it” refers to",
  C: "nearby words",
  D: "linking words",
};
export const HEAD_MATRICES: Record<HeadId, number[][]> = {
  A: withPairs([[2, 1, 2.6], [1, 2, 1.6], [8, 7, 2.4], [7, 8, 1.2]]),
  B: SCORES,
  C: TOKENS.map((_, i) => TOKENS.map((_, j) => (i === j ? 0.5 : Math.abs(i - j) === 1 ? 2 : 0))),
  D: withPairs([[6, 9, 2.4], [9, 6, 1.5], [8, 9, 1.2], [7, 9, 0.8]]),
};
/** Book 05 Maybe Fan canon (LLMsExplained sampler.ts). */
export const FAN_WORDS = ["drifted", "rocked", "turned", "sank", "sped", "sang"] as const;
export const FAN_LOGITS = [2.0, 1.6, 1.3, 0.9, 0.3, -0.5] as const;
