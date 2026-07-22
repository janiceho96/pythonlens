# PythonLens: Interactive Code Explainer & Runtime Visualizer

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![React Flow](https://img.shields.io/badge/React_Flow-12.0-ff007a.svg)](https://reactflow.dev/)
[![Monaco Editor](https://img.shields.io/badge/Monaco_Editor-0.45-007acc.svg)](https://microsoft.github.io/monaco-editor/)

**PythonLens** is an interactive learning platform and developer tool that teaches you how Python code works step-by-step. Instead of mere text summaries, PythonLens bridges the gap between static source code reading and deep runtime execution intuition.

---

## 📸 Interactive Demo & Visual Previews

### 1. High-Level Program Overview & Input-Process-Output Strip
Quickly understand the purpose, inputs, processing stages, outputs, assumptions, and failure points of any Python script.

![Program Overview](public/images/overview-tab.png)

---

### 2. Line-by-Line Breakdown & 6 Explanation Modes
Click any line in the Monaco Editor to highlight its syntax anatomy, why it exists, mental analogies, common beginner mistakes, and plain-English meanings across **6 customizable perspectives**:
- **Beginner**: Simple language, real-world analogies, no jargon.
- **Practical**: Operational purpose and real-world utility.
- **Technical**: Types, scope evaluation, and interpreter mechanics.
- **Business**: Enterprise workflow automation and business value.
- **Debug**: Edge case inspection and potential failure points.
- **Interview**: How to professionally explain design decisions to an interviewer.

![Line Explanation Workspace](public/images/line-explanation.png)

---

### 3. Visual Workflow & Data Transformation Diagrams
Automatically generates control flow graph nodes (branches, loops, functions) and data transformation pipelines using React Flow.

![Workflow Diagram Workspace](public/images/workflow-diagram.png)

---

### 4. Interactive Runtime Execution Stepper & Live Memory Inspector
Step forward and backward through execution, auto-play stepper loops, inspect live variable value diffs, and view standard output logs.

![Runtime Stepper Workspace](public/images/runtime-stepper.png)

---

## 🌟 Key Benefits & Why PythonLens?

1. **Teaches Code Intuition, Not Just Summaries**:
   - Traditional AI tools produce wall-of-text summaries that beginners struggle to parse. PythonLens links code lines directly to visual flowcharts, execution step counters, and memory state changes.

2. **6 Explanation Perspectives for Different Audiences**:
   - Whether you are a beginner looking for analogies, a developer preparing for job interviews, or a product manager evaluating business workflows, switch modes instantly without losing your code position.

3. **Deterministic & AI Hybrid Reliability**:
   - Deterministic AST parsing handles syntax boundaries, variable modifications, and execution steps safely without hallucinating runtime values.
   - Google Gemini AI generates natural language analogies and interview guidance.

4. **Upload Any Python Script (.py)**:
   - Supports dragging and dropping or uploading `.py` files directly from your PC.

5. **Zero Unsafe Server Execution**:
   - Designed with safety first — server routes do not use unsafe `eval` or `child_process` execution.

---

## 🚀 Quick Start

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/janiceho96/pythonlens.git
cd pythonlens
npm install
```

### 2. (Optional) Configure Gemini API Key
To enable live AI explanations for custom uploaded Python scripts, add your free key from [Google AI Studio](https://aistudio.google.com/):

```bash
# In .env.local
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Run Development Server

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser!

### 4. Run Type-Check & Unit Tests

```bash
npm run type-check
npm test
```

---

## 🛠 Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS
- **Code Editor**: Monaco Editor (`@monaco-editor/react`)
- **Visual Diagrams**: React Flow (`@xyflow/react`)
- **State Management**: Zustand (`zustand`)
- **Schema Validation**: Zod (`zod`)
- **Testing**: Vitest

---

## 📜 License

MIT License © 2026 PythonLens
