// Dependency graph: nodes are concepts (mostly lessons), edges mean
// "understand A before B". Coordinates are for the interactive map.

export interface GraphNode { id: string; label: string; lessonId?: string; x: number; y: number; kind: "foundation" | "core" | "lab" }
export interface GraphEdge { from: string; to: string }

export const GRAPH_NODES: GraphNode[] = [
  { id: "ai", label: "AI / ML / DL", lessonId: "ai-what-is-intelligence", x: 60, y: 300, kind: "foundation" },
  { id: "learn", label: "Ways to learn", lessonId: "ai-three-ways-to-learn", x: 150, y: 210, kind: "foundation" },
  { id: "model", label: "Models & params", lessonId: "ai-models-parameters", x: 160, y: 390, kind: "foundation" },
  { id: "vectors", label: "Vectors & shapes", lessonId: "math-scalars-vectors-matrices", x: 280, y: 300, kind: "foundation" },
  { id: "matmul", label: "Dot · Matmul", lessonId: "math-dot-and-matmul", x: 390, y: 300, kind: "foundation" },
  { id: "prob", label: "Probability · Softmax", lessonId: "math-probability-softmax-loss", x: 500, y: 230, kind: "core" },
  { id: "calc", label: "Gradients · Descent", lessonId: "math-calculus-gradients", x: 500, y: 380, kind: "core" },
  { id: "numpy", label: "NumPy arrays", lessonId: "python-numpy-arrays", x: 390, y: 140, kind: "foundation" },
  { id: "tensorops", label: "Tensor ops", lessonId: "python-tensor-ops", x: 500, y: 120, kind: "core" },
  { id: "neuron", label: "Neuron", lessonId: "nn-neuron", x: 620, y: 300, kind: "foundation" },
  { id: "layers", label: "Layers · Forward", lessonId: "nn-layers-forward", x: 730, y: 300, kind: "core" },
  { id: "tokens", label: "Tokens & IDs", lessonId: "lang-text-to-numbers", x: 620, y: 180, kind: "core" },
  { id: "bpe", label: "BPE · WordPiece", lessonId: "lang-bpe-wordpiece", x: 730, y: 130, kind: "core" },
  { id: "embed", label: "Embeddings", lessonId: "lang-embeddings-meaning", x: 730, y: 230, kind: "core" },
  { id: "pos", label: "Position · RoPE", lessonId: "lang-position-rope", x: 840, y: 180, kind: "core" },
  { id: "whyattn", label: "Why attention?", lessonId: "attn-why-attention", x: 840, y: 300, kind: "core" },
  { id: "qkv", label: "QKᵀ/√d · Softmax · V", lessonId: "attn-qkv-scaled", x: 950, y: 300, kind: "core" },
  { id: "mask", label: "Causal mask", lessonId: "attn-mask-mixing", x: 1050, y: 220, kind: "core" },
  { id: "heads", label: "Heads · GQA", lessonId: "attn-heads-gqa", x: 1050, y: 380, kind: "core" },
  { id: "block", label: "Transformer block", lessonId: "tr-block-anatomy", x: 1160, y: 300, kind: "core" },
  { id: "norm", label: "Norms", lessonId: "tr-norms", x: 1160, y: 170, kind: "core" },
  { id: "ffn", label: "GELU · SwiGLU · GeGLU", lessonId: "tr-ffn-variants", x: 1160, y: 440, kind: "core" },
  { id: "pipeline", label: "End-to-end GPT", lessonId: "build-pipeline", x: 1280, y: 300, kind: "core" },
  { id: "labs6", label: "Six lab rebuilds", lessonId: "build-five-more", x: 1400, y: 300, kind: "lab" },
  { id: "loss", label: "Cross-entropy loss", lessonId: "train-objective", x: 1280, y: 170, kind: "core" },
  { id: "backprop", label: "Backprop", lessonId: "train-backprop", x: 1400, y: 170, kind: "core" },
  { id: "adamw", label: "AdamW · Schedules", lessonId: "train-adamw-schedules", x: 1400, y: 430, kind: "core" },
  { id: "play", label: "Lab playback", lessonId: "train-lab-playback", x: 1520, y: 300, kind: "lab" },
  { id: "fan", label: "Sampling fan", lessonId: "infer-logits-sampling", x: 1520, y: 170, kind: "core" },
  { id: "loop", label: "Generation loop", lessonId: "infer-loop-seeds", x: 1630, y: 230, kind: "core" },
  { id: "kv", label: "KV cache", lessonId: "infer-kv-cache", x: 1630, y: 370, kind: "core" },
  { id: "scale", label: "Scaling · Counting", lessonId: "adv-scaling", x: 1740, y: 300, kind: "core" },
  { id: "align", label: "Alignment RLHF", lessonId: "adv-alignment", x: 1740, y: 170, kind: "core" },
  { id: "moe", label: "MoE · Efficiency", lessonId: "adv-efficiency-moe-quant", x: 1740, y: 440, kind: "core" },
];

const E = (from: string, to: string): GraphEdge => ({ from, to });
export const GRAPH_EDGES: GraphEdge[] = [
  E("ai", "learn"), E("ai", "model"), E("learn", "model"),
  E("model", "vectors"), E("vectors", "matmul"),
  E("matmul", "prob"), E("matmul", "neuron"),
  E("prob", "neuron"), E("calc", "neuron"),
  E("vectors", "numpy"), E("numpy", "tensorops"), E("tensorops", "layers"),
  E("neuron", "layers"), E("layers", "embed"),
  E("tokens", "bpe"), E("bpe", "embed"), E("embed", "pos"), E("pos", "whyattn"),
  E("whyattn", "qkv"), E("qkv", "mask"), E("qkv", "heads"),
  E("mask", "block"), E("heads", "block"), E("norm", "block"), E("ffn", "block"),
  E("block", "pipeline"), E("pipeline", "labs6"),
  E("prob", "loss"), E("calc", "backprop"), E("loss", "backprop"), E("backprop", "adamw"),
  E("pipeline", "loss"), E("labs6", "play"), E("adamw", "play"),
  E("play", "fan"), E("fan", "loop"), E("loop", "kv"), E("kv", "scale"),
  E("labs6", "scale"), E("play", "align"), E("labs6", "moe"), E("scale", "align"), E("scale", "moe"),
];
