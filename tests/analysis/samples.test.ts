import { describe, it, expect } from "vitest";
import { SAMPLES } from "@/lib/samples";
import { CodeAnalysisSchema } from "@/lib/schema/analysis";

describe("Sample registry integrity", () => {
  it("validates all 4 samples against CodeAnalysisSchema", () => {
    expect(SAMPLES.length).toBe(4);
    for (const sample of SAMPLES) {
      const result = CodeAnalysisSchema.safeParse(sample.analysis);
      expect(
        result.success,
        `Sample ${sample.id} failed validation: ${JSON.stringify(result.error?.format())}`
      ).toBe(true);
    }
  });
});
