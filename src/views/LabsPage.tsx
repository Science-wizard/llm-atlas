import MatrixPlayground from "../components/playgrounds/MatrixPlayground";
import NeuralPlayground from "../components/playgrounds/NeuralPlayground";
import TokenizerPlayground from "../components/playgrounds/TokenizerPlayground";
import AttentionPlayground from "../components/playgrounds/AttentionPlayground";
import TransformerExplorer from "../components/playgrounds/TransformerExplorer";
import SamplingPlayground from "../components/playgrounds/SamplingPlayground";
import TrainingPlayground from "../components/playgrounds/TrainingPlayground";
import { lessonHref } from "../content/lessons";

const LABS = [
  { id: "matrix", no: "01", name: "Neural Network Playground — Matrix", title: "Matrix Multiplication Playground", lesson: "math-dot-and-matmul", coord: "02.02", blurb: "Enter matrices; watch each output cell assemble as a dot product.", Comp: MatrixPlayground },
  { id: "neural", no: "02", name: "Neural Network Playground", title: "Neuron Playground", lesson: "nn-neuron", coord: "04.01", blurb: "Inputs, weights, bias and three bends. Feel saturation kill the slope.", Comp: NeuralPlayground },
  { id: "tokenizer", no: "03", name: "Tokenization Playground", title: "Tokenisation Playground", lesson: "lang-text-to-numbers", coord: "05.01", blurb: "Your sentence, cut four ways — tokens, IDs, lengths vs shelf size.", Comp: TokenizerPlayground },
  { id: "attention", no: "04", name: "Attention Playground", title: "Attention Playground", lesson: "attn-qkv-scaled", coord: "06.02", blurb: "The original toy matrix live: query × head × sharpness × causal mask.", Comp: AttentionPlayground },
  { id: "transformer", no: "05", name: "Transformer Explorer", title: "Architecture Explorer", lesson: "tr-block-anatomy", coord: "07.01", blurb: "Click each block station; read its shape contract and dial variants.", Comp: TransformerExplorer },
  { id: "sampling", no: "06", name: "Next-Token Prediction", title: "Sampling Fan & Generation Loop", lesson: "infer-logits-sampling", coord: "10.01", blurb: "Temperature, top-k/p and seeded rolls — plus a toy paragraph loop.", Comp: SamplingPlayground },
  { id: "training", no: "07", name: "Training Visualization", title: "Training Valley", lesson: "math-calculus-gradients", coord: "02.04", blurb: "Book 04's one-dial toy: step downhill, race learning rates.", Comp: TrainingPlayground },
];

export default function LabsPage({ focus }: { focus?: string }) {
  const list = focus ? LABS.filter((l) => l.id === focus) : LABS;
  return (
    <main className="paper-grid bg-paper page-in">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <p className="lab-kicker">Interactive demonstrations — educationally meaningful, not decorative</p>
        <h1 tabIndex={-1} id="labs-title" className="mt-2 font-display text-5xl font-extrabold text-ink">{focus ? LABS.find((l) => l.id === focus)?.title : "The seven labs"}</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink/75">Every number below is computed live from the formulas in the lessons — softmax, dot products, seeded rolls, gradient steps. Break things; the labs show their working.</p>

        {!focus && (
          <nav aria-label="Lab index" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LABS.map((l) => (
              <a key={l.id} href={`#/labs/${l.id}`} className="rounded-2xl border border-ink/15 bg-white/80 p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
                <span className="font-mono text-xs font-bold text-rust">LAB {l.no} · {l.coord}</span>
                <h2 className="mt-1 font-display text-xl font-bold text-ink">{l.title}</h2>
                <p className="mt-1 text-sm text-ink/70">{l.blurb}</p>
                <span className="mt-2 inline-block font-mono text-xs font-bold text-teal-deep">Open lab → · lesson {l.coord}</span>
              </a>
            ))}
          </nav>
        )}

        <div className="mt-10 space-y-12">
          {list.map((l) => (
            <section key={l.id} aria-labelledby={`lab-${l.id}-title`}>
              <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
                <h2 id={`lab-${l.id}-title`} className="font-display text-2xl font-bold text-ink"><span className="font-mono text-sm text-rust">Lab {l.no}</span> · {l.name}</h2>
                <a href={lessonHref(l.lesson)} className="font-bold text-teal-deep underline underline-offset-4">Lesson {l.coord} →</a>
              </div>
              <l.Comp />
            </section>
          ))}
        </div>
        {focus && <p className="mt-8"><a href="#/labs" className="chip-btn">← All seven labs</a></p>}
      </div>
    </main>
  );
}
