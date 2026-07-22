# PythonLens Design Specification

**Date:** 2026-07-21  
**Status:** Approved  
**Author:** Antigravity AI  

---

## 1. Overview & Goals

**PythonLens** is an interactive Python learning and visualization platform designed for beginner-to-intermediate developers. It bridges the gap between static code reading and deep runtime understanding through line-by-line breakdown, execution stepping, variable state tracking, control-flow/data-flow diagrams, and multi-perspective explanations (Beginner, Practical, Technical, Business, Debug, Interview).

### Key Architectural Principles
1. **Deterministic Layer vs. AI Layer**: Deterministic code parsing, line numbers, execution steps, variable values, and flow graph node topologies are generated algorithmically or via static analysis. AI is reserved strictly for high-level summaries, plain-English translations, analogies, debugging hints, and interview guidance.
2. **SSR-Safe Client Bundle**: Monaco Editor and React Flow are dynamically loaded without SSR (`ssr: false`) to prevent hydration mismatches and ensure zero-latency UI reactivity.
3. **Safety & Security**: No arbitrary user code is executed on the server. The MVP utilizes a deterministic execution trace provider for sample scripts and a local AST/block parser fallback.

---

## 2. Technology Stack

* **Framework**: Next.js 14+ (App Router)
* **Language**: TypeScript (Strict Mode)
* **Styling**: Tailwind CSS with custom CSS variable theme tokens
* **Editor**: Monaco Editor (`@monaco-editor/react`)
* **Visual Diagrams**: React Flow (`@xyflow/react` or `reactflow`)
* **State Management**: Zustand (`zustand`)
* **Validation & Schemas**: Zod (`zod`)
* **Icons**: Lucide React (`lucide-react`)
* **Testing**: Vitest / React Testing Library + Node test runner for Zod schema validation

---

## 3. Directory Structure

```text
/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts            # POST /api/analyze route
│   ├── layout.tsx                  # Root layout
│   ├── page.tsx                    # Main App Shell
│   └── globals.css                 # Tailwind CSS & theme tokens
│
├── components/
│   ├── header/
│   │   └── Header.tsx              # Logo, Mode selector, Sample selector, Controls
│   ├── editor/
│   │   ├── CodeEditor.tsx          # Monaco wrapper with line highlighting & sync
│   │   └── EditorToolbar.tsx       # Character/Line count, Copy, Clear, Status
│   ├── analysis/
│   │   ├── AnalysisTabs.tsx        # Container for 8 analysis tabs
│   │   ├── OverviewTab.tsx         # Program summary & IPO diagram
│   │   ├── LineExplanationTab.tsx  # Line-by-line breakdown cards
│   │   ├── ConceptsTab.tsx         # Concept cards with mental models & examples
│   │   ├── ErrorsTab.tsx           # Potential errors & inspection guidance
│   │   ├── ImprovementsTab.tsx     # Categorized recommendations
│   │   └── InterviewTab.tsx        # 30s/90s pitches, Q&A, decisions
│   ├── runtime/
│   │   ├── RuntimeWorkspace.tsx    # Container for toolbar, variables, and output
│   │   ├── RuntimeToolbar.tsx      # Step forward/back, jump, play/pause
│   │   ├── VariableStatePanel.tsx  # Variable table, diffs, history modal
│   │   └── ExecutionOutput.tsx     # Console output stream & status
│   ├── diagrams/
│   │   ├── DiagramWorkspace.tsx    # Tabs for Control-Flow vs Data-Flow
│   │   ├── ControlFlowGraph.tsx    # React Flow graph for control branches & loops
│   │   ├── DataFlowGraph.tsx       # React Flow graph for data transformations
│   │   └── nodes/
│   │       ├── StatementNode.tsx   # Custom React Flow statement node
│   │       ├── ConditionNode.tsx   # Custom React Flow diamond/branch node
│   │       ├── LoopNode.tsx        # Custom React Flow loop node
│   │       ├── DataNode.tsx        # Custom React Flow dataset/file node
│   │       └── TransformationNode.tsx # Custom React Flow transform node
│   └── ui/                         # Shared UI primitives (Card, Badge, Button, Tabs, Modal)
│
├── hooks/
│   ├── useCodeAnalysis.ts         # Hook for triggering analysis & state handling
│   ├── useExecutionController.ts  # Hook for runtime stepping & playback controls
│   ├── useEditorSelection.ts      # Hook for syncing editor selection & cursor
│   └── useVariableState.ts        # Hook for deriving variable history & inspection
│
├── lib/
│   ├── analysis/
│   │   ├── analyzeCode.ts          # Main orchestrator for code analysis
│   │   ├── buildFallbackAnalysis.ts# Fallback parser & explanation generator
│   │   └── matchSample.ts          # Matcher for pre-built sample analysis
│   ├── parsers/
│   │   ├── types.ts                # Parser AST & block types
│   │   ├── fallbackPythonParser.ts # Lightweight Python block & line tokenizer
│   │   └── pythonParser.ts         # Python structure & block parser
│   ├── providers/
│   │   ├── explanation/
│   │   │   ├── types.ts            # Explanation provider interface
│   │   │   ├── mockExplanationProvider.ts # Pre-built explanation generator
│   │   │   └── aiExplanationProvider.ts   # Future AI/LLM integration adapter
│   │   └── execution/
│   │       ├── types.ts            # CodeExecutionProvider interface
│   │       └── mockExecutionProvider.ts   # Deterministic trace execution provider
│   ├── graph/
│   │   ├── toControlFlowElements.ts# Convert AST to React Flow nodes/edges
│   │   ├── toDataFlowElements.ts   # Convert pipeline to React Flow nodes/edges
│   │   └── layoutGraph.ts          # Graph auto-layout helpers
│   ├── runtime/
│   │   ├── deriveVariableState.ts  # Compute current step variable map
│   │   ├── buildVariableHistory.ts # Compute line modification history
│   │   └── serializeRuntimeValue.ts# Safe formatter for DataFrames, dicts, lists
│   ├── editor/
│   │   ├── findBlockByLine.ts      # Line number to CodeBlock lookup
│   │   └── createLineDecorations.ts# Monaco line highlight decorations
│   ├── schema/
│   │   ├── analysis.ts             # Zod schema for CodeAnalysis
│   │   ├── api.ts                  # Zod schema for API requests & responses
│   │   └── execution.ts            # Zod schema for execution traces & variables
│   ├── samples/
│   │   ├── index.ts                # Sample registry exports
│   │   ├── basic.ts                # Sample 1: Temperature classifier
│   │   ├── loops.ts                # Sample 2: List processing & sum
│   │   ├── calculator.ts           # Sample 3: Function calculator
│   │   └── pandasAudit.ts          # Sample 4: Pandas quality audit (matching code-explanation.md)
│   ├── store/
│   │   └── usePythonLensStore.ts   # Zustand global state store
│   └── config/
│       ├── env.ts                  # Environment variable schema & defaults
│       └── providers.ts            # Provider configuration
│
├── docs/
│   ├── product-overview.md
│   ├── architecture.md
│   ├── explanation-schema.md
│   ├── execution-sandbox.md
│   └── future-roadmap.md
│
└── tests/
    ├── schema/
    ├── analysis/
    ├── runtime/
    ├── editor/
    └── api/
```

