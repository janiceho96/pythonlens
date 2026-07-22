# PythonLens: Interactive Code Explainer & Runtime Visualizer

**PythonLens** is a Next.js developer tool and interactive learning application that breaks down Python code through high-level summaries, line-by-line explanations across 6 perspectives, runtime execution stepping, variable state tracking, and control-flow/data-flow diagrams.

---

## Features

- **Monaco Code Editor**: Line highlighting, line selection synchronization, syntax highlighting.
- **6 Explanation Modes**: Beginner, Practical, Technical, Business, Debug, and Interview.
- **Runtime Stepper & Variable Inspector**: Step forward/back, auto-play, variable value diffs, and console stdout stream.
- **Visual Workflow Diagrams**: React Flow control-flow graphs (branches, loops, functions) and data transformation pipelines.
- **Deterministic & AI Hybrid Architecture**: Separation of static AST structure/execution traces from AI narrative generation.
- **Includes Pandas Data Audit Sample**: Complete audit script breakdown matching `code-explanation.md`.

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Run Tests and Type Check

```bash
npm test
npm run type-check
```

---

## Project Structure

```text
/
├── app/                  # Next.js App Router pages & API routes
├── components/           # UI components (editor, header, analysis, runtime, diagrams)
├── hooks/                # React custom hooks for state & execution
├── lib/                  # Analysis engine, parsers, schemas, store, samples
├── docs/                 # Documentation (architecture, schema, sandbox, roadmap)
└── tests/                # Vitest unit test suite
```
