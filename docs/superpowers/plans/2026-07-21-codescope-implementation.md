PythonLens Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build PythonLens, an interactive Next.js application that explains Python code through line-by-line breakdowns, runtime execution stepping, variable state tracking, React Flow control-flow/data-flow diagrams, concept cards, and 6 explanation modes.

**Architecture:** Client-centric Next.js App Router application powered by Zustand state management, SSR-safe Monaco Editor and React Flow dynamic mounts, strict Zod schema validation, deterministic fallback Python parser, and sample trace registry.

**Tech Stack:** Next.js 14+ (App Router), TypeScript (Strict), Tailwind CSS, Monaco Editor (`@monaco-editor/react`), React Flow (`@xyflow/react` or `reactflow`), Zustand (`zustand`), Zod (`zod`), Lucide Icons (`lucide-react`), Vitest.

## Global Constraints

- **Strict TypeScript**: `tsconfig.json` with `"strict": true`, zero implicit `any`.
- **Zero Unsafe Server Execution**: No `eval`, `exec`, or `child_process` execution of user code on the server.
- **SSR Safety**: Monaco Editor & React Flow must be dynamically imported with `{ ssr: false }`.
- **No Unused Dependencies**: Only install required packages.
- **Sample Coverage**: All 4 Python samples (Basic, Loops, Calculator, Pandas Audit) must validate against Zod schemas.

---

### Task 1: Next.js Project Scaffolding & Dependencies

**Files:**

- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.mjs`
- Create: `tailwind.config.ts`
- Create: `postcss.config.js`
- Create: `app/globals.css`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `vitest.config.ts`

**Interfaces:**

- Consumes: N/A
- Produces: Project root structure, Tailwind styles, Vitest runner setup.

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "codescope",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "test": "vitest run"
  },
  "dependencies": {
    "@monaco-editor/react": "^4.6.0",
    "@xyflow/react": "^12.0.0",
    "clsx": "^2.1.1",
    "lucide-react": "^0.395.0",
    "next": "^14.2.4",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "tailwind-merge": "^2.3.0",
    "zod": "^3.23.8",
    "zustand": "^4.5.2"
  },
  "devDependencies": {
    "@types/node": "^20.14.9",
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.4",
    "typescript": "^5.5.2",
    "vitest": "^1.6.0"
  }
}
```

- [ ] **Step 2: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 3: Create `next.config.mjs`**

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@monaco-editor/react', '@xyflow/react'],
};

export default nextConfig;
```

- [ ] **Step 4: Create `tailwind.config.ts`, `postcss.config.js`, `app/globals.css`**

`tailwind.config.ts`:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        accent: {
          DEFAULT: "var(--accent)",
          hover: "var(--accent-hover)",
          light: "var(--accent-light)",
        },
      },
    },
  },
  plugins: [],
};
export default config;
```

`postcss.config.js`:

```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

`app/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: #0f172a;
  --foreground: #f8fafc;
  --accent: #3b82f6;
  --accent-hover: #2563eb;
  --accent-light: rgba(59, 130, 246, 0.15);
}

body {
  color: var(--foreground);
  background: var(--background);
  font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
  overflow-x: hidden;
}

