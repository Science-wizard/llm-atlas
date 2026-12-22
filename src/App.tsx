import { useEffect, useState } from "react";
import Home from "./views/Home";
import LessonView from "./views/LessonView";
import LabsPage from "./views/LabsPage";
import GraphPage from "./views/GraphPage";
import ModelsPage from "./views/ModelsPage";
import RepoPage from "./views/RepoPage";
import { ALL_LESSONS, lessonHref } from "./content/lessons";
import { clearProgress, useProgress } from "./lib/progress";

type Route =
  | { kind: "home" }
  | { kind: "lesson"; id: string }
  | { kind: "labs"; focus?: string }
  | { kind: "graph" }
  | { kind: "models" }
  | { kind: "repo" };

function parseRoute(hash: string): Route {
  const raw = hash.replace(/^#/, "").trim();
  if (!raw || raw === "/" || raw === "/home") return { kind: "home" };
  const lesson = raw.match(/^\/?lesson\/([a-z0-9-]+)$/);
  if (lesson && ALL_LESSONS.some((l) => l.id === lesson[1])) return { kind: "lesson", id: lesson[1] };
  const lab = raw.match(/^\/?labs(?:\/([a-z]+))?$/);
  if (lab) return { kind: "labs", focus: lab[1] };
  if (/^\/?graph$/.test(raw)) return { kind: "graph" };
  if (/^\/?models$/.test(raw)) return { kind: "models" };
  if (/^\/?repo$/.test(raw)) return { kind: "repo" };
  if (/^\/?learn$/.test(raw)) return { kind: "home" };
  return { kind: "home" };
}

const NAV = [
  { href: "#/", label: "Atlas" },
  { href: lessonHref(ALL_LESSONS[0].id), label: "Curriculum" },
  { href: "#/labs", label: "Labs" },
  { href: "#/graph", label: "Knowledge graph" },
  { href: "#/models", label: "Six models" },
  { href: "#/repo", label: "Original repo" },
];

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash || "#/");
  const progress = useProgress();
  const route = parseRoute(hash);

  useEffect(() => {
    const fn = () => setHash(window.location.hash || "#/");
    window.addEventListener("hashchange", fn);
    return () => window.removeEventListener("hashchange", fn);
  }, []);

  useEffect(() => {
    if (route.kind === "home") document.title = "LLM Atlas — Understand how intelligence is built";
    else if (route.kind === "labs") document.title = "Labs · LLM Atlas";
    else if (route.kind === "graph") document.title = "Knowledge graph · LLM Atlas";
    else if (route.kind === "models") document.title = "Six rebuilds compared · LLM Atlas";
    else if (route.kind === "repo") document.title = "Original implementation map · LLM Atlas";
    // lesson titles set in LessonView
  }, [route.kind]);

  const navActive = (href: string) => {
    if (href === "#/") return route.kind === "home";
    if (href.includes("/lesson/")) return route.kind === "lesson";
    return hash.startsWith(href.replace("#", "#"));
  };

  return (
    <div className="min-h-screen">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:font-bold">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-paper/10 bg-deep/95 text-paper backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] items-center gap-4 px-4 py-3 sm:px-6">
          <a href="#/" className="flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-gold" aria-hidden>
              <svg viewBox="0 0 36 36" className="h-6 w-6"><circle cx="18" cy="18" r="12" fill="none" stroke="#e8b44a" strokeWidth="2" /><path d="M18 6v24M6 18h24" stroke="#e8b44a" strokeWidth="1.4" /><circle cx="18" cy="18" r="2.5" fill="#f6f1e7" /></svg>
            </span>
            LLM&nbsp;Atlas
          </a>
          <nav aria-label="Primary" className="ml-auto hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} aria-current={navActive(n.href) ? "page" : undefined}
                className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${navActive(n.href) ? "bg-gold text-ink" : "text-paper/75 hover:bg-paper/10 hover:text-paper"}`}>
                {n.label}
              </a>
            ))}
          </nav>
          <span className="ml-auto font-mono text-xs font-bold text-paper/60 lg:ml-3" aria-label={`${progress.visited.length} lessons visited`}>{progress.visited.length}/{ALL_LESSONS.length} ✓</span>
        </div>
        <nav aria-label="Primary mobile" className="flex gap-1 overflow-x-auto px-4 pb-3 lg:hidden">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} aria-current={navActive(n.href) ? "page" : undefined}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold ${navActive(n.href) ? "bg-gold text-ink" : "bg-paper/10 text-paper/85"}`}>
              {n.label}
            </a>
          ))}
        </nav>
      </header>

      <div id="main-content">
        {route.kind === "home" && <Home />}
        {route.kind === "lesson" && <LessonView lessonId={route.id} />}
        {route.kind === "labs" && <LabsPage focus={route.focus} />}
        {route.kind === "graph" && <GraphPage />}
        {route.kind === "models" && <ModelsPage />}
        {route.kind === "repo" && <RepoPage />}
      </div>

      <footer className="bg-deep text-paper">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="font-display text-2xl font-extrabold">LLM Atlas</p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-paper/65">Inside the Intelligence — from zero to understanding large language models. Don't just use intelligence. Understand how it is engineered.</p>
              <button onClick={() => { clearProgress(); }} className="mt-4 rounded-full border border-paper/30 px-4 py-1.5 text-xs font-bold text-paper/70 hover:border-paper/70">Clear saved progress</button>
            </div>
            <nav aria-label="Footer">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-gold">Route</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li><a className="text-paper/75 hover:text-paper" href="#/">Home &amp; roadmap</a></li>
                <li><a className="text-paper/75 hover:text-paper" href={lessonHref(ALL_LESSONS[0].id)}>Start: 01.01 What is intelligence?</a></li>
                <li><a className="text-paper/75 hover:text-paper" href="#/labs">Seven labs</a></li>
                <li><a className="text-paper/75 hover:text-paper" href="#/graph">Knowledge graph</a></li>
                <li><a className="text-paper/75 hover:text-paper" href="#/models">Six rebuilds compared</a></li>
                <li><a className="text-paper/75 hover:text-paper" href="#/repo">Original implementation map</a></li>
              </ul>
            </nav>
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-gold">Source of truth</p>
              <p className="mt-3 text-sm leading-relaxed text-paper/75">
                Built as a companion to <a href="https://github.com/Abhinav-Prabhakar/LLMsExplained" target="_blank" rel="noreferrer" className="font-bold text-paper underline decoration-gold underline-offset-4">Abhinav Prabhakar's LLMsExplained</a> (MIT) —
                Field Notes + Building LLM in Python + NumPy. Progress is stored only in this browser (<span className="font-mono text-xs">llmatlas.progress.v1</span>). No backend, no accounts.
              </p>
              <p className="mt-3 font-mono text-xs text-paper/45">llm-atlas · Science-wizard · Pages: main/docs</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
