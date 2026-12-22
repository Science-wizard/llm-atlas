# LLM Atlas

### Inside the Intelligence — From Zero to Understanding Large Language Models

> Don't just use intelligence. Understand how it is engineered.

**Live site:** https://science-wizard.github.io/llm-atlas/

LLM Atlas is an interactive educational companion to **[LLMsExplained](https://github.com/Abhinav-Prabhakar/LLMsExplained)** by Abhinav Prabhakar — the hand-drawn library that rebuilds GPT-2, Llama 3, BERT, Mixtral, Qwen 2.5 and Gemma 2 from scratch in Python + NumPy.

The original repo owns implementation and experiments. This repo owns explanation: prerequisites, mathematics, live playgrounds, a knowledge graph, progress tracking, and a verified map from every concept to the exact original file.

> The original build brief is preserved verbatim in [`BRIEF.md`](./BRIEF.md).
> Phase-1 repository intelligence (structure, canons, lab results, gaps) is in [`REPOSITORY_ANALYSIS.md`](./REPOSITORY_ANALYSIS.md).

## What's inside

- **11 modules, 44 lessons** — Foundations of AI → Mathematics → Python & Compute → Neural Networks → Language → Attention → Transformer → Building a LM → Training → Inference → Advanced Engineering. Every lesson: why-first framing, objectives, symbol-by-symbol equations with worked numbers, runnable Python, takeaways, connections, and knowledge checks with nudges (never red crosses).
- **7 live labs** — Matrix Multiplication, Neuron, Tokenisation, Attention Spotlight (the original's toy matrix, replayed live), Transformer Explorer, Sampling Fan + Generation Loop, Training Valley (Book 04's one-dial toy). All arithmetic is computed in-browser from the lesson formulas.
- **Knowledge graph** — 34 concepts with prerequisite edges; click a node to see what to learn before/after and jump to the lesson.
- **Six rebuilds compared** — Tiny vs full parameter censuses, attention/FFN/norm/head dials, and loss sparks sampled from each original `tinyRun.json` lab run (700–1,500 steps, ~5.5 → ~0.07).
- **Original implementation explorer** — concept → file map (73 verified paths in `src/`, `scripts/`, course canons and saved lab JSON). Atlas-only foundations are labelled *supplementary* and never presented as original content.
- **Progress without accounts** — visited lessons in `localStorage` (`llmatlas.progress.v1`), continue-where-you-left-off on the homepage.

## Run it

```
npm install
npm run dev      # http://localhost:5173
npm test         # core maths + curriculum integrity (14 tests)
npm run build    # writes docs/index.html (single file)
npm run preview  # serve the built site
```

Routes are plain hashes: `#/` home · `#/lesson/<id>` (44 lessons) · `#/labs[/<id>]` · `#/graph` · `#/models` · `#/repo`.

## Deploy (GitHub Pages)

The production build is one self-contained `docs/index.html` (Vite + `vite-plugin-singlefile`), committed on `main`:

1. `npm run build`
2. Commit `docs/` on `main` and push.
3. Repo **Settings → Pages**: Source = **Deploy from a branch**, Branch = `main`, Folder = `/docs`.

No CI workflows, no `gh-pages` branch, no backend.

## Credit & licence

- Source of truth: [Abhinav-Prabhakar/LLMsExplained](https://github.com/Abhinav-Prabhakar/LLMsExplained) (MIT) — Field Notes (7 books, 56 chapters) and Building LLM (6 courses, 144 chapters), plus six Python+NumPy lab scripts with saved runs.
- Atlas reuses its toy-sentence attention matrix, sampler canon and published canons with attribution on every page that uses them. Atlas foundations (AI taxonomy, maths primers, perceptron ladder, PyTorch/distributed/quantisation/RAG orientation) are labelled supplementary.
- This site: built for Science-wizard/llm-atlas. See individual files.
