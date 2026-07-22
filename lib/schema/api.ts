import { z } from "zod";
import { CodeAnalysisSchema, ExplanationModeSchema } from "./analysis";

export const AnalyzeRequestSchema = z.object({
  language: z.literal("python"),
  code: z.string().min(1, "Code cannot be empty"),
  mode: ExplanationModeSchema.default("beginner"),
});
export type AnalyzeRequest = z.infer<typeof AnalyzeRequestSchema>;

export const AnalyzeResponseSchema = z.object({
  analysis: CodeAnalysisSchema,
});
export type AnalyzeResponse = z.infer<typeof AnalyzeResponseSchema>;
