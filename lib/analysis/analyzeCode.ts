import { CodeAnalysis, ExplanationMode } from "../schema/analysis";
import { matchSample } from "./matchSample";
import { buildFallbackAnalysis } from "./buildFallbackAnalysis";
import { generateAIExplanation } from "../providers/explanation/aiExplanationProvider";

export async function analyzeCode(
  code: string,
  mode: ExplanationMode = "beginner"
): Promise<CodeAnalysis> {
  // 1. Check if code matches one of the pre-built samples
  const matched = matchSample(code);
  if (matched) {
    return matched.analysis;
  }

  // 2. Attempt AI-generated analysis if GEMINI_API_KEY is configured
  const aiAnalysis = await generateAIExplanation(code, mode);
  if (aiAnalysis) {
    return aiAnalysis;
  }

  // 3. Fallback to deterministic AST parser analysis
  return buildFallbackAnalysis(code, mode);
}
