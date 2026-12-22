import { useEffect, useState } from "react";

const KEY = "llmatlas.progress.v1";

export interface ProgressState {
  visited: string[];
  last: string | null;
  updatedAt: number;
}

function read(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { visited: [], last: null, updatedAt: 0 };
    const v = JSON.parse(raw) as ProgressState;
    return { visited: Array.isArray(v.visited) ? v.visited : [], last: v.last ?? null, updatedAt: v.updatedAt ?? 0 };
  } catch {
    return { visited: [], last: null, updatedAt: 0 };
  }
}

export function markVisited(routeKey: string): void {
  try {
    const s = read();
    const visited = s.visited.includes(routeKey) ? s.visited : [...s.visited, routeKey];
    localStorage.setItem(KEY, JSON.stringify({ visited, last: routeKey, updatedAt: Date.now() }));
    window.dispatchEvent(new Event("llmatlas-progress"));
  } catch { /* storage unavailable: progress is best-effort */ }
}

export function clearProgress(): void {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
  window.dispatchEvent(new Event("llmatlas-progress"));
}

export function useProgress(): ProgressState {
  const [s, setS] = useState<ProgressState>(() => read());
  useEffect(() => {
    const fn = () => setS(read());
    window.addEventListener("llmatlas-progress", fn);
    window.addEventListener("storage", fn);
    return () => { window.removeEventListener("llmatlas-progress", fn); window.removeEventListener("storage", fn); };
  }, []);
  return s;
}
