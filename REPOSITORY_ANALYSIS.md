# Repository Intelligence — LLMsExplained (source of truth)

Source inspected 2026-12-22 by cloning
`https://github.com/Abhinav-Prabhakar/LLMsExplained` (Abhinav Prabhakar).
This document is Phase 1 of the LLM Atlas brief (`BRIEF.md`). Nothing in
LLM Atlas may claim a file, number, or feature exists in the original
unless it is listed here or linked from the site's Repository Explorer.

## What the original is

A hand-drawn interactive learning library, **Field Notes**, plus a
workshop series, **Building LLM**. React 19 + TypeScript + Vite 7 +
Tailwind CSS v4 + Rough.js, hash routing, production build inlined by
`vite-plugin-singlefile` into `docs/index.html` (GitHub Pages: `main`/`docs`).
Fonts: Atkinson Hyperlegible, Patrick Hand, Caveat (`@fontsource/*`).
No backend, no auth, no analytics. Tests: Vitest (`npm test`).

Live original: https://abhinav-prabhakar.github.io/LLMsExplained/

## Scale (verified in source)

| Series | Volumes | Chapters |
|---|---|---|
| Field Notes Books 01–07 | 7 books × 8 chapters | 56 |
| Building LLM Courses 01–06 | 6 courses × 6 lessons × 4 chapters | 144 |
| **Total catalogued chapters** | | **200** (library index: 248 entries incl. routes) |

## Field Notes (reading shelf)

Route: `#attention/<0-7>`, `#embeddings/<0-7>`, `#block/<0-7>`,
`#training/<0-7>`, `#sampling/<0-7>`, `#alignment/<0-7>`, `#capstone/<0-7>`
(legacy `#0`…`#7` = Book 01). Metadata: `src/content/courses.ts`,
`src/content/fieldnotes.ts`, `src/content/chapters.ts` (Book 01 copy,
quizzes, Q/K glosses, hook sentence
"The trophy didn't fit in the suitcase because it was too big.").

- **01 How Attention Works** — toy sentence
  "The cat sat on the mat because it was tired." Tokens, meaning map,
  Q/K dials, spotlight softmax, colour mixing, 4 heads A–D.
- **02 Tokens & Embeddings** — tokeniser counter, IDs, vectors, word map,
  position stamps, senses (bank/river vs bank/savings), build-it chain.
- **03 The Transformer Block** — LayerNorm, causal look-left, multi-head
  stitch, GELU MLP, residual, stack, assemble-one-block check.
- **04 Training & Gradients** — loss −ln p, slope, backprop blame,
  step size, batches, momentum, run-the-loop (`src/books/training/*`).
- **05 Sampling & Generation** — Maybe Fan logits `[2.0,1.6,1.3,0.9,0.3,-0.5]`,
  temperature, top-k/top-p, loop, KV cache, seeds, paragraph machine
  (`src/books/sampling/sampler.ts`, tested).
- **06 Alignment & Chat** — completion→reply, chat template, imitation,
  preferences, reward model, anchor/KL idea, red-teaming.
- **07 Capstone: Build a Tiny GPT** — Pocket Press: bench, forward,
  train, odds, reply, debug, one-page field sheet, next builds.

Shell: `src/books/FieldBook.tsx` (Books 02–07), `src/chapters/*` (Book 01),
`src/components/*` (Rough.js doodles, QuizCard, promptly-nudging checks).

## Building LLM (workshop)

Route: `#gpt2|llama3|bert|mixtral|qwen|gemma/<lesson 1-6>/<chapter 0-3>`.
Catalogue: `src/content/buildCourses.ts`, per-course `src/content/<id>.ts`
and `src/<id>/data.ts` (canonical numbers), `src/build/Course.tsx` shell,
shared Python kit `src/gpt2/kit/python.ts` (custom highlighter + tests).
Every chapter: drawn scene + runnable Python+NumPy snippet + inline check.
Lesson 1 Ch 0 of courses 02–06 opens with a "what changed since…"
bridge (`src/content/seriesChanges.ts`).

| Course | Tiny model (lab) | Reference scale-up | Canonical prompt → top candidate |
|---|---|---|---|
| 01 GPT-2 | 120,576 params, vocab 256 bytes, d64, 2L, 4H | GPT-2 small 124,439,808 | `the cat sat on the` → ` mat` (teaching probs .428…) |
| 02 Llama 3 | 125,248, d64, 2L, 4Q/2KV GQA, RoPE θ500k, SwiGLU h176 | 8B 8,030,261,248; 70B 70,553,706,496 | `the harbor at dawn was` → ` quiet` |
| 03 BERT | 129,798, vocab 260, d64, 2L, 4H, post-LN | base 110,106,428; large 336,226,108 | `[CLS] the cat sat on the [MASK] [SEP]` → `mat` |
| 04 Mixtral | 255,296 total / 107,840 active, 8 experts top-2 | 8x7B 46,702,792,704 / 12,879,925,248 active | `the train pulled into the` → ` station` |
| 05 Qwen 2.5 | 125,504 (= Tiny Llama + 256 Q/K/V biases), RoPE θ1e6 | 7B 7,615,616,512; 72B 72,706,203,648 | `the lantern merchant opened the` → ` stall` |
| 06 Gemma 2 | 139,840, local window 8 + global, softcap 50/30, GeGLU h256 | 2B 2,614,341,888; 9B 9,241,705,984; 27B 27,227,128,320 | `the glassblower shaped the` → ` lens` |