/* Custom scrollbars */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: #1e293b;
}
::-webkit-scrollbar-thumb {
  background: #334155;
  border-radius: 3px;
}
::-webkit-scrollbar-thumb:hover {
  background: #475569;
}
```

- [ ] **Step 5: Create `vitest.config.ts`**

```ts
import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    environment: "node",
    globals: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./"),
    },
  },
});
```

- [ ] **Step 6: Install dependencies & run build check**

Run: `npm install`
Expected: Packages installed cleanly.

---

### Task 2: Data Models & Zod Schemas

**Files:**

- Create: `lib/schema/analysis.ts`
- Create: `lib/schema/execution.ts`
- Create: `lib/schema/api.ts`
- Test: `tests/schema/schema.test.ts`

**Interfaces:**

- Consumes: N/A
- Produces: Exported TypeScript types `ExplanationMode`, `CodeAnalysis`, `ExecutionStep`, `VariableChange`, `FlowNode`, `FlowEdge`, `ProgramSummary`, `CodeBlockExplanation`, `ConceptExplanation`, `PossibleError`, `ImprovementSuggestion`, `InterviewExplanation`.

- [ ] **Step 1: Write `lib/schema/execution.ts`**

```ts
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
```

- [ ] **Step 2: Write `lib/schema/analysis.ts`**

```ts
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
```

- [ ] **Step 3: Write `lib/schema/api.ts`**

```ts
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
```

- [ ] **Step 4: Write `tests/schema/schema.test.ts`**

```ts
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
```

- [ ] **Step 5: Run Vitest test**

Run: `npx vitest run tests/schema/schema.test.ts`
Expected: PASS

---

### Task 3: Sample Registry (4 Python Samples)

**Files:**

- Create: `lib/samples/basic.ts`
- Create: `lib/samples/loops.ts`
- Create: `lib/samples/calculator.ts`
- Create: `lib/samples/pandasAudit.ts`
- Create: `lib/samples/index.ts`
- Test: `tests/analysis/samples.test.ts`

**Interfaces:**

- Consumes: `CodeAnalysisSchema` and Zod types.
- Produces: `SAMPLES` array with full mock code, block explanations, execution traces, control/data flow, concepts, errors, improvements, and interview pitch.

- [ ] **Step 1: Write `lib/samples/pandasAudit.ts`**

Contains code matching `code-explanation.md` (the pandas audit script provided in the prompt), with line-by-line block explanations for all 6 modes (beginner, practical, technical, business, debug, interview), step-by-step execution traces (rows, empty counts, set check, audit pass/fail print), control flow graph, data flow graph (Excel -> DataFrame -> Column checks -> Issue list -> Report), concept cards (Import, DataFrame, Vectorized Operations, Set Operations), error cards (FileNotFoundError, KeyError), improvement suggestions (vectorized checks, case sensitivity), and interview Q&A.

- [ ] **Step 2: Write `lib/samples/basic.ts`, `loops.ts`, `calculator.ts`, and `lib/samples/index.ts`**

Exports:

```ts
export interface SampleProgram {
  id: string;
  name: string;
  description: string;
  code: string;
  analysis: CodeAnalysis;
}

export const SAMPLES: SampleProgram[] = [ ... ];
```

- [ ] **Step 3: Write `tests/analysis/samples.test.ts`**

```ts
import { describe, it, expect } from "vitest";
import { SAMPLES } from "@/lib/samples";
import { CodeAnalysisSchema } from "@/lib/schema/analysis";

