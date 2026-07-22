import { CodeAnalysis } from "../schema/analysis";

export const calculatorCode = `# Function-based Calculator
def calculate(op, a, b):
    operations = {
        "add": a + b,
        "subtract": a - b,
        "multiply": a * b,
        "divide": a / b if b != 0 else "Error: Division by zero"
    }
    return operations.get(op, "Invalid Operation")

res1 = calculate("add", 10, 5)
res2 = calculate("divide", 10, 0)
res3 = calculate("multiply", 4, 3)

print(f"10 + 5 = {res1}")
print(f"10 / 0 = {res2}")
print(f"4 * 3 = {res3}")`;

export const calculatorAnalysis: CodeAnalysis = {
  language: "python",
  summary: {
    purpose: "Defines a modular calculator function using dictionary lookup for operation routing, handling zero division gracefully.",
    inputs: ["op (string operation name)", "a (number)", "b (number)"],
    processingStages: [
      "Define calculate(op, a, b) function",
      "Construct operation lookup dictionary",
      "Return resulting operation value or error fallback",
      "Execute multiple sample calculations and print outcomes"
    ],
    outputs: ["Formatted calculation stdout statements"],
    libraries: [],
    assumptions: ["Function parameters a and b are numeric"],
    difficulty: "intermediate"
  },
  blocks: [
    {
      id: "cb-1",
      lineStart: 2,
      lineEnd: 9,
      code: `def calculate(op, a, b):\n    operations = {\n        "add": a + b,\n        "subtract": a - b,\n        "multiply": a * b,\n        "divide": a / b if b != 0 else "Error: Division by zero"\n    }\n    return operations.get(op, "Invalid Operation")`,
      title: "Define Modular Calculator Function",
      plainMeaning: {
        beginner: "Creates a function called calculate that takes an operation name and two numbers, performs the math, and returns the answer.",
        practical: "Defines a function using a dictionary map to evaluate operations and handle fallback defaults.",
        technical: "Defines function signature `calculate(op, a, b)` returning dictionary lookup `operations.get(op, default)`.",
        business: "Modular business calculation logic component.",
        debug: "Check dictionary keys match supported operation strings.",
        interview: "Function declaration with dictionary dispatch mapping."
      },
      whyItExists: "Encapsulates math operations in a reusable function.",
      syntaxParts: [{ code: "def calculate(...):", meaning: "Function definition" }, { code: "return operations.get(...)", meaning: "Safe dict lookup return" }],
      inputs: ["op", "a", "b"],
      outputs: ["calculated value or error string"],
      variablesCreated: ["calculate"],
      variablesModified: [],
      concepts: ["Function", "Dictionary", "Return Statement"],
      possibleErrors: []
    },
    {
      id: "cb-2",
      lineStart: 11,
      lineEnd: 13,
      code: 'res1 = calculate("add", 10, 5)\nres2 = calculate("divide", 10, 0)\nres3 = calculate("multiply", 4, 3)',
      title: "Invoke Function with Test Cases",
      plainMeaning: {
        beginner: "Calls the calculate function three times with different numbers and stores the answers.",
        practical: "Executes test calls for addition, zero division, and multiplication.",
        technical: "Invocations of `calculate()` pushing call frames onto stack.",
        business: "Executes business transactions.",
        debug: "Check returned values in res1, res2, res3.",
        interview: "Function call execution."
      },
      whyItExists: "Tests function behavior across normal and edge cases.",
      syntaxParts: [{ code: "res1 = calculate(...)", meaning: "Function call assignment" }],
      inputs: ["calculate"],
      outputs: ["res1", "res2", "res3"],
      variablesCreated: ["res1", "res2", "res3"],
      variablesModified: [],
      concepts: ["Function Call", "Argument Passing"],
      possibleErrors: []
    },
    {
      id: "cb-3",
      lineStart: 15,
      lineEnd: 17,
      code: 'print(f"10 + 5 = {res1}")\nprint(f"10 / 0 = {res2}")\nprint(f"4 * 3 = {res3}")',
      title: "Print Results",
      plainMeaning: {
        beginner: "Prints the calculated answers to the screen.",
        practical: "Outputs formatted results to stdout.",
        technical: "Writes strings to standard output.",
        business: "Displays calculated receipts/reports.",
        debug: "Verify console output lines.",
        interview: "Standard output display."
      },
      whyItExists: "Displays calculation outputs.",
      syntaxParts: [{ code: "print(...)", meaning: "Standard output function" }],
      inputs: ["res1", "res2", "res3"],
      outputs: ["stdout"],
      variablesCreated: [],
      variablesModified: [],
      concepts: ["Print", "String Interpolation"],
      possibleErrors: []
    }
  ],
  controlFlow: {
    nodes: [
      { id: "cn-start", label: "Start", type: "start", lineStart: 2 },
      { id: "cn-def", label: "Define calculate(op, a, b)", type: "function", lineStart: 2, lineEnd: 9 },
      { id: "cn-call1", label: "res1 = calculate('add', 10, 5)", type: "statement", lineStart: 11, lineEnd: 11 },
      { id: "cn-call2", label: "res2 = calculate('divide', 10, 0)", type: "statement", lineStart: 12, lineEnd: 12 },
      { id: "cn-call3", label: "res3 = calculate('multiply', 4, 3)", type: "statement", lineStart: 13, lineEnd: 13 },
      { id: "cn-print", label: "Print outputs", type: "return", lineStart: 15, lineEnd: 17 },
      { id: "cn-end", label: "End", type: "end", lineStart: 17 }
    ],
    edges: [
      { id: "ce-1", source: "cn-start", target: "cn-def" },
      { id: "ce-2", source: "cn-def", target: "cn-call1" },
      { id: "ce-3", source: "cn-call1", target: "cn-call2" },
      { id: "ce-4", source: "cn-call2", target: "cn-call3" },
      { id: "ce-5", source: "cn-call3", target: "cn-print" },
      { id: "ce-6", source: "cn-print", target: "cn-end" }
    ]
  },
  dataFlow: {
    nodes: [
      { id: "cdf-1", label: "Args ('add', 10, 5)", type: "statement" },
      { id: "cdf-2", label: "calculate() Function", type: "transform" },
      { id: "cdf-3", label: "res1 (15)", type: "statement" },
      { id: "cdf-4", label: "Args ('divide', 10, 0)", type: "statement" },
      { id: "cdf-5", label: "res2 ('Error: Division by zero')", type: "statement" },
      { id: "cdf-6", label: "stdout Output", type: "return" }
    ],
    edges: [
      { id: "cdfe-1", source: "cdf-1", target: "cdf-2" },
      { id: "cdfe-2", source: "cdf-2", target: "cdf-3" },
      { id: "cdfe-3", source: "cdf-4", target: "cdf-2" },
      { id: "cdfe-4", source: "cdf-2", target: "cdf-5" },
      { id: "cdfe-5", source: "cdf-3", target: "cdf-6" },
      { id: "cdfe-6", source: "cdf-5", target: "cdf-6" }
    ]
  },
  executionTrace: [
    {
      id: "cst-1",
      stepNumber: 1,
      lineStart: 2,
      lineEnd: 9,
      description: "Define function calculate in namespace.",
      variableChanges: [{ name: "calculate", previousValue: undefined, currentValue: "<function calculate>", valueType: "function" }]
    },
    {
      id: "cst-2",
      stepNumber: 2,
      lineStart: 11,
      lineEnd: 11,
      description: "Call calculate('add', 10, 5) -> returns 15. Assign res1 = 15.",
      variableChanges: [{ name: "res1", previousValue: undefined, currentValue: 15, valueType: "int" }]
    },
    {
      id: "cst-3",
      stepNumber: 3,
      lineStart: 12,
      lineEnd: 12,
      description: "Call calculate('divide', 10, 0) -> ternary b!=0 is False -> returns 'Error: Division by zero'. Assign res2.",
      variableChanges: [{ name: "res2", previousValue: undefined, currentValue: "Error: Division by zero", valueType: "str" }]
    },
    {
      id: "cst-4",
      stepNumber: 4,
      lineStart: 13,
      lineEnd: 13,
      description: "Call calculate('multiply', 4, 3) -> returns 12. Assign res3 = 12.",
      variableChanges: [{ name: "res3", previousValue: undefined, currentValue: 12, valueType: "int" }]
    },
    {
      id: "cst-5",
      stepNumber: 5,
      lineStart: 15,
      lineEnd: 17,
      description: "Print calculation results.",
      variableChanges: [],
      output: "10 + 5 = 15\n10 / 0 = Error: Division by zero\n4 * 3 = 12\n"
    }
  ],
  concepts: [
    {
      id: "cc-1",
      name: "Dictionary Dispatch / Lookup",
      definition: "Using a dictionary to map operations to values or functions instead of long if-elif chains.",
      mentalModel: "A restaurant menu mapping food names to prices.",
      syntaxPattern: "dispatch = {'op': val}\nresult = dispatch.get(key, fallback)",
      whereInCode: "Lines 3-8",
      example: "actions = {'greet': 'Hello', 'bye': 'Goodbye'}\nprint(actions.get('greet', 'Unknown'))",
      misconception: "Creating expressions in a dictionary evaluates all expressions at dictionary creation time unless wrapped in functions."
    }
  ],
  possibleErrors: [
    {
      id: "cpe-1",
      title: "Invalid Operation Key",
      line: 8,
      whyItHappens: "Passing an operation name not present in dictionary without fallback.",
      exampleMessage: "KeyError: 'power'",
      howToInspect: "Use `dict.get(key, default)` instead of direct bracket access `dict[key]`.",
      possibleFix: "Used `.get(op, 'Invalid Operation')` to provide clean default.",
      prevention: "Always use `.get()` with default fallback for user inputs."
    }
  ],
  improvements: [
    {
      id: "cimp-1",
      category: "performance",
      currentApproach: "Evaluates all operations inside dictionary during function call.",
      problem: "Computes `a + b`, `a - b`, `a * b` even if only 'add' was requested.",
      suggestedChange: "Map operation keys to lambda functions: `{'add': lambda: a + b}`.",
      whyItHelps: "Lazy evaluation computes only the requested operation.",
      tradeOff: "Slightly more complex syntax."
    }
  ],
  interviewExplanation: {
    thirtySecondPitch: "A functional calculator utilizing dictionary dispatch for operation routing and clean edge-case fallback handling.",
    ninetySecondPitch: "This Python module encapsulates mathematical logic in a reusable function. It utilizes a dictionary lookup table to map operation identifiers to results, safely handles zero division edge cases via ternary guards, and provides fallback handling for unsupported operations via `dict.get()`.",
    businessValue: "Pattern for building extensible plugin systems, rule engines, and API action routers.",
    keyDecisions: ["Used dict.get() fallback for safe key handling without throwing KeyErrors."],
    challengesAndSolutions: [{ challenge: "Preventing zero division runtime errors", solution: "Embedded ternary guard inside division value expression" }],
    questionsAndAnswers: [{ question: "What is the advantage of dictionary dispatch over if-elif?", answer: "Dictionary dispatch provides cleaner code readability and O(1) lookup time compared to sequential condition evaluation." }],
    skillsDemonstrated: ["Functions", "Dictionaries", "Safe Lookups", "Edge Case Handling"]
  }
};
