import { describe, expect, it } from "vitest";
import { ALL_LESSONS, lessonsForModule } from "./lessons";
import { MODULES } from "./curriculum";
import { MODELS } from "./models";
import { REPO_MAP } from "./repoMap";
import { GRAPH_EDGES, GRAPH_NODES } from "./knowledgeGraph";

describe("curriculum integrity", () => {
  it("has 11 modules and 44 lessons, 4 per module except advanced structure", () => {
    expect(MODULES.length).toBe(11);
    expect(ALL_LESSONS.length).toBe(44);
    for (const m of MODULES) expect(lessonsForModule(m.id).length).toBe(4);
  });
  it("every lesson is complete: objectives, why, sections, takeaways, quiz", () => {
    for (const l of ALL_LESSONS) {
      expect(l.objectives.length, l.id).toBeGreaterThanOrEqual(3);
      expect(l.why.length, l.id).toBeGreaterThan(80);
      expect(l.sections.length, l.id).toBeGreaterThanOrEqual(2);
      expect(l.takeaways.length, l.id).toBe(3);
      expect(l.repoLinks.length, l.id).toBeGreaterThanOrEqual(1);
      expect(l.quiz.length, l.id).toBe(2);
      for (const q of l.quiz) {
        expect(q.options.filter((o) => o.correct).length, `${l.id}: ${q.q}`).toBe(1);
        expect(q.options.length).toBeGreaterThanOrEqual(3);
      }
      for (const s of l.sections) {
        expect(s.body.join(" ").length, `${l.id}/${s.heading}`).toBeGreaterThan(40);
      }
    }
  });
  it("coords are sequential and unique", () => {
    const coords = ALL_LESSONS.map((l) => l.coord);
    expect(new Set(coords).size).toBe(44);
    expect(coords[0]).toBe("01.01");
    expect(coords[43]).toBe("11.04");
  });
  it("models: six rebuilds with descending lab losses", () => {
    expect(MODELS.length).toBe(6);
    for (const m of MODELS) {
      expect(m.lossEnd).toBeLessThan(m.lossStart);
      expect(m.lossEnd).toBeLessThan(0.1);
      expect(m.tinyParams).toBeGreaterThan(0);
      expect(m.lossCurve.length).toBeGreaterThan(10);
    }
  });
  it("repo map paths look like real repo paths", () => {
    for (const r of REPO_MAP) {
      expect(r.paths.length).toBeGreaterThanOrEqual(1);
      for (const p of r.paths) expect(p).toMatch(/^(src|scripts)\//);
    }
  });
  it("knowledge graph nodes/edges reference real lessons", () => {
    const ids = new Set(ALL_LESSONS.map((l) => l.id));
    for (const n of GRAPH_NODES) if (n.lessonId) expect(ids.has(n.lessonId), n.id).toBe(true);
    const nodeIds = new Set(GRAPH_NODES.map((n) => n.id));
    for (const e of GRAPH_EDGES) { expect(nodeIds.has(e.from)).toBe(true); expect(nodeIds.has(e.to)).toBe(true); }
  });
});
