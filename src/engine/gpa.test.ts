import { describe, it, expect } from "vitest";
import { calculateGPA } from "./gpa";

describe("calculateGPA", () => {
  it("averages grade points correctly", () => {
    expect(calculateGPA(["HD", "DN", "CR"])).toBe(6.0);
  });
});