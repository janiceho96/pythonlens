import { CodeAnalysis, CodeBlockExplanation, ExplanationMode } from "../schema/analysis";
import { parsePythonBlocks } from "../parsers/fallbackPythonParser";

function generateBlockTitle(code: string, type: string): string {
  const line = code.split("\n")[0].trim();
  if (type === "import") {
    const mod = line.replace(/import\s+/, "").replace(/from\s+/, "").split(" ")[0];
    return `Import ${mod} Library`;
  }
  if (type === "function") {
    const fnName = line.replace("def ", "").split("(")[0];
    return `Define Function '${fnName}()'`;
  }
  if (type === "condition") return `Evaluate Branch Condition`;
  if (type === "loop") return `Iterate Dataset Records`;
  if (type === "print") return `Display Console Output`;
  if (type === "assignment") {
    const varName = line.split("=")[0].trim();
    if (code.includes("pd.read_") || code.includes("openpyxl")) {
      return `Load Dataset into '${varName}'`;
    }
    return `Set Variable '${varName}'`;
  }
  return `Execute Statement`;
}

function generateBlockMeaning(code: string, type: string, mode: ExplanationMode): string {
  const firstLine = code.split("\n")[0].trim();

  if (mode === "beginner") {
    if (type === "import") return `Brings in external code tools so we don't have to write everything from scratch.`;
    if (type === "assignment") return `Creates a memory storage box to hold data we'll use later in the script.`;
    if (type === "condition") return `Asks a True/False question to decide which path of code should execute.`;
    if (type === "loop") return `Repeats a set of actions for every item in a list or table.`;
    if (type === "print") return `Prints text onto the terminal screen so you can see the result.`;
    return `Executes instruction: ${firstLine}`;
  }

  if (mode === "practical") {
    if (type === "import") return `Loads essential packages required for data processing.`;
    if (type === "assignment") return `Initializes program state and configuration parameters.`;
    if (type === "condition") return `Implements business validation logic.`;
    if (type === "loop") return `Batch processes collection elements.`;
    if (type === "print") return `Outputs runtime status report to standard output.`;
    return `Runs operational statement: ${firstLine}`;
  }

  if (mode === "technical") {
    return `Evaluates ${type} instruction statement: \`${firstLine}\``;
  }

  if (mode === "business") {
    return `Automates data pipeline stage: \`${firstLine}\``;
  }

  if (mode === "debug") {
    return `Inspect variable mutations around: \`${firstLine}\``;
  }

  return `Executes ${type} logic block: \`${firstLine}\``;
}

export function buildFallbackAnalysis(code: string, mode: ExplanationMode): CodeAnalysis {
  const parsedBlocks = parsePythonBlocks(code);

  const blocks: CodeBlockExplanation[] = parsedBlocks.map((b) => {
    const title = generateBlockTitle(b.code, b.type);
    return {
      id: b.id,
      lineStart: b.lineStart,
      lineEnd: b.lineEnd,
      code: b.code,
      title,
      plainMeaning: {
        beginner: generateBlockMeaning(b.code, b.type, "beginner"),
        practical: generateBlockMeaning(b.code, b.type, "practical"),
        technical: generateBlockMeaning(b.code, b.type, "technical"),
        business: generateBlockMeaning(b.code, b.type, "business"),
        debug: generateBlockMeaning(b.code, b.type, "debug"),
        interview: generateBlockMeaning(b.code, b.type, "interview"),
      },
      whyItExists: `Required for ${b.type} operations at lines ${b.lineStart}-${b.lineEnd}.`,
      syntaxParts: [{ code: b.code.split("\n")[0], meaning: `Core ${b.type} statement` }],
      inputs: [],
      outputs: b.variablesCreated,
      variablesCreated: b.variablesCreated,
      variablesModified: b.variablesModified,
      concepts: [b.type.charAt(0).toUpperCase() + b.type.slice(1)],
      possibleErrors: [],
    };
  });

  // Extract high-level processing stages (grouping consecutive similar blocks into 3-4 clean phases)
  const highLevelStages: string[] = [];
  const hasImports = parsedBlocks.some((b) => b.type === "import");
  const hasReads = code.includes("read_") || code.includes("open") || code.includes("xlsx");
  const hasLoopsOrConditions = parsedBlocks.some((b) => b.type === "loop" || b.type === "condition");
  const hasPrints = parsedBlocks.some((b) => b.type === "print");

  if (hasImports) highLevelStages.push("1. Load & Initialize Required Libraries");
  if (hasReads) highLevelStages.push("2. Ingest Source File & Setup Data Structures");
  else highLevelStages.push("2. Initialize Variables & Program State");
  if (hasLoopsOrConditions) highLevelStages.push("3. Execute Business Logic & Data Filtering");
  if (hasPrints) highLevelStages.push("4. Generate & Display Summary Results");

  if (highLevelStages.length === 0) {
    highLevelStages.push("1. Parse Source Code Statements", "2. Execute Sequentially");
  }

  // Extract detected files / inputs
  const fileMatch = code.match(/["']([^"']+\.(xlsx|csv|json|txt))["']/i);
  const detectedInputs = fileMatch ? [`File: ${fileMatch[1]}`] : ["User Source Script / Memory Input"];

  // Extract detected outputs
  const detectedOutputs = hasPrints ? ["Console Terminal Output (stdout)"] : ["In-Memory Data Structures"];

  // Extract detected libraries
  const libraries = Array.from(
    new Set(
      parsedBlocks
        .filter((b) => b.type === "import")
        .map((b) => b.code.replace(/import\s+/, "").replace(/from\s+/, "").split(" ")[0].replace(/;/, ""))
    )
  );

  const flowNodes = [
    { id: "node-start", label: "Start Program", type: "start" as const, lineStart: 1 },
    ...parsedBlocks.map((b) => ({
      id: `node-${b.id}`,
      label: generateBlockTitle(b.code, b.type),
      type: (b.type === "condition" ? "condition" : b.type === "loop" ? "loop" : b.type === "print" ? "return" : "statement") as any,
      lineStart: b.lineStart,
      lineEnd: b.lineEnd,
    })),
    { id: "node-end", label: "End Program", type: "end" as const, lineStart: code.split("\n").length },
  ];

  const flowEdges = [];
  if (flowNodes.length > 2) {
    flowEdges.push({ id: "e-0", source: "node-start", target: flowNodes[1].id });
    for (let i = 1; i < flowNodes.length - 2; i++) {
      flowEdges.push({ id: `e-${i}`, source: flowNodes[i].id, target: flowNodes[i + 1].id });
    }
    flowEdges.push({ id: `e-end`, source: flowNodes[flowNodes.length - 2].id, target: "node-end" });
  }

  const executionTrace = parsedBlocks.map((b, idx) => ({
    id: `step-${idx + 1}`,
    stepNumber: idx + 1,
    lineStart: b.lineStart,
    lineEnd: b.lineEnd,
    description: `Step ${idx + 1}: ${generateBlockTitle(b.code, b.type)}`,
    variableChanges: b.variablesCreated.map((v) => ({
      name: v,
      previousValue: undefined,
      currentValue: "<computed>",
      valueType: "value",
    })),
  }));

  return {
    language: "python",
    summary: {
      purpose: "Automates script execution and data processing tasks sequentially.",
      inputs: detectedInputs,
      processingStages: highLevelStages,
      outputs: detectedOutputs,
      libraries,
      assumptions: ["Valid Python 3 execution environment"],
      difficulty: "intermediate",
    },
    blocks,
    controlFlow: { nodes: flowNodes, edges: flowEdges },
    dataFlow: { nodes: [], edges: [] },
    executionTrace,
    concepts: [
      {
        id: "c-fallback",
        name: "Sequential Execution",
        definition: "The default execution order where instructions are evaluated line by line from top to bottom.",
        mentalModel: "Following a recipe step by step from first ingredient to final dish.",
        syntaxPattern: "statement1\nstatement2",
        whereInCode: "Main program body",
        example: "x = 10\nprint(x)",
        misconception: "Lines run simultaneously; Python evaluates sequentially.",
      },
    ],
    possibleErrors: [],
    improvements: [],
    interviewExplanation: {
      thirtySecondPitch: "An automated Python script structured into modular execution phases.",
      ninetySecondPitch: "This Python program ingests data, initializes local state memory, evaluates logic conditions, and emits formatted status metrics.",
      businessValue: "Reduces manual repetitive workload and accelerates data processing.",
      keyDecisions: ["Structured processing stages for clear maintainability."],
      challengesAndSolutions: [],
      questionsAndAnswers: [],
      skillsDemonstrated: ["Python Scripting", "Data Processing", "Control Flow"],
    },
  };
}
