export interface AtlasModule {
  id: string;
  no: string;
  title: string;
  short: string;
  promise: string;
  question: string;
  color: string;
  origin: "core" | "foundation" | "mixed";
  originLabel: string;
}

export const MODULES: AtlasModule[] = [
  { id: "foundations", no: "01", title: "Foundations of Artificial Intelligence", short: "Foundations", promise: "What intelligence, learning and a model even mean — before any equations.", question: "What is intelligence, and what does it mean for a machine to learn?", color: "#2b5ea7", origin: "foundation", originLabel: "Atlas foundation" },
  { id: "mathematics", no: "02", title: "Mathematics Behind LLMs", short: "Mathematics", promise: "Vectors, probability and calculus — each tool introduced only when an LLM needs it.", question: "Which mathematics does a language model actually run on?", color: "#6d4ac8", origin: "mixed", originLabel: "Primer + original formulas" },
  { id: "python", no: "03", title: "Python & Computational Foundations", short: "Python & Compute", promise: "NumPy arrays, shapes and cost — the language the original labs are written in.", question: "How is a model represented inside a computer?", color: "#0e7c6b", origin: "mixed", originLabel: "NumPy labs are original" },
  { id: "neural", no: "04", title: "Neural Networks", short: "Neural Networks", promise: "One neuron, then layers, then learning — the machine a transformer block reuses.", question: "How does a network turn weighted sums into useful behaviour?", color: "#c2432b", origin: "mixed", originLabel: "Neuron ladder + original training" },
  { id: "language", no: "05", title: "Understanding Language", short: "Language", promise: "Text becomes tokens, tokens become vectors with position and meaning.", question: "How does text become numbers a model can reason over?", color: "#4e735f", origin: "core", originLabel: "Original — Book 02 + courses" },
  { id: "attention", no: "06", title: "Attention Mechanisms", short: "Attention", promise: "Queries, keys and values: how each token decides what to listen to.", question: "How does “it” find the cat it refers to?", color: "#9a6b0f", origin: "core", originLabel: "Original — Book 01" },
  { id: "transformer", no: "07", title: "Transformer Architecture", short: "Transformer", promise: "Norm, attention, feed-forward, residual — the block repeated to build a model.", question: "How do the parts assemble into an encoder or a decoder?", color: "#a94835", origin: "core", originLabel: "Original — Book 03 + courses" },
  { id: "building", no: "08", title: "Building a Language Model", short: "Building a LM", promise: "End-to-end: dataset to logits, then six real rebuilds compared dial by dial.", question: "How do you actually assemble and run a language model?", color: "#1f6f5b", origin: "core", originLabel: "Original — Book 07 + Course 01–06" },
  { id: "training", no: "09", title: "Training & Optimization", short: "Training", promise: "Surprise becomes loss, loss becomes blame, blame becomes smaller weights.", question: "How does guessing wrong turn into learning?", color: "#8d6520", origin: "core", originLabel: "Original — Book 04 + labs" },
  { id: "inference", no: "10", title: "Inference & Generation", short: "Inference", promise: "Logits become tokens, tokens become sentences — temperature, top-k/p, KV cache.", question: "How does a trained model write, one token at a time?", color: "#2d6a7a", origin: "core", originLabel: "Original — Book 05" },
  { id: "advanced", no: "11", title: "Advanced LLM Engineering", short: "Advanced", promise: "Scaling, alignment, mixtures of experts and honest limits of the craft.", question: "What changes when models get large, aligned and sparse?", color: "#8a536f", origin: "mixed", originLabel: "Original concepts + labelled extensions" },
];

export function moduleById(id: string): AtlasModule {
  return MODULES.find((m) => m.id === id) ?? MODULES[0];
}
