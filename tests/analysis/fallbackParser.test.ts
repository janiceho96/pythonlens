import { describe, it, expect } from "vitest";
import { analyzeCode } from "@/lib/analysis/analyzeCode";
import { CodeAnalysisSchema } from "@/lib/schema/analysis";

describe("Fallback Python Parser & Analyzer", () => {
  it("generates a valid analysis for custom Python code", async () => {
    const customCode = `x = 10\ny = 20\nif x < y:\n    print("x is smaller")`;
    const analysis = await analyzeCode(customCode, "beginner");
    const validation = CodeAnalysisSchema.safeParse(analysis);
    expect(validation.success, `Validation failed: ${JSON.stringify(validation.error?.format())}`).toBe(true);
    expect(analysis.blocks.length).toBeGreaterThan(0);
    expect(analysis.executionTrace.length).toBeGreaterThan(0);
  });
});