describe("Sample registry integrity", () => {
  it("validates all 4 samples against CodeAnalysisSchema", () => {
    expect(SAMPLES.length).toBe(4);
    for (const sample of SAMPLES) {
      const result = CodeAnalysisSchema.safeParse(sample.analysis);
      expect(result.success, `Sample ${sample.id} failed validation: ${JSON.stringify(result.error?.format())}`).toBe(true);
    }
  });
});
```

- [ ] **Step 4: Run Vitest test**

Run: `npx vitest run tests/analysis/samples.test.ts`
Expected: PASS

---

### Task 4: Fallback Python AST Parser & Analysis Engine

**Files:**

- Create: `lib/parsers/types.ts`
- Create: `lib/parsers/fallbackPythonParser.ts`
- Create: `lib/analysis/buildFallbackAnalysis.ts`
- Create: `lib/analysis/matchSample.ts`
- Create: `lib/analysis/analyzeCode.ts`
- Test: `tests/analysis/fallbackParser.test.ts`

**Interfaces:**

- Consumes: Raw Python code string.
- Produces: Synthesized `CodeAnalysis` payload for arbitrary user-entered Python code.

- [ ] **Step 1: Write `lib/parsers/fallbackPythonParser.ts`**

Scans Python code lines, groups statements into logical blocks (imports, assignments, loops `for`/`while`, conditions `if`/`elif`/`else`, function defs `def`), extracts variables created/modified, generates basic execution step trace, and builds control flow nodes/edges dynamically.

- [ ] **Step 2: Write `lib/analysis/buildFallbackAnalysis.ts` & `matchSample.ts`**

Checks if submitted code matches any of the 4 pre-built samples (ignoring whitespace differences). If matched, returns the rich pre-built analysis. Otherwise, uses `fallbackPythonParser` to build a valid `CodeAnalysis` payload.

- [ ] **Step 3: Write `lib/analysis/analyzeCode.ts`**

Main orchestrator function:

```ts
export async function analyzeCode(code: string, mode: ExplanationMode = "beginner"): Promise<CodeAnalysis> {
  const matched = matchSample(code);
  if (matched) {
    return matched.analysis;
  }
  return buildFallbackAnalysis(code, mode);
}
```

- [ ] **Step 4: Write `tests/analysis/fallbackParser.test.ts`**

```ts
import { describe, it, expect } from "vitest";
import { analyzeCode } from "@/lib/analysis/analyzeCode";
import { CodeAnalysisSchema } from "@/lib/schema/analysis";

describe("Fallback Python Parser", () => {
  it("generates a valid analysis for custom Python code", async () => {
    const customCode = `x = 10\ny = 20\nif x < y:\n    print("x is smaller")`;
    const analysis = await analyzeCode(customCode, "beginner");
    const validation = CodeAnalysisSchema.safeParse(analysis);
    expect(validation.success).toBe(true);
    expect(analysis.blocks.length).toBeGreaterThan(0);
    expect(analysis.executionTrace.length).toBeGreaterThan(0);
  });
});
```

- [ ] **Step 5: Run Vitest test**

Run: `npx vitest run tests/analysis/fallbackParser.test.ts`
Expected: PASS

---

### Task 5: Zustand Store & Custom Hooks

**Files:**

- Create: `lib/store/useCodeScopeStore.ts`
- Create: `hooks/useCodeAnalysis.ts`
- Create: `hooks/useExecutionController.ts`
- Create: `hooks/useEditorSelection.ts`
- Create: `hooks/useVariableState.ts`
- Test: `tests/runtime/store.test.ts`

**Interfaces:**

- Consumes: `CodeAnalysis`, Zustand store primitives.
- Produces: Reactive state management hooks for components.

- [ ] **Step 1: Write `lib/store/useCodeScopeStore.ts`**

```ts
import { create } from "zustand";
import { CodeAnalysis, ExplanationMode } from "../schema/analysis";
import { SAMPLES } from "../samples";

interface CodeScopeState {
  code: string;
  mode: ExplanationMode;
  sampleId: string;
  analysis: CodeAnalysis | null;
  selectedLine: number | null;
  selectedBlockId: string | null;
  currentStepIndex: number;
  isPlaying: boolean;
  playbackSpeed: number; // ms per step
  activeTab: "overview" | "lines" | "workflow" | "runtime" | "concepts" | "errors" | "improvements" | "interview";
  diagramView: "control" | "data";
  isLoading: boolean;
  error: string | null;

