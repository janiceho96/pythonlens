# PythonLens Explanation Schema Contract

All code analysis data structures in PythonLens are validated using strict **Zod** schemas defined in `lib/schema/analysis.ts`.

## Core Type Definitions

```typescript
type CodeAnalysis = {
  language: "python";
  summary: ProgramSummary;
  blocks: CodeBlockExplanation[];
  controlFlow: FlowGraph;
  dataFlow: FlowGraph;
  executionTrace: ExecutionStep[];
  concepts: ConceptExplanation[];
  possibleErrors: PossibleError[];
  improvements: ImprovementSuggestion[];
  interviewExplanation: InterviewExplanation;
};
```

## Validation & Integrity
All sample datasets and API payloads undergo Zod `.safeParse()` validation before rendering to eliminate runtime null pointer and type errors.
