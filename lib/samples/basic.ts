import { CodeAnalysis } from "../schema/analysis";

export const basicCode = `# Temperature Classifier
temp_celsius = 28

if temp_celsius >= 30:
    category = "Hot"
elif temp_celsius >= 20:
    category = "Warm"
else:
    category = "Cold"

print(f"Temperature is {temp_celsius}°C ({category})")`;

export const basicAnalysis: CodeAnalysis = {
  language: "python",
  summary: {
    purpose: "Classifies a numerical temperature value into 'Hot', 'Warm', or 'Cold' categories using conditional logic.",
    inputs: ["temp_celsius (integer)"],
    processingStages: [
      "Initialize temperature variable",
      "Evaluate temperature against thresholds (30°C and 20°C)",
      "Assign appropriate category string",
      "Format and print result message"
    ],
    outputs: ["Formatted temperature statement string"],
    libraries: [],
    assumptions: ["Temperature is provided in Celsius as a number"],
    difficulty: "beginner"
  },
  blocks: [
    {
      id: "b-1",
      lineStart: 2,
      lineEnd: 2,
      code: "temp_celsius = 28",
      title: "Initialize Temperature Variable",
      plainMeaning: {
        beginner: "Creates a variable named temp_celsius and sets its value to 28.",
        practical: "Stores the integer 28 in memory.",
        technical: "Assigns int literal 28 to identifier temp_celsius.",
        business: "Sets current environment sensor metric.",
        debug: "Check variable assignment value.",
        interview: "Stores input scalar metric."
      },
      whyItExists: "Establishes input state for evaluation.",
      syntaxParts: [{ code: "temp_celsius =", meaning: "Variable name" }, { code: "28", meaning: "Integer value" }],
      inputs: [],
      outputs: ["temp_celsius"],
      variablesCreated: ["temp_celsius"],
      variablesModified: [],
      concepts: ["Variable", "Assignment", "Integer"],
      possibleErrors: []
    },
    {
      id: "b-2",
      lineStart: 4,
      lineEnd: 9,
      code: `if temp_celsius >= 30:\n    category = "Hot"\nelif temp_celsius >= 20:\n    category = "Warm"\nelse:\n    category = "Cold"`,
      title: "Evaluate Temperature Category",
      plainMeaning: {
        beginner: "Checks if temperature is 30 or higher (Hot). If not, checks if 20 or higher (Warm). Otherwise sets it to Cold.",
        practical: "Executes if-elif-else branch to categorize temperature.",
        technical: "Branch decision tree testing expressions `>= 30` and `>= 20`.",
        business: "Applies business classification rule.",
        debug: "Ensure branch conditions don't overlap.",
        interview: "Conditional decision logic."
      },
      whyItExists: "Determines category label based on threshold logic.",
      syntaxParts: [{ code: "if / elif / else", meaning: "Branch keywords" }],
      inputs: ["temp_celsius"],
      outputs: ["category"],
      variablesCreated: ["category"],
      variablesModified: [],
      concepts: ["Conditional", "Comparison", "Branching"],
      possibleErrors: []
    },
    {
      id: "b-3",
      lineStart: 11,
      lineEnd: 11,
      code: 'print(f"Temperature is {temp_celsius}°C ({category})")',
      title: "Print Formatted Result",
      plainMeaning: {
        beginner: "Prints the temperature number and category in a nice sentence.",
        practical: "Outputs formatted string using Python f-string interpolation.",
        technical: "Evaluates formatted string literal and writes to stdout.",
        business: "Displays final user report.",
        debug: "Check output string formatting.",
        interview: "F-string formatting and output."
      },
      whyItExists: "Displays result to user.",
      syntaxParts: [{ code: "f\"...\"", meaning: "Formatted string literal" }],
      inputs: ["temp_celsius", "category"],
      outputs: ["stdout"],
      variablesCreated: [],
      variablesModified: [],
      concepts: ["String", "Print", "f-string"],
      possibleErrors: []
    }
  ],
  controlFlow: {
    nodes: [
      { id: "n-start", label: "Start", type: "start", lineStart: 2 },
      { id: "n-1", label: "temp_celsius = 28", type: "statement", lineStart: 2, lineEnd: 2 },
      { id: "n-2", label: "temp_celsius >= 30?", type: "condition", lineStart: 4, lineEnd: 4 },
      { id: "n-hot", label: "category = 'Hot'", type: "statement", lineStart: 5, lineEnd: 5 },
      { id: "n-3", label: "temp_celsius >= 20?", type: "condition", lineStart: 6, lineEnd: 6 },
      { id: "n-warm", label: "category = 'Warm'", type: "statement", lineStart: 7, lineEnd: 7 },
      { id: "n-cold", label: "category = 'Cold'", type: "statement", lineStart: 9, lineEnd: 9 },
      { id: "n-print", label: "print(...)", type: "return", lineStart: 11, lineEnd: 11 },
      { id: "n-end", label: "End", type: "end", lineStart: 11 }
    ],
    edges: [
      { id: "e-1", source: "n-start", target: "n-1" },
      { id: "e-2", source: "n-1", target: "n-2" },
      { id: "e-3", source: "n-2", target: "n-hot", label: "True" },
      { id: "e-4", source: "n-2", target: "n-3", label: "False" },
      { id: "e-5", source: "n-3", target: "n-warm", label: "True" },
      { id: "e-6", source: "n-3", target: "n-cold", label: "False" },
      { id: "e-7", source: "n-hot", target: "n-print" },
      { id: "e-8", source: "n-warm", target: "n-print" },
      { id: "e-9", source: "n-cold", target: "n-print" },
      { id: "e-10", source: "n-print", target: "n-end" }
    ]
  },
  dataFlow: {
    nodes: [
      { id: "df-1", label: "temp_celsius (28)", type: "statement" },
      { id: "df-2", label: "Comparison (>= 20)", type: "transform" },
      { id: "df-3", label: "category ('Warm')", type: "statement" },
      { id: "df-4", label: "stdout Output", type: "return" }
    ],
    edges: [
      { id: "dfe-1", source: "df-1", target: "df-2" },
      { id: "dfe-2", source: "df-2", target: "df-3" },
      { id: "dfe-3", source: "df-1", target: "df-4" },
      { id: "dfe-4", source: "df-3", target: "df-4" }
    ]
  },
  executionTrace: [
    {
      id: "st-1",
      stepNumber: 1,
      lineStart: 2,
      lineEnd: 2,
      description: "Initialize temp_celsius = 28.",
      variableChanges: [{ name: "temp_celsius", previousValue: undefined, currentValue: 28, valueType: "int" }]
    },
    {
      id: "st-2",
      stepNumber: 2,
      lineStart: 4,
      lineEnd: 4,
      description: "Evaluate temp_celsius >= 30 (28 >= 30) -> False.",
      branchDecision: { expression: "temp_celsius >= 30", result: false },
      variableChanges: []
    },
    {
      id: "st-3",
      stepNumber: 3,
      lineStart: 6,
      lineEnd: 6,
      description: "Evaluate temp_celsius >= 20 (28 >= 20) -> True.",
      branchDecision: { expression: "temp_celsius >= 20", result: true },
      variableChanges: []
    },
    {
      id: "st-4",
      stepNumber: 4,
      lineStart: 7,
      lineEnd: 7,
      description: "Assign category = 'Warm'.",
      variableChanges: [{ name: "category", previousValue: undefined, currentValue: "Warm", valueType: "str" }]
    },
    {
      id: "st-5",
      stepNumber: 5,
      lineStart: 11,
      lineEnd: 11,
      description: "Print result string.",
      variableChanges: [],
      output: "Temperature is 28°C (Warm)\n"
    }
  ],
  concepts: [
    {
      id: "c-1",
      name: "If-Elif-Else Statement",
      definition: "Executes different code blocks based on boolean conditions.",
      mentalModel: "A series of doors: you open the first door that matches your condition.",
      syntaxPattern: "if cond:\n    ...\nelif cond2:\n    ...\nelse:\n    ...",
      whereInCode: "Lines 4-9",
      example: "x = 5\nif x > 0:\n    print('positive')",
      misconception: "Multiple 'if' statements check every condition; 'elif' stops after the first True match."
    }
  ],
  possibleErrors: [
    {
      id: "pe-1",
      title: "TypeError in Comparison",
      line: 4,
      whyItHappens: "Comparing string to integer (e.g., '28' >= 30).",
      exampleMessage: "TypeError: '>=' not supported between instances of 'str' and 'int'",
      howToInspect: "Check type using `type(temp_celsius)`.",
      possibleFix: "Cast to int using `int(temp_celsius)`.",
      prevention: "Ensure numeric inputs are parsed to numbers."
    }
  ],
  improvements: [
    {
      id: "imp-1",
      category: "robustness",
      currentApproach: "Hardcoded input value.",
      problem: "Cannot take dynamic user input.",
      suggestedChange: "Wrap logic inside a function `def classify_temp(temp):`.",
      whyItHelps: "Reusable and testable.",
      tradeOff: "Slightly more code."
    }
  ],
  interviewExplanation: {
    thirtySecondPitch: "A clean Python script demonstrating threshold-based conditional classification using if-elif-else statements and string interpolation.",
    ninetySecondPitch: "This script demonstrates basic control flow in Python. It assigns a numerical temperature, checks it against ordinal thresholds (30°C, 20°C), sets a descriptive string category, and uses an f-string to output a human-readable result.",
    businessValue: "Foundation for business decision rule engines and status indicators.",
    keyDecisions: ["Used ordered thresholds from high to low for clear branching logic."],
    challengesAndSolutions: [{ challenge: "Ensuring non-overlapping conditions", solution: "Structured thresholds hierarchically" }],
    questionsAndAnswers: [{ question: "Why use elif instead of multiple ifs?", answer: "Elif ensures mutually exclusive evaluation and prevents redundant condition checks once a match is found." }],
    skillsDemonstrated: ["Control Flow", "Variables", "String Formatting"]
  }
};
