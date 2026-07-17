import { describe, it, expect } from "vitest";
import { requiredAverage, maxGet, solveBaselineMix, generateGradeMixes } from "./goals";
import type { Progress } from "./types";

const progress: Progress = { topicsDone: 9, currentGPA: 6.5, totalTopics: 24 };

describe("requiredAverage", () => {
  it("returns the average needed over remaining topics", () => {
    expect(requiredAverage(progress, 6.5)).toBe(6.5);
  });
});

describe("maxGet", () => {
  it("returns the highest possible GPA if all remaining topics are HD", () => {
    expect(maxGet(progress)).toBeCloseTo(6.8125, 4);
  });
});

describe("solveBaselineMix", () => {
  it("computes the HD topup needed with a DN baseline", () => {
    const result = solveBaselineMix(progress, 6.5, "DN");
    expect(result.hd).toBe(8);
    expect(result.rest).toBe(7);
    expect(result.restGrade).toBe("DN");
  });
});

describe("generateGradeMixes", () => {
  it("produces one mix per baseline grade for a target of 6.0", () => {
    const mixes = generateGradeMixes(progress, 6.0);
    expect(mixes).toEqual([
      { hd: 0, rest: 15, restGrade: "DN" },
      { hd: 6, rest: 9, restGrade: "CR" },
      { hd: 9, rest: 6, restGrade: "P" },
    ]);
  });
});