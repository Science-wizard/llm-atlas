// The six Building LLM rebuilds — numbers verified against LLMsExplained
// src/<course>/data.ts, src/content/seriesChanges.ts and src/<course>/lab/tinyRun.json.
// Loss curves below are sampled points from each tinyRun.json loss_steps.

export interface LabLoss { step: number; loss: number }

export interface RebuildModel {
  id: string;
  no: string;
  name: string;
  tagline: string;
  tinyParams: number;
  tinyLabel: string;
  fullLabel: string;
  fullParams: number;
  vocab: string;
  attention: string;
  ffn: string;
  norm: string;
  head: string;
  position: string;
  prompt: string;
  topToken: string;
  labScript: string;
  labSteps: number;
  lossStart: number;
  lossEnd: number;
  lossCurve: LabLoss[];
  courseHash: string;
  keyIdea: string;
  changed: string;
  color: string;
}

const L = (pairs: [number, number][]): LabLoss[] => pairs.map(([step, loss]) => ({ step, loss }));

export const MODELS: RebuildModel[] = [
  {
    id: "gpt2", no: "01", name: "GPT-2", tagline: "The bench every build starts from",
    tinyParams: 120576, tinyLabel: "Tiny GPT-2 · 120,576 params · byte vocab 256 · d64 · 2 layers · 4 heads",
    fullLabel: "GPT-2 small", fullParams: 124439808, vocab: "50,257 BPE pieces (real) · 256 bytes (tiny lab)",
    attention: "Causal multi-head (12×64 real · 4×16 tiny)", ffn: "GELU MLP, 4× wide (3072 real · 256 tiny)",
    norm: "LayerNorm (pre-LN)", head: "Tied embedding = lm_head", position: "Learned absolute, 1024 ctx (64 tiny)",
    prompt: "the cat sat on the", topToken: " mat",
    labScript: "scripts/tiny_gpt2_lab.py", labSteps: 800, lossStart: 5.545592, lossEnd: 0.078682,
    lossCurve: L([[0,5.545592],[30,2.97948],[70,1.894205],[100,1.482315],[130,1.102526],[170,0.559999],[200,0.415141],[230,0.276996],[270,0.238562],[300,0.19939],[330,0.183382],[370,0.163176],[400,0.148014],[430,0.131225],[470,0.118371],[500,0.118577],[530,0.110173],[570,0.101871],[600,0.093966],[630,0.087447],[670,0.084305],[700,0.080899],[730,0.082062],[770,0.077308],[800,0.078682]]),
    courseHash: "#gpt2/1/0", keyIdea: "One job — guess the next token. Learned positions, GELU, tied head.",
    changed: "Course 01 sets the bench: byte-level tiny model, manual gradients, AdamW. Grad-check max rel. error 8.1×10⁻⁷.",
    color: "#1f6f5b",
  },
  {
    id: "llama3", no: "02", name: "Llama 3", tagline: "Same job, cleaner signals",
    tinyParams: 125248, tinyLabel: "Tiny Llama · 125,248 params · d64 · 2L · 4Q/2KV",
    fullLabel: "Llama 3 8B (70B also scaled in course)", fullParams: 8030261248, vocab: "128,256 pieces (real) · 256 bytes (tiny)",
    attention: "Grouped-query: 32Q share 8KV (real) · 4Q/2KV tiny", ffn: "SwiGLU, hidden 14,336 real · 176 tiny",
    norm: "RMSNorm, no bias, ε=1e-5", head: "Untied lm_head", position: "RoPE θ=500,000 (no added position vectors)",
    prompt: "the harbor at dawn was", topToken: " quiet",
    labScript: "scripts/tiny_llama_lab.py", labSteps: 700, lossStart: 5.505625, lossEnd: 0.070651,
    lossCurve: L([[0,5.505625],[30,2.636779],[60,0.829993],[90,0.334672],[120,0.185939],[150,0.131077],[175,0.12538],[200,0.122823],[230,0.112221],[260,0.109484],[290,0.103456],[320,0.093347],[350,0.092473],[380,0.085963],[410,0.085933],[440,0.085499],[470,0.082498],[500,0.089289],[525,0.082009],[550,0.076126],[580,0.079286],[610,0.076137],[640,0.077054],[670,0.075544],[700,0.070651]]),
    courseHash: "#llama3/1/0", keyIdea: "RMSNorm + RoPE + GQA + SwiGLU — every GPT-2 part swapped, job unchanged.",
    changed: "GQA makes the KV cache 4× smaller than multi-head attention at the same size.",
    color: "#3e4b86",
  },
  {
    id: "bert", no: "03", name: "BERT", tagline: "The two-way reader — no next token",
    tinyParams: 129798, tinyLabel: "Tiny BERT · 129,798 params · vocab 260 · d64 · 2L · 4H",
    fullLabel: "BERT-base (large also scaled)", fullParams: 110106428, vocab: "30,522 WordPiece + [CLS]/[SEP]/[MASK] (real)",
    attention: "Bidirectional multi-head — every token sees both sides", ffn: "GELU MLP 768→3,072→768 (256 tiny)",
    norm: "Post-LayerNorm (after each residual add)", head: "Tied MLM decoder + [CLS] pooler",
    position: "Learned + segment (A/B) embeddings",
    prompt: "[CLS] the cat sat on the [MASK] [SEP]", topToken: "mat",
    labScript: "scripts/tiny_bert_lab.py", labSteps: 1500, lossStart: 5.559114, lossEnd: 0.088986,
    lossCurve: L([[0,5.559114],[60,2.995264],[130,2.575598],[190,2.383366],[250,2.187743],[320,1.93952],[375,1.793045],[430,1.591515],[500,1.680956],[560,1.349002],[620,1.005284],[690,0.908231],[750,0.797025],[810,0.73465],[880,0.578098],[940,0.400549],[1000,0.384761],[1070,0.226659],[1125,0.296172],[1180,0.178556],[1250,0.15842],[1310,0.118675],[1370,0.106764],[1440,0.098386],[1500,0.088986]]),
    courseHash: "#bert/1/0", keyIdea: "Fill the blank, don't continue the sentence. 15% masked, 80/10/10 rule.",
    changed: "Direction flips: no causal mask. Loss counts only at masked slots; tied dictionary gets blame from both doors.",
    color: "#7a5236",
  },
  {
    id: "mixtral", no: "04", name: "Mixtral", tagline: "Eight experts, pick two",
    tinyParams: 255296, tinyLabel: "Tiny Mixtral · 255,296 total · 107,840 active · 8 experts top-2",
    fullLabel: "Mixtral 8×7B", fullParams: 46702792704, vocab: "32,000 SentencePiece (real) · 256 bytes (tiny)",
    attention: "Shared causal GQA 32Q/8KV (real) · 4Q/2KV tiny", ffn: "8× SwiGLU experts/layer, top-2 router",
    norm: "RMSNorm", head: "Untied (Llama-style)", position: "RoPE θ=1,000,000",
    prompt: "the train pulled into the", topToken: " station",
    labScript: "scripts/tiny_mixtral_lab.py", labSteps: 700, lossStart: 5.569694, lossEnd: 0.076482,
    lossCurve: L([[0,5.569694],[30,2.602686],[60,1.304167],[90,0.824016],[120,0.478581],[150,0.289101],[175,0.229744],[200,0.210692],[230,0.177155],[260,0.172947],[290,0.146338],[320,0.138063],[350,0.13058],[380,0.115752],[410,0.103254],[440,0.104114],[470,0.090597],[500,0.09269],[525,0.087506],[550,0.083327],[580,0.08518],[610,0.079306],[640,0.078791],[670,0.076402],[700,0.076482]]),
    courseHash: "#mixtral/1/0", keyIdea: "Dense attention stays shared; the feed-forward becomes a sparse switchboard.",
    changed: "46.7B installed but only 12.88B awake per token (ratio 3.63×). Tiny: 42.2% active. Router canon gates [0.622, 0.378].",
    color: "#5f682f",
  },
  {
    id: "qwen", no: "05", name: "Qwen 2.5", tagline: "Llama's frame, plus biases where they matter",
    tinyParams: 125504, tinyLabel: "Tiny Qwen · 125,504 params (= Tiny Llama + 256) · 4Q/2KV",
    fullLabel: "Qwen2.5-7B (72B scaled; family 0.5B–72B)", fullParams: 7615616512, vocab: "152,064 pieces (real) · 256 bytes (tiny)",
    attention: "GQA 28Q/4KV group 7 (7B)", ffn: "SwiGLU hidden 18,944 (7B) · 176 tiny",
    norm: "RMSNorm ε=1e-6 (7B)", head: "Untied lm_head", position: "RoPE θ=1,000,000; 131,072 ctx (7B)",
    prompt: "the lantern merchant opened the", topToken: " stall",
    labScript: "scripts/tiny_qwen_lab.py", labSteps: 700, lossStart: 5.513595, lossEnd: 0.075409,
    lossCurve: L([[0,5.513595],[30,2.563144],[60,0.81186],[90,0.31565],[120,0.176257],[150,0.112678],[175,0.112618],[200,0.111878],[230,0.105769],[260,0.102251],[290,0.107277],[320,0.097339],[350,0.093943],[380,0.088733],[410,0.085843],[440,0.084429],[470,0.082885],[500,0.081095],[525,0.082885],[550,0.082014],[580,0.080038],[610,0.077225],[640,0.079729],[670,0.075282],[700,0.075409]]),
    courseHash: "#qwen/1/0", keyIdea: "One dense block again — but Q, K and V projections learn their own biases (4,608/layer on 7B).",
    changed: "Router removed. Tiny Qwen is exactly 256 numbers more than Tiny Llama: 128 biases/layer × 2 layers.",
    color: "#6b2d4e",
  },
  {
    id: "gemma", no: "06", name: "Gemma 2", tagline: "Near lens, far lens, soft caps",
    tinyParams: 139840, tinyLabel: "Tiny Gemma · 139,840 params · alternating local/global · 4Q/2KV",
    fullLabel: "Gemma 2 2B (9B, 27B also scaled)", fullParams: 2614341888, vocab: "256,000 SentencePiece (real) · 256 bytes (tiny)",
    attention: "Local sliding-window (tiny window 8; real 2B window 4,096) alternates with global GQA", ffn: "GeGLU — tanh-GELU gate × up → down, hidden 256 tiny · 9,216 (2B)",
    norm: "RMSNorm (1+w), 4 per block (pre+post ×2 sublayers)", head: "Tied, final logits softcap 30·tanh(z/30)",
    position: "RoPE θ=10,000; embeddings scaled ×√64=8 (tiny)",
    prompt: "the glassblower shaped the", topToken: " lens",
    labScript: "scripts/tiny_gemma_lab.py", labSteps: 700, lossStart: 5.54448, lossEnd: 0.074257,
    lossCurve: L([[0,5.54448],[30,2.74156],[60,0.708467],[90,0.237777],[120,0.174653],[150,0.138368],[175,0.12656],[200,0.118477],[230,0.113861],[260,0.1095],[290,0.110969],[320,0.102224],[350,0.095892],[380,0.08301],[410,0.082213],[440,0.080684],[470,0.081512],[500,0.079858],[525,0.079055],[550,0.075208],[580,0.07435],[610,0.073983],[640,0.072309],[670,0.073226],[700,0.074257]]),
    courseHash: "#gemma/1/0", keyIdea: "Attention scores soft-capped at 50·tanh(s/50); near layers look back 8, far layers look everywhere.",
    changed: "No biases anywhere. Attention width (8×256=2,048 on 2B) differs from hidden width 2,304 — the course counts both.",
    color: "#2a6e8a",
  },
];

export const ORIGINAL_SITE = "https://abhinav-prabhakar.github.io/LLMsExplained/";
export const ORIGINAL_REPO = "https://github.com/Abhinav-Prabhakar/LLMsExplained";
export function originalFile(path: string): string {
  return `${ORIGINAL_REPO}/blob/main/${path}`;
}
export function originalCourse(courseHash: string): string {
  return `${ORIGINAL_SITE}${courseHash}`;
}