  // Actions
  setCode: (code: string) => void;
  setMode: (mode: ExplanationMode) => void;
  loadSample: (sampleId: string) => void;
  setSelectedLine: (line: number | null) => void;
  setSelectedBlockId: (id: string | null) => void;
  setAnalysis: (analysis: CodeAnalysis | null) => void;
  setActiveTab: (tab: CodeScopeState["activeTab"]) => void;
  setDiagramView: (view: "control" | "data") => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  // Execution controls
  nextStep: () => void;
  prevStep: () => void;
  jumpToStep: (index: number) => void;
  setIsPlaying: (playing: boolean) => void;
  setPlaybackSpeed: (speed: number) => void;
  resetExecution: () => void;
}
```

- [ ] **Step 2: Write hooks (`useCodeAnalysis`, `useExecutionController`, `useEditorSelection`, `useVariableState`)**

Provide helper methods for API requests, auto-playing execution stepper intervals, line highlighting synchronization, and computing variable history maps.

---

### Task 6: Header & Monaco Code Editor Components

**Files:**

- Create: `components/header/Header.tsx`
- Create: `components/editor/CodeEditor.tsx`
- Create: `components/editor/EditorToolbar.tsx`

**Interfaces:**

- Consumes: Monaco `@monaco-editor/react`, Lucide icons, Zustand store.
- Produces: SSR-safe Monaco Editor with active line decorations, character count, sample loader, and explanation mode selector.

- [ ] **Step 1: Write `components/header/Header.tsx`**

Header bar with logo, Python badge, mode dropdown (Beginner, Practical, Technical, Business, Debug, Interview), sample selector dropdown, Reset button, and "Explain Code" primary button.

- [ ] **Step 2: Write `components/editor/CodeEditor.tsx`**

Uses `dynamic(() => import('@monaco-editor/react'), { ssr: false })`.
Subscribes to `selectedLine` and current `executionStep.lineStart`. Applies line background decorations in Monaco. Synchronizes line click events to update `selectedLine` in Zustand.

- [ ] **Step 3: Write `components/editor/EditorToolbar.tsx`**

Displays character count, line count, Copy code button, Clear code button, and validation indicator.

---

### Task 7: 8 Analysis Tabs Components

**Files:**

- Create: `components/analysis/AnalysisTabs.tsx`
- Create: `components/analysis/OverviewTab.tsx`
- Create: `components/analysis/LineExplanationTab.tsx`
- Create: `components/analysis/ConceptsTab.tsx`
- Create: `components/analysis/ErrorsTab.tsx`
- Create: `components/analysis/ImprovementsTab.tsx`
- Create: `components/analysis/InterviewTab.tsx`

**Interfaces:**

- Consumes: `CodeAnalysis` data from Zustand store.
- Produces: Tabbed views presenting high-level summaries, line breakdown cards, concept mental models, error inspection tips, categorized improvement suggestions, and interview pitch cards.

- [ ] **Step 1: Write `OverviewTab.tsx`**
  Includes Program Purpose, Input → Processing → Output visual strip, Libraries badge list, Main Functions, Difficulty badge, Assumptions, and Potential failure points.
- [ ] **Step 2: Write `LineExplanationTab.tsx`**
  For each `CodeBlockExplanation`:

- Header with Line range, Block title.
- Code snippet block.
- Plain-English meaning tailored to selected `mode`.
- Why it exists card.
- Syntax breakdown pills.
- Human analogy & common mistake cards.
- Simpler equivalent example.
- Clicking a card updates `selectedLine` in Zustand.

- [ ] **Step 3: Write `ConceptsTab.tsx`, `ErrorsTab.tsx`, `ImprovementsTab.tsx`, `InterviewTab.tsx`**
  Render concept mental models, possible error fixes, improvement suggestions (Correctness, Readability, Security, etc.), and 30s/90s interview pitches with Q&A cards.

---

### Task 8: Runtime Stepper & Variable State Panel

**Files:**

- Create: `components/runtime/RuntimeWorkspace.tsx`
- Create: `components/runtime/RuntimeToolbar.tsx`
- Create: `components/runtime/VariableStatePanel.tsx`
- Create: `components/runtime/ExecutionOutput.tsx`

**Interfaces:**

- Consumes: `executionTrace` from `CodeAnalysis`.
- Produces: Interactive execution controls (Step Forward/Back, Play/Pause, Jump slider, Speed toggle), variable history table with diff highlights, and console output box.

- [ ] **Step 1: Write `RuntimeToolbar.tsx`**
  Step Back, Step Forward, Play/Pause toggle, Reset, Jump-to-step slider (`Step X of Y`), line executing indicator, and playback speed dropdown (0.5x, 1x, 2x).
- [ ] **Step 2: Write `VariableStatePanel.tsx`**
  Renders variable table: Variable Name, Type, Current Value, Previous Value, Modified at Line.
  Highlights updated values in accent color. Expands lists/dicts/DataFrames cleanly.
- [ ] **Step 3: Write `ExecutionOutput.tsx`**
  Terminal-styled stdout box displaying printed outputs up to the current execution step.

---

### Task 9: React Flow Diagrams (Control Flow & Data Flow)

**Files:**

- Create: `components/diagrams/DiagramWorkspace.tsx`
- Create: `components/diagrams/ControlFlowGraph.tsx`
- Create: `components/diagrams/DataFlowGraph.tsx`
- Create: `components/diagrams/nodes/StatementNode.tsx`
- Create: `components/diagrams/nodes/ConditionNode.tsx`
- Create: `components/diagrams/nodes/LoopNode.tsx`
- Create: `components/diagrams/nodes/DataNode.tsx`
- Create: `components/diagrams/nodes/TransformationNode.tsx`
- Create: `lib/graph/toControlFlowElements.ts`
- Create: `lib/graph/toDataFlowElements.ts`

**Interfaces:**

- Consumes: `controlFlow` & `dataFlow` graphs from `CodeAnalysis`.
- Produces: SSR-safe React Flow canvas with custom nodes, edge routing, active node/line highlighting, and toggle between Control Flow and Data Flow views.

- [ ] **Step 1: Write Custom Flow Nodes (`StatementNode`, `ConditionNode`, `LoopNode`, `DataNode`, `TransformationNode`)**
  Styled React Flow node components with input/output handles, type badges, line numbers, and active execution highlight borders.
- [ ] **Step 2: Write `ControlFlowGraph.tsx` & `DataFlowGraph.tsx`**
  Dynamically imported (`{ ssr: false }`). Converts `FlowGraph` schema into React Flow nodes and edges. Highlights active executing node based on `currentStepIndex`.

---

### Task 10: Server API Route & Documentation

**Files:**

- Create: `app/api/analyze/route.ts`
- Create: `docs/product-overview.md`
- Create: `docs/architecture.md`
- Create: `docs/explanation-schema.md`
- Create: `docs/execution-sandbox.md`
- Create: `docs/future-roadmap.md`
- Create: `README.md`
- Test: `tests/api/analyze.test.ts`

**Interfaces:**

- Consumes: `AnalyzeRequestSchema`.
- Produces: `POST /api/analyze` Next.js server route & full project documentation.

- [ ] **Step 1: Write `app/api/analyze/route.ts`**

```ts
import { NextResponse } from "next/server";
import { AnalyzeRequestSchema } from "@/lib/schema/api";
import { analyzeCode } from "@/lib/analysis/analyzeCode";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = AnalyzeRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request payload", details: parsed.error.format() }, { status: 400 });
    }

    const analysis = await analyzeCode(parsed.data.code, parsed.data.mode);
    return NextResponse.json({ analysis });
  } catch (error) {
    return NextResponse.json({ error: "Failed to analyze code" }, { status: 500 });
  }
}
```

- [ ] **Step 2: Write Project Documentation Files (`docs/` & `README.md`)**
  Documents product overview, architecture, Zod schema contracts, isolated sandbox guidelines for production execution, future roadmap, setup instructions, and environment variable details.

---

### Task 11: End-to-End Verification & Type Check

**Files:**

- Modify: `app/page.tsx` (App Shell connecting Editor, Header, Analysis Tabs, Diagram Workspace, and Runtime Workspace)

- [ ] **Step 1: Wire `app/page.tsx`**
  Assemble the 3-panel shell with responsive layout, tab navigation, sample loading, line sync, and state bindings.
- [ ] **Step 2: Run Type-Check & All Vitest Tests**

Run: `npm run type-check && npm test`
Expected: 0 TypeScript errors, all Vitest test suites PASS.
