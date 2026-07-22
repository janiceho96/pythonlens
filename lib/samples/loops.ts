import { CodeAnalysis } from "../schema/analysis";

export const loopsCode = `# Loop & List Processing
numbers = [12, 45, 7, 23, 89, 34]
high_numbers = []
total_sum = 0

for num in numbers:
    if num > 20:
        high_numbers.append(num)
        total_sum += num

average = total_sum / len(high_numbers) if len(high_numbers) > 0 else 0
print(f"High numbers (>20): {high_numbers}")
print(f"Total Sum: {total_sum}, Average: {average:.2f}")`;

export const loopsAnalysis: CodeAnalysis = {
  language: "python",
  summary: {
    purpose: "Iterates through a list of numbers, filters values greater than 20, accumulates their sum, and calculates the average.",
    inputs: ["numbers (list of integers)"],
    processingStages: [
      "Initialize input numbers list and accumulation trackers",
      "Loop through each number and evaluate condition (> 20)",
      "Append filtered numbers and add to running total",
      "Calculate average with division-by-zero protection",
      "Print summary metrics"
    ],
    outputs: ["Filtered list, Total sum integer, Average float"],
    libraries: [],
    assumptions: ["Input list contains numeric items"],
    difficulty: "intermediate"
  },
  blocks: [
    {
      id: "lb-1",
      lineStart: 2,
      lineEnd: 4,
      code: "numbers = [12, 45, 7, 23, 89, 34]\nhigh_numbers = []\ntotal_sum = 0",
      title: "Initialize List and Trackers",
      plainMeaning: {
        beginner: "Creates a list of numbers, an empty list for big numbers, and sets the total sum counter to 0.",
        practical: "Sets up input dataset and accumulation variables.",
        technical: "Instantiates list objects `numbers`, `high_numbers` and int `total_sum`.",
        business: "Prepares raw data and metrics container.",
        debug: "Check initial list elements.",
        interview: "Initializes collection state and accumulators."
      },
      whyItExists: "Prepares variables required for filtering and running total.",
      syntaxParts: [{ code: "numbers = [...]", meaning: "List literal initialization" }],
      inputs: [],
      outputs: ["numbers", "high_numbers", "total_sum"],
      variablesCreated: ["numbers", "high_numbers", "total_sum"],
      variablesModified: [],
      concepts: ["List", "Integer", "Initialization"],
      possibleErrors: []
    },
    {
      id: "lb-2",
      lineStart: 6,
      lineEnd: 9,
      code: "for num in numbers:\n    if num > 20:\n        high_numbers.append(num)\n        total_sum += num",
      title: "Loop & Filter Numbers > 20",
      plainMeaning: {
        beginner: "Goes through each number in the list. If it is bigger than 20, saves it and adds it to the running sum.",
        practical: "Iterates through `numbers`, filters items > 20, appends to `high_numbers`, and increments `total_sum`.",
        technical: "Executes `for` iteration over list iterator, applying predicate test `num > 20`.",
        business: "Applies threshold filtering to dataset.",
        debug: "Ensure `total_sum += num` executes only inside condition.",
        interview: "List iteration, conditional filtering, and reduction."
      },
      whyItExists: "Selects relevant data points and computes total.",
      syntaxParts: [{ code: "for num in numbers:", meaning: "For loop iterator" }, { code: "+=", meaning: "In-place addition" }],
      inputs: ["numbers", "high_numbers", "total_sum"],
      outputs: ["high_numbers", "total_sum"],
      variablesCreated: ["num"],
      variablesModified: ["high_numbers", "total_sum"],
      concepts: ["For Loop", "List Append", "In-place Addition"],
      possibleErrors: []
    },
    {
      id: "lb-3",
      lineStart: 11,
      lineEnd: 13,
      code: 'average = total_sum / len(high_numbers) if len(high_numbers) > 0 else 0\nprint(f"High numbers (>20): {high_numbers}")\nprint(f"Total Sum: {total_sum}, Average: {average:.2f}")',
      title: "Calculate Average & Output Metrics",
      plainMeaning: {
        beginner: "Calculates the average of the filtered numbers (safely preventing division by zero) and prints results.",
        practical: "Computes average using ternary expression and outputs formatted results with 2 decimal places.",
        technical: "Evaluates ternary expression `a if cond else b` and prints formatted string.",
        business: "Outputs calculated metrics.",
        debug: "Check float precision format `{average:.2f}`.",
        interview: "Ternary operation and formatted output."
      },
      whyItExists: "Computes summary statistic safely and displays report.",
      syntaxParts: [{ code: "... if ... else ...", meaning: "Ternary conditional expression" }],
      inputs: ["total_sum", "high_numbers"],
      outputs: ["average", "stdout"],
      variablesCreated: ["average"],
      variablesModified: [],
      concepts: ["Ternary Operator", "Division", "Float Formatting"],
      possibleErrors: ["ZeroDivisionError (prevented by ternary check)"]
    }
  ],
  controlFlow: {
    nodes: [
      { id: "ln-start", label: "Start", type: "start", lineStart: 2 },
      { id: "ln-init", label: "Init numbers, high_numbers, total_sum", type: "statement", lineStart: 2, lineEnd: 4 },
      { id: "ln-loop", label: "For each num in numbers", type: "loop", lineStart: 6, lineEnd: 6 },
      { id: "ln-cond", label: "num > 20?", type: "condition", lineStart: 7, lineEnd: 7 },
      { id: "ln-body", label: "Append num & total_sum += num", type: "statement", lineStart: 8, lineEnd: 9 },
      { id: "ln-avg", label: "Calculate average", type: "statement", lineStart: 11, lineEnd: 11 },
      { id: "ln-print", label: "Print summary", type: "return", lineStart: 12, lineEnd: 13 },
      { id: "ln-end", label: "End", type: "end", lineStart: 13 }
    ],
    edges: [
      { id: "le-1", source: "ln-start", target: "ln-init" },
      { id: "le-2", source: "ln-init", target: "ln-loop" },
      { id: "le-3", source: "ln-loop", target: "ln-cond", label: "Next item" },
      { id: "le-4", source: "ln-cond", target: "ln-body", label: "True" },
      { id: "le-5", source: "ln-cond", target: "ln-loop", label: "False" },
      { id: "le-6", source: "ln-body", target: "ln-loop" },
      { id: "le-7", source: "ln-loop", target: "ln-avg", label: "Done loop" },
      { id: "le-8", source: "ln-avg", target: "ln-print" },
      { id: "le-9", source: "ln-print", target: "ln-end" }
    ]
  },
  dataFlow: {
    nodes: [
      { id: "ldf-1", label: "numbers [12, 45, 7, 23, 89, 34]", type: "statement" },
      { id: "ldf-2", label: "Predicate num > 20", type: "transform" },
      { id: "ldf-3", label: "high_numbers [45, 23, 89, 34]", type: "statement" },
      { id: "ldf-4", label: "total_sum (191)", type: "statement" },
      { id: "ldf-5", label: "average (47.75)", type: "statement" },
      { id: "ldf-6", label: "stdout Output", type: "return" }
    ],
    edges: [
      { id: "ldfe-1", source: "ldf-1", target: "ldf-2" },
      { id: "ldfe-2", source: "ldf-2", target: "ldf-3" },
      { id: "ldfe-3", source: "ldf-2", target: "ldf-4" },
      { id: "ldfe-4", source: "ldf-3", target: "ldf-5" },
      { id: "ldfe-5", source: "ldf-4", target: "ldf-5" },
      { id: "ldfe-6", source: "ldf-5", target: "ldf-6" }
    ]
  },
  executionTrace: [
    {
      id: "lst-1",
      stepNumber: 1,
      lineStart: 2,
      lineEnd: 4,
      description: "Initialize numbers, empty high_numbers, and total_sum = 0.",
      variableChanges: [
        { name: "numbers", previousValue: undefined, currentValue: [12, 45, 7, 23, 89, 34], valueType: "list" },
        { name: "high_numbers", previousValue: undefined, currentValue: [], valueType: "list" },
        { name: "total_sum", previousValue: undefined, currentValue: 0, valueType: "int" }
      ]
    },
    {
      id: "lst-2",
      stepNumber: 2,
      lineStart: 6,
      lineEnd: 9,
      description: "Iterate item num=12: 12 > 20 is False. Skip.",
      branchDecision: { expression: "12 > 20", result: false },
      variableChanges: [{ name: "num", previousValue: undefined, currentValue: 12, valueType: "int" }]
    },
    {
      id: "lst-3",
      stepNumber: 3,
      lineStart: 6,
      lineEnd: 9,
      description: "Iterate item num=45: 45 > 20 is True. Append 45 to high_numbers, total_sum=45.",
      branchDecision: { expression: "45 > 20", result: true },
      variableChanges: [
        { name: "num", previousValue: 12, currentValue: 45, valueType: "int" },
        { name: "high_numbers", previousValue: [], currentValue: [45], valueType: "list" },
        { name: "total_sum", previousValue: 0, currentValue: 45, valueType: "int" }
      ]
    },
    {
      id: "lst-4",
      stepNumber: 4,
      lineStart: 6,
      lineEnd: 9,
      description: "Iterate items 7, 23, 89, 34. Final high_numbers=[45, 23, 89, 34], total_sum=191.",
      variableChanges: [
        { name: "num", previousValue: 45, currentValue: 34, valueType: "int" },
        { name: "high_numbers", previousValue: [45], currentValue: [45, 23, 89, 34], valueType: "list" },
        { name: "total_sum", previousValue: 45, currentValue: 191, valueType: "int" }
      ]
    },
    {
      id: "lst-5",
      stepNumber: 5,
      lineStart: 11,
      lineEnd: 13,
      description: "Calculate average = 191 / 4 = 47.75 and print results.",
      variableChanges: [{ name: "average", previousValue: undefined, currentValue: 47.75, valueType: "float" }],
      output: "High numbers (>20): [45, 23, 89, 34]\nTotal Sum: 191, Average: 47.75\n"
    }
  ],
  concepts: [
    {
      id: "lc-1",
      name: "List Accumulation",
      definition: "Iterating over a collection while maintaining running counts or building a new filtered list.",
      mentalModel: "Filtering marble colors into a separate jar while counting total weight on a scale.",
      syntaxPattern: "for item in items:\n    if cond:\n        result.append(item)",
      whereInCode: "Lines 6-9",
      example: "evens = []\nfor i in range(10):\n    if i % 2 == 0:\n        evens.append(i)",
      misconception: "Modifying a list while looping over it can cause skipped elements; append to a new list instead."
    }
  ],
  possibleErrors: [
    {
      id: "lpe-1",
      title: "Zero Division Error",
      line: 11,
      whyItHappens: "Dividing total_sum by `len(high_numbers)` when no items matched the condition (> 20).",
      exampleMessage: "ZeroDivisionError: division by zero",
      howToInspect: "Check length of list using `len(high_numbers)`.",
      possibleFix: "Use ternary check `len(high_numbers) if len(high_numbers) > 0 else 0`.",
      prevention: "Always guard division operations."
    }
  ],
  improvements: [
    {
      id: "limp-1",
      category: "readability",
      currentApproach: "Manual for loop for list filtering.",
      problem: "Can be written more compactly using list comprehension.",
      suggestedChange: "high_numbers = [n for n in numbers if n > 20]",
      whyItHelps: "More Pythonic and concise.",
      tradeOff: "Can be harder for absolute beginners to parse."
    }
  ],
  interviewExplanation: {
    thirtySecondPitch: "Demonstrates list iteration, conditional filtering, running total accumulation, and safe average calculation using Python.",
    ninetySecondPitch: "This code processes an integer array by filtering elements based on a threshold (>20), maintaining an accumulated sum, and using defensive ternary evaluation to compute the mean while guarding against zero division.",
    businessValue: "Fundamental pattern for batch filtering, total billing calculations, and financial averaging.",
    keyDecisions: ["Guarded division using ternary condition to avoid ZeroDivisionError."],
    challengesAndSolutions: [{ challenge: "Preventing zero division on empty filters", solution: "Ternary default to 0" }],
    questionsAndAnswers: [{ question: "How would you write this using built-in functions?", answer: "Use `high_numbers = list(filter(lambda x: x > 20, numbers))` and `sum(high_numbers)`." }],
    skillsDemonstrated: ["List Manipulation", "Filtering", "Accumulation", "Defensive Math"]
  }
};
