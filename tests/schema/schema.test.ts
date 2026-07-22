import { describe, it, expect } from "vitest";
import { CodeAnalysisSchema } from "@/lib/schema/analysis";

describe("CodeAnalysisSchema validation", () => {
  it("validates a minimal valid object", () => {
    const sample = {
      language: "python",
      summary: {
        purpose: "Test program",
        inputs: [],
        processingStages: ["Stage 1"],
        outputs: ["Output 1"],
        libraries: [],
        assumptions: [],
        difficulty: "beginner",
      },
      blocks: [],
      controlFlow: { nodes: [], edges: [] },
      dataFlow: { nodes: [], edges: [] },
      executionTrace: [],
      concepts: [],
      possibleErrors: [],
      improvements: [],
      interviewExplanation: {
        thirtySecondPitch: "Pitch",
        ninetySecondPitch: "Long Pitch",
        businessValue: "Value",
        keyDecisions: [],
        challengesAndSolutions: [],
        questionsAndAnswers: [],
        skillsDemonstrated: [],
      },
    };

    const parsed = CodeAnalysisSchema.safeParse(sample);
    expect(parsed.success).toBe(true);
  });
});
