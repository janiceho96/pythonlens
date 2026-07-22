import { z } from "zod";

export const VariableChangeSchema = z.object({
  name: z.string(),
  previousValue: z.unknown(),
  currentValue: z.unknown(),
  valueType: z.string(),
});
export type VariableChange = z.infer<typeof VariableChangeSchema>;

export const ExecutionStepSchema = z.object({
  id: z.string(),
  stepNumber: z.number(),
  lineStart: z.number(),
  lineEnd: z.number(),
  description: z.string(),
  branchDecision: z.object({
    expression: z.string(),
    result: z.boolean(),
  }).optional(),
  variableChanges: z.array(VariableChangeSchema),
  output: z.string().optional(),
});
export type ExecutionStep = z.infer<typeof ExecutionStepSchema>;
