# PythonLens Architecture Specification

## Deterministic Layer vs. AI Layer

### Deterministic Layer
- **Parsing**: `fallbackPythonParser.ts` extracts logical blocks, imports, assignments, loops, conditions, and functions.
- **Execution Trace**: Step-by-step trace generated deterministically with variable diffs and line ranges.
- **Sample Registry**: Pre-compiled rich sample analysis for 4 sample programs including `pandasAudit.ts`.
- **Flow Graphs**: Control-flow nodes/edges and data-flow pipelines generated deterministically.

### AI Layer (Pluggable Provider)
- High-level plain-English explanations tailored to 6 explanation modes.
- Human analogies, common beginner mistakes, and interview pitch cards.
- Modular provider interface (`lib/providers/explanation/types.ts`) ready for Gemini/LLM integration.

## SSR Safety Architecture
Monaco Editor (`@monaco-editor/react`) and React Flow (`@xyflow/react`) are rendered on the client to avoid hydration errors and maintain 60fps interactive state synchronization.
