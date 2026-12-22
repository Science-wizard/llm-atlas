// Concept → original-repository map. Every path below was verified in the
// LLMsExplained clone (see REPOSITORY_ANALYSIS.md). "supplementary" rows are
// Atlas foundations the original deliberately does not teach as lectures.

export type Origin = "core" | "foundation" | "extends";

export interface RepoRef {
  concept: string;
  atlasModule: string;
  origin: Origin;
  originLabel: string;
  paths: string[];
  note: string;
}

export const REPO_MAP: RepoRef[] = [
  { concept: "Attention scores, softmax, weighted sums", atlasModule: "06 · Attention", origin: "core", originLabel: "In the original — core math",
    paths: ["src/lib/attention.ts", "src/lib/model.ts", "src/lib/attention.test.ts"],
    note: "One 10×10 score matrix for “The cat sat on the mat because it was tired.” Atlas replays the same matrix live; numbers never disagree." },
  { concept: "Q/K/V dials, spotlight, colour mixing, 4 heads", atlasModule: "06 · Attention", origin: "core", originLabel: "In the original — Book 01",
    paths: ["src/content/chapters.ts", "src/chapters/Ch3QueryKey.tsx", "src/chapters/Ch4Spotlight.tsx", "src/chapters/Ch5Mixing.tsx", "src/chapters/Ch6Heads.tsx"],
    note: "Heads A “who did what”, B “what it refers to”, C “nearby”, D “linking”. Hook: “The trophy didn't fit…” reference problem." },
  { concept: "Tokens, IDs, embeddings, meaning map, position", atlasModule: "05 · Language", origin: "core", originLabel: "In the original — Book 02",
    paths: ["src/content/fieldnotes.ts", "src/books/embeddings/data.ts", "src/books/embeddings/Ch1.tsx", "src/books/embeddings/Ch4.tsx"],
    note: "Word Butcher's Map: cat/kitten/dog/mat/tired coordinates; bank beside river vs savings disambiguation." },
  { concept: "Transformer block: LayerNorm, causal mask, MLP, residual, stack", atlasModule: "07 · Transformer", origin: "core", originLabel: "In the original — Book 03",
    paths: ["src/books/block/norm.ts", "src/books/block/attention.ts", "src/books/block/mlp.ts", "src/books/block/residual.ts", "src/books/block/stack.ts", "src/books/block/assemble.ts"],
    note: "Pure helper modules per part of the block, each with its own interaction in Book 03 chapters 1–7." },
  { concept: "Loss −ln p, gradients, backprop blame, step size, batches", atlasModule: "09 · Training", origin: "core", originLabel: "In the original — Book 04",
    paths: ["src/books/training/loss.ts", "src/books/training/toy.ts", "src/books/training/trajectory.ts"],
    note: "Toy A: w = log-odds for “mat”, p=sigmoid(w), loss=ln(1+e^(−w)), slope p−1. Atlas Training Lab replays this exact toy." },
  { concept: "Temperature, top-k, top-p, seeds, generation loop", atlasModule: "10 · Inference", origin: "core", originLabel: "In the original — Book 05",
    paths: ["src/books/sampling/sampler.ts", "src/books/sampling/sampler.test.ts"],
    note: "Maybe Fan logits [2.0, 1.6, 1.3, 0.9, 0.3, −0.5]; mulberry32 seeded rolls; generateParagraph with GEN_TABLE." },
  { concept: "Alignment: imitation, preferences, reward, anchor", atlasModule: "11 · Advanced", origin: "core", originLabel: "In the original — Book 06 (conceptual)",
    paths: ["src/books/alignment/data.ts", "src/content/fieldnotes.ts"],
    note: "Teaches RLHF conceptually. There is no RLHF training script in the original — Atlas says so explicitly." },
  { concept: "Capstone tiny GPT: forward, train, debug, one-page sheet", atlasModule: "08 · Building a LM", origin: "core", originLabel: "In the original — Book 07",
    paths: ["src/books/capstone/pocket.ts", "src/books/capstone/Ch1.tsx", "src/books/capstone/Ch6.tsx"],
    note: "The Pocket Press carries one token strip through six stations; Ch6 is the printable field sheet." },
  { concept: "GPT-2 from scratch (BPE → tensors → block → AdamW → KV cache)", atlasModule: "08 · Building a LM", origin: "core", originLabel: "In the original — Course 01",
    paths: ["src/content/gpt2.ts", "src/gpt2/data.ts", "src/gpt2/chapters/lesson1/bpe.ts", "scripts/tiny_gpt2_lab.py", "src/gpt2/lab/tinyRun.json"],
    note: "Tiny 120,576 params; 800-step lab 5.545592→0.078682; grad-check 8.1×10⁻⁷. Real GPT-2 small 124,439,808." },
  { concept: "Llama 3: RMSNorm, RoPE, GQA, SwiGLU, untied head", atlasModule: "07–09 · Transformer→Training", origin: "core", originLabel: "In the original — Course 02",
    paths: ["src/content/llama3.ts", "src/llama3/data.ts", "scripts/tiny_llama_lab.py", "src/llama3/lab/tinyRun.json"],
    note: "Tiny 125,248; 700 steps 5.505625→0.070651; prompt “…dawn was” → “ quiet”. 8B = 8,030,261,248." },
  { concept: "BERT: WordPiece, [CLS]/[SEP]/[MASK], bidirectional, MLM", atlasModule: "05–08 · Language→Building", origin: "core", originLabel: "In the original — Course 03",
    paths: ["src/content/bert.ts", "src/bert/data.ts", "scripts/tiny_bert_lab.py", "src/bert/lab/tinyRun.json"],
    note: "Tiny 129,798; 1500 steps 5.559114→0.088986; fill “mat” p=0.998207. 80/10/10 masking rule in Lesson 2." },
  { concept: "Mixtral: 8 experts, top-2 router, sparse credit", atlasModule: "11 · Advanced", origin: "core", originLabel: "In the original — Course 04",
    paths: ["src/content/mixtral.ts", "src/mixtral/data.ts", "scripts/tiny_mixtral_lab.py", "src/mixtral/lab/tinyRun.json"],
    note: "Tiny 255,296 total / 107,840 active; canon router gates [0.622, 0.378]; 8x7B 46,702,792,704 installed." },
  { concept: "Qwen 2.5: Q/K/V biases, RoPE θ=1,000,000, GQA 28/4", atlasModule: "07 · Transformer", origin: "core", originLabel: "In the original — Course 05",
    paths: ["src/content/qwen.ts", "src/qwen/data.ts", "scripts/tiny_qwen_lab.py", "src/qwen/lab/tinyRun.json"],
    note: "Tiny 125,504 = Tiny Llama + 256 bias numbers. 700 steps 5.513595→0.075409; “…opened the” → “ stall”." },
  { concept: "Gemma 2: local/global windows, GeGLU, softcaps 50/30, (1+w) norms", atlasModule: "07 · Transformer", origin: "core", originLabel: "In the original — Course 06",
    paths: ["src/content/gemma.ts", "src/gemma/data.ts", "scripts/tiny_gemma_lab.py", "src/gemma/lab/tinyRun.json"],
    note: "Tiny 139,840; 700 steps 5.544480→0.074257; “…shaped the” → “ lens”. 2B = 2,614,341,888." },
  { concept: "“What changed since…” series bridges + parameter rulers", atlasModule: "08 · Building a LM", origin: "core", originLabel: "In the original — series glue",
    paths: ["src/content/seriesChanges.ts", "src/content/buildCourses.ts", "src/home/SeriesPoster.tsx"],
    note: "Six courses stitch GPT-2→Llama 3→BERT→Mixtral→Qwen 2.5→Gemma 2 with exact dial changes per hop." },
  { concept: "Python+NumPy snippet kit + custom highlighter", atlasModule: "03 · Python", origin: "core", originLabel: "In the original — shared kit",
    paths: ["src/gpt2/kit/python.ts", "src/gpt2/kit/CodeBlock.tsx", "src/gpt2/kit/python.test.ts"],
    note: "Every course chapter snippet is stdlib+NumPy and was executed; printed output matches the blueprint." },
  { concept: "AI/ML/DL taxonomy; supervised vs unsupervised vs RL survey", atlasModule: "01 · Foundations", origin: "foundation", originLabel: "Atlas foundation (supplementary)",
    paths: ["src/books/training/Ch0.tsx"],
    note: "The original assumes this vocabulary. Atlas teaches it first, labelled supplementary — never presented as original content." },
  { concept: "Linear algebra / calculus / probability primers", atlasModule: "02 · Mathematics", origin: "foundation", originLabel: "Atlas foundation (supplementary)",
    paths: ["src/lib/attention.ts", "src/books/training/toy.ts"],
    note: "Primer is Atlas's; the formulas it motivates (dot, softmax, −ln p, p−1) are the original's tested code." },
  { concept: "Perceptrons, activation zoo, overfitting theory", atlasModule: "04 · Neural Networks", origin: "foundation", originLabel: "Atlas foundation (supplementary)",
    paths: ["src/books/block/mlp.ts"],
    note: "Original teaches GELU/MLP inside the block. Atlas adds the neuron-first ladder before transformers." },
  { concept: "PyTorch, autodiff, GPU/distributed/quantisation/RAG builds", atlasModule: "03 / 11 · Compute / Advanced", origin: "foundation", originLabel: "Atlas supplementary (not in original)",
    paths: ["scripts/tiny_gpt2_lab.py"],
    note: "Original labs are NumPy-only by design (manual backward). Atlas explains production stacks without claiming scripts exist." },
];
