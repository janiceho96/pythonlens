import { z } from "zod";
import { ExecutionStepSchema } from "./execution";

export const ExplanationModeSchema = z.enum([
  "beginner",
  "practical",
  "technical",
  "business",
  "debug",
  "interview",
]);
export type ExplanationMode = z.infer<typeof ExplanationModeSchema>;

export const ProgramSummarySchema = z.object({
  purpose: z.string(),
  inputs: z.array(z.string()),
  processingStages: z.array(z.string()),
  outputs: z.array(z.string()),
  libraries: z.array(z.string()),
  assumptions: z.array(z.string()),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]),
});
export type ProgramSummary = z.infer<typeof ProgramSummarySchema>;

export const CodeBlockExplanationSchema = z.object({
  id: z.string(),
  lineStart: z.number(),
  lineEnd: z.number(),
  code: z.string(),
  title: z.string(),
  plainMeaning: z.record(ExplanationModeSchema, z.string()),
  whyItExists: z.string(),
  syntaxParts: z.array(z.object({
    code: z.string(),
    meaning: z.string(),
  })),
  inputs: z.array(z.string()),
  outputs: z.array(z.string()),
  variablesCreated: z.array(z.string()),
  variablesModified: z.array(z.string()),
  concepts: z.array(z.string()),
  analogy: z.string().optional(),
  commonMistake: z.string().optional(),
  possibleErrors: z.array(z.string()),
  simplerEquivalent: z.string().optional(),
});
export type CodeBlockExplanation = z.infer<typeof CodeBlockExplanationSchema>;

export const FlowNodeSchema = z.object({
  id: z.string(),
  label: z.string(),
  type: z.enum(["start", "statement", "condition", "loop", "function", "return", "end", "transform"]),
  lineStart: z.number().optional(),
  lineEnd: z.number().optional(),
});
export type FlowNode = z.infer<typeof FlowNodeSchema>;

export const FlowEdgeSchema = z.object({
  id: z.string(),
  source: z.string(),
  target: z.string(),
  label: z.string().optional(),
});
export type FlowEdge = z.infer<typeof FlowEdgeSchema>;

export const FlowGraphSchema = z.object({
  nodes: z.array(FlowNodeSchema),
  edges: z.array(FlowEdgeSchema),
});
export type FlowGraph = z.infer<typeof FlowGraphSchema>;

export const ConceptExplanationSchema = z.object({
  id: z.string(),
  name: z.string(),
  definition: z.string(),
  mentalModel: z.string(),
  syntaxPattern: z.string(),
  whereInCode: z.string(),
  example: z.string(),
  misconception: z.string(),
});
export type ConceptExplanation = z.infer<typeof ConceptExplanationSchema>;

export const PossibleErrorSchema = z.object({
  id: z.string(),
  title: z.string(),
  line: z.number(),
  whyItHappens: z.string(),
  exampleMessage: z.string(),
  howToInspect: z.string(),
  possibleFix: z.string(),
  prevention: z.string(),
});
export type PossibleError = z.infer<typeof PossibleErrorSchema>;

export const ImprovementSuggestionSchema = z.object({
  id: z.string(),
  category: z.enum(["correctness", "readability", "performance", "maintainability", "robustness", "security"]),
  currentApproach: z.string(),
  problem: z.string(),
  suggestedChange: z.string(),
  whyItHelps: z.string(),
  tradeOff: z.string(),
});
export type ImprovementSuggestion = z.infer<typeof ImprovementSuggestionSchema>;

export const InterviewExplanationSchema = z.object({
  thirtySecondPitch: z.string(),
  ninetySecondPitch: z.string(),
  businessValue: z.string(),
  keyDecisions: z.array(z.string()),
  challengesAndSolutions: z.array(z.object({
    challenge: z.string(),
    solution: z.string(),
  })),
  questionsAndAnswers: z.array(z.object({
    question: z.string(),
    answer: z.string(),
  })),
  skillsDemonstrated: z.array(z.string()),
});
export type InterviewExplanation = z.infer<typeof InterviewExplanationSchema>;

export const CodeAnalysisSchema = z.object({
  language: z.literal("python"),
  summary: ProgramSummarySchema,
  blocks: z.array(CodeBlockExplanationSchema),
  controlFlow: FlowGraphSchema,
  dataFlow: FlowGraphSchema,
  executionTrace: z.array(ExecutionStepSchema),
  concepts: z.array(ConceptExplanationSchema),
  possibleErrors: z.array(PossibleErrorSchema),
  improvements: z.array(ImprovementSuggestionSchema),
  interviewExplanation: InterviewExplanationSchema,
});
export type CodeAnalysis = z.infer<typeof CodeAnalysisSchema>;