Distinguishing dials: GPT-2 learned positions + tied head + GELU;
Llama 3 RMSNorm + RoPE + GQA + SwiGLU + untied head; BERT bidirectional
+ WordPiece 30,522 + segment embeddings + MLM/NSP + post-LN;
Mixtral sparse MoE (router gates canon `[0.622, 0.378]`);
Qwen 2.5 GQA 28Q/4KV on 7B + Q/K/V biases only + untied head;
Gemma 2 alternating local/global + sandwich RMSNorm `(1+w)` ×4/block +
GeGLU + attention softcap 50 + final softcap 30 + tied head.

## Real training runs (Python + NumPy only, CPU)

`scripts/tiny_gpt2_lab.py` (800 steps), `tiny_llama_lab.py` (700),
`tiny_bert_lab.py` (1500), `tiny_mixtral_lab.py` (700),
`tiny_qwen_lab.py` (700), `tiny_gemma_lab.py` (700) — each a complete
forward + manual backward + AdamW + sampler, no autograd libraries.
Saved runs: `src/<course>/lab/tinyRun.json` (+ tests). Verified losses:

| Lab | Loss start → end | Corpus prompt |
|---|---|---|
| GPT-2 | 5.545592 → 0.078682 (800 steps; grad-check max rel err 8.1e-7) | `the cat sat on the` |
| Llama 3 | 5.505625 → 0.070651 | `the harbor at dawn was` |
| BERT | 5.559114 → 0.088986 (fill: `mat`, p=0.998207) | masked fill |
| Mixtral | 5.569694 → 0.076482 (expert load balanced) | `the train pulled into the` |
| Qwen 2.5 | 5.513595 → 0.075409 | `the lantern merchant opened the` |
| Gemma 2 | 5.544480 → 0.074257 | `the glassblower shaped the` |

GPT-2 lab also reports gradient check; BERT lab `fill_test`; Mixtral
`expert_load` (final `[526,518,466,580,495,500,509,502]`, sum 4096).

## Core math / data files (reuse with credit, do not paraphrase numbers)

- `src/lib/attention.ts` — dot, cosine, stable softmax, sharpen,
  weightedSum, angleScore (all unit-tested).
- `src/lib/model.ts` — toy sentence tokens, `SCORES` 10×10 matrix,
  heads A–D matrices, `VALUE_COLORS`, word map coordinates.
  Numbers are labelled "illustrative numbers, real behaviour".
- `src/lib/route.ts`, `src/lib/progress.ts` (`fieldnotes.progress.v1`
  localStorage), `src/lib/searchIndex.ts`, `src/lib/rough.ts`.
- `src/books/training/loss.ts` (−ln p, ln2 slips), `toy.ts`
  (sigmoid w, loss ln(1+e^-w), slope p−1), `trajectory.ts`, `valley.ts`.
- `src/books/sampling/sampler.ts` — `softmaxAt(z,T)`, top-k/top-p,
  `mulberry32` seeded rolls, `generateParagraph` GEN_TABLE.
- `src/books/block/{attention,mlp,norm,residual,stack,assemble,heads}.ts`,
  `src/books/capstone/pocket.ts`, `src/books/embeddings/data.ts`.
- `src/gpt2/chapters/lesson1/bpe.ts`, lesson5 `math.ts`/`snippets.ts`,
  lesson6 `sampling.ts`/`kvcache.ts`/`config.ts`/`poster.ts`.
- Design contracts: `design.md`, `design/fieldnotes/*`, `design/<course>/*`.

## What the original does NOT contain (Atlas must label as supplementary)

- Taxonomy lectures AI vs ML vs DL; supervised/unsupervised/RL survey.
- Linear-algebra/calculus/probability primers (scalars→tensors, chain
  rule from scratch, conditional probability).
- Perceptron history, activation-function zoo, over/underfitting theory.
- PyTorch/autodiff/GPU tutorials (original is deliberately NumPy-only
  with manual gradients; `scripts/*.py` use no ML frameworks).
- Encoder–decoder (original T5-style) build; distributed training;
  quantisation implementation; RAG implementation; RLHF code
  (Book 06 teaches alignment conceptually, no RLHF lab script).
Atlas teaches these as clearly-marked foundation/supplementary material
and never implies the original implements them.

## Strengths to carry into Atlas

1. One toy sentence + one score matrix, consistent everywhere — numbers
   never disagree with drawings. Atlas reuses the same matrix (credited).
2. Predict-then-reveal with nudges instead of red crosses.
3. Every snippet executed; every lab run saved as JSON and tested.
4. Reduced-motion static poses; keyboard/tap operability; calm loops.

## Gaps Atlas fills (per BRIEF)

Zero-to-mastery prerequisites (math, Python/NumPy, NN basics), a
connected knowledge graph, seven named playgrounds (matrix, neuron,
tokeniser, attention, transformer explorer, next-token, training),
progress tracking, and a repo explorer that maps each Atlas concept to
the exact original file. Original repo remains the source of truth for
implementations; Atlas owns explanation, visualisation, and learning.