---

## 4. Data Models & Zod Schemas

```typescript
import { z } from "zod";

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

export const VariableChangeSchema = z.object({
  name: z.string(),
  previousValue: z.unknown(),
  currentValue: z.unknown(),
  valueType: z.string(),
});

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

export const FlowNodeSchema = z.object({
  id: z.string(),
  label: z.string(),
  type: z.enum(["start", "statement", "condition", "loop", "function", "return", "end", "transform"]),
  lineStart: z.number().optional(),
  lineEnd: z.number().optional(),
});

export const FlowEdgeSchema = z.object({
  id: z.string(),
  source: z.string(),
  target: z.string(),
  label: z.string().optional(),
});

export const FlowGraphSchema = z.object({
  nodes: z.array(FlowNodeSchema),
  edges: z.array(FlowEdgeSchema),
});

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

export const ImprovementSuggestionSchema = z.object({
  id: z.string(),
  category: z.enum(["correctness", "readability", "performance", "maintainability", "robustness", "security"]),
  currentApproach: z.string(),
  problem: z.string(),
  suggestedChange: z.string(),
  whyItHelps: z.string(),
  tradeOff: z.string(),
});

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
```

---

## 5. UI Layout & User Experience

### Desktop Shell (3-Panel Grid)
1. **Left Panel (Width: 45%)**: Monaco Code Editor with header controls, character/line count, and active execution line decoration.
2. **Right Panel (Width: 55%)**: Analysis Workspace containing 8 tabbed views (Overview, Line Explanation, Workflow, Runtime, Concepts, Errors, Improvements, Interview).
3. **Bottom / Expandable Panel**: Runtime Stepper Toolbar & Variable State Panel with value diffs and variable history viewer.

### Interactive Synchronization Matrix
* **Line Click in Editor** → Highlight line in Editor + Scroll & Select Line Card in Explanation Tab + Focus Node in Control Flow Graph.
* **Step Forward in Runtime** → Decorate active executing line in Editor + Update Variable Table (highlight changed cells) + Highlight active edge/node in React Flow.
* **Mode Selection** → Instantly re-renders plain-English explanations across all blocks without resetting execution position.

---

## 6. Sample Registry

PythonLens includes 4 rich Python samples with full deterministic analysis & execution traces:
1. **Basic Variables & Conditionals**: Simple temperature classifier and string formatting.
2. **Loop & List Processing**: Filtering items, calculating running sum and average.
3. **Function-based Calculator**: Custom functions, return values, and dictionary lookup.
4. **Pandas Data-Audit Script**: Full quality verification audit script operating on Excel/DataFrame rows, matching `code-explanation.md`.

---

## 7. Security & Extensibility

* Server side runs zero user code via `eval` or `child_process`.
* Analysis endpoint validates payloads via Zod.
* Modular `CodeExecutionProvider` interface allows swapping the mock trace engine with an isolated gRPC/Docker sandbox (e.g. AWS Lambda / E2B / Pyodide / Docker) in future releases.
