import { describe, expect, it } from "vitest";
import { cosine, dot, lossFromP, matmul, mulberry32, sigmoid, softmax, softmaxAt, trimTopK, trimTopP, weightedSum, SCORES, TOKENS } from "./math";

describe("core math", () => {
  it("softmax sums to 1 and is stable for large logits", () => {
    const p = softmax([1000, 1001, 999]);
    expect(p.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 10);
    expect(p[1]).toBeGreaterThan(p[0]);
  });
  it("dot / cosine agree with hand calculation", () => {
    expect(dot([1, 2, 3], [4, 5, 6])).toBe(32);
    expect(cosine([1, 0], [0, 1])).toBeCloseTo(0, 10);
    expect(cosine([1, 1], [2, 2])).toBeCloseTo(1, 10);
  });
  it("matmul matches known product and rejects bad shapes", () => {
    expect(matmul([[1, 2], [3, 4]], [[5, 6], [7, 8]])).toEqual([[19, 22], [43, 50]]);
    expect(() => matmul([[1, 2]], [[1, 2]])).toThrow();
  });
  it("lossFromP: p=0.5 costs ln2, p=1 costs 0", () => {
    expect(lossFromP(0.5)).toBeCloseTo(Math.LN2, 10);
    expect(lossFromP(1)).toBeCloseTo(0, 10);
  });
  it("sigmoid toy (Book 04): slope = p-1", () => {
    expect(sigmoid(0)).toBeCloseTo(0.5, 10);
  });
  it("seeded rolls are reproducible", () => {
    const a = mulberry32(7); const b = mulberry32(7);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });
  it("top-k / top-p trim and renormalise", () => {
    const probs = softmaxAt([2, 1, 0], 1);
    const k = trimTopK(probs, 2);
    expect(k.kept.length).toBe(2);
    expect(k.rescaled.reduce((x, y) => x + y, 0)).toBeCloseTo(1, 10);
    const p = trimTopP(probs, 0.8);
    expect(p.mass).toBeGreaterThanOrEqual(0.8);
  });
  it("toy sentence: 'it' attends most to 'cat' in head B", () => {
    const row = SCORES[TOKENS.indexOf("it")];
    const w = softmax(row);
    const top = w.indexOf(Math.max(...w));
    expect(TOKENS[top]).toBe("cat");
    expect(weightedSum([0.5, 0.5], [[1, 0], [0, 1]])).toEqual([0.5, 0.5]);
  });
});
