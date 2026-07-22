import { describe, it, expect } from "vitest";
import { AnalyzeRequestSchema } from "@/lib/schema/api";

describe("API Schema Validation", () => {
  it("validates valid payload", () => {
    const payload = {
      language: "python",
      code: "x = 1",
      mode: "beginner",
    };

    const parsed = AnalyzeRequestSchema.safeParse(payload);
    expect(parsed.success).toBe(true);
  });

  it("rejects empty code", () => {
    const payload = {
      language: "python",
      code: "",
      mode: "beginner",
    };

    const parsed = AnalyzeRequestSchema.safeParse(payload);
    expect(parsed.success).toBe(false);
  });
});
