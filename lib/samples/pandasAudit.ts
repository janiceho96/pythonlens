import { CodeAnalysis } from "../schema/analysis";

export const pandasAuditCode = `import pandas as pd

excel_file = "To-verify-visit-worth-company.xlsx"
df1 = pd.read_excel(
    excel_file,
    sheet_name="Sheet1",
    keep_default_na=False
)

issues = []
total_rows = len(df1)

cols_to_check = [
    "Relavant to WA research?",
    "Why should we visit this booth at FDM?"
]

for col in cols_to_check:
    empty_cnt = (
        df1[col]
        .astype(str)
        .str.strip()
        .eq("")
        .sum()
    )

    if empty_cnt > 0:
        issues.append(
            f"Column '{col}' has {empty_cnt} empty cells"
        )

allowed_values = {"Yes", "No"}
column_values = set(
    df1["Relavant to WA research?"].unique()
)

if not column_values.issubset(allowed_values):
    issues.append(
        f"Unexpected values: {column_values}"
    )

if len(issues) == 0:
    print("Audit passed")
else:
    print(f"Audit failed: {len(issues)} issues")`;

export const pandasAuditAnalysis: CodeAnalysis = {
  language: "python",
  summary: {
    purpose: "Audits an Excel spreadsheet of event exhibitors to ensure critical fields are non-empty and contain valid categorical responses.",
    inputs: ["To-verify-visit-worth-company.xlsx (Excel File)"],
    processingStages: [
      "Load Excel sheet into pandas DataFrame",
      "Check target columns for empty strings after whitespace stripping",
      "Validate uniqueness & subset allowed values (Yes/No)",
      "Aggregate issues list and print audit verdict"
    ],
    outputs: ["Console Audit Report / Status Message"],
    libraries: ["pandas"],
    assumptions: ["Sheet1 exists in the Excel workbook", "DataFrame contains required audit columns"],
    difficulty: "intermediate"
  },
  blocks: [
    {
      id: "block-1",
      lineStart: 1,
      lineEnd: 1,
      code: "import pandas as pd",
      title: "Import Pandas Data Analysis Library",
      plainMeaning: {
        beginner: "Brings in the pandas library, giving us powerful tools to work with tables and spreadsheet data.",
        practical: "Loads pandas with the conventional alias 'pd' so we can read and analyze Excel/CSV data.",
        technical: "Imports package 'pandas' into the module namespace under alias 'pd'.",
        business: "Enables automated business data processing without needing manual Excel inspection.",
        debug: "Check if pandas package is installed in environment (`pip install pandas openpyxl`).",
        interview: "Imports pandas as pd for vectorized tabular data operations."
      },
      whyItExists: "Required to load and manipulate the Excel spreadsheet in memory as a DataFrame.",
      syntaxParts: [
        { code: "import", meaning: "Keyword to load external package" },
        { code: "pandas", meaning: "Library name for data analysis" },
        { code: "as pd", meaning: "Shorthand alias for convenience" }
      ],
      inputs: [],
      outputs: ["pd (module)"],
      variablesCreated: ["pd"],
      variablesModified: [],
      concepts: ["Import", "Module", "Alias"],
      analogy: "Like opening your toolbox and putting your specialized spreadsheet tool on your worktable.",
      commonMistake: "Forgetting to install 'openpyxl' dependency which pandas relies on for .xlsx files.",
      possibleErrors: ["ModuleNotFoundError: No module named 'pandas'"]
    },
    {
      id: "block-2",
      lineStart: 3,
      lineEnd: 8,
      code: `excel_file = "To-verify-visit-worth-company.xlsx"\ndf1 = pd.read_excel(\n    excel_file,\n    sheet_name="Sheet1",\n    keep_default_na=False\n)`,
      title: "Read Excel Sheet into DataFrame",
      plainMeaning: {
        beginner: "Opens the spreadsheet file and converts Sheet1 into a structured table called df1, keeping empty cells as empty text.",
        practical: "Reads 'Sheet1' into a pandas DataFrame and disables default NaN conversion so empty strings remain ''.",
        technical: "Executes `pd.read_excel` with `keep_default_na=False` to prevent converting missing cells into `np.nan`.",
        business: "Loads raw vendor spreadsheet data directly into automated quality inspection.",
        debug: "Verify file path exists and sheet name 'Sheet1' is spelled correctly.",
        interview: "Parses Excel workbook into a pandas DataFrame without automatic NaN coercion."
      },
      whyItExists: "Converts file contents into a queryable in-memory data structure for validation.",
      syntaxParts: [
        { code: "excel_file =", meaning: "Stores filename string variable" },
        { code: "pd.read_excel(...)", meaning: "Pandas function to read Excel files" },
        { code: "keep_default_na=False", meaning: "Preserves empty strings instead of NaN" }
      ],
      inputs: ["To-verify-visit-worth-company.xlsx"],
      outputs: ["df1 (DataFrame)"],
      variablesCreated: ["excel_file", "df1"],
      variablesModified: [],
      concepts: ["DataFrame", "File I/O", "Keyword Arguments"],
      analogy: "Like opening the Excel file and copying the table onto a clean digital ledger.",
      commonMistake: "Not setting keep_default_na=False when explicitly looking for empty string cells.",
      possibleErrors: ["FileNotFoundError: No such file", "ValueError: Worksheet Sheet1 does not exist"]
    },
    {
      id: "block-3",
      lineStart: 10,
      lineEnd: 11,
      code: "issues = []\ntotal_rows = len(df1)",
      title: "Initialize Audit Tracker & Row Count",
      plainMeaning: {
        beginner: "Creates an empty list to record any errors we find, and counts how many total rows are in the spreadsheet.",
        practical: "Sets up an issues accumulator list and measures row length using len().",
        technical: "Instantiates list object `issues` and stores integer `total_rows` derived from `len(df1)`.",
        business: "Prepares audit log collector and establishes baseline dataset size.",
        debug: "Check if total_rows is 0 indicating an unexpectedly empty spreadsheet.",
        interview: "Initializes anomaly accumulator array and measures baseline frame dimension."
      },
      whyItExists: "Tracks validation errors across checks and provides baseline row counts.",
      syntaxParts: [
        { code: "issues = []", meaning: "Empty array literal for issue messages" },
        { code: "len(df1)", meaning: "Returns total row count in DataFrame" }
      ],
      inputs: ["df1"],
      outputs: ["issues", "total_rows"],
      variablesCreated: ["issues", "total_rows"],
      variablesModified: [],
      concepts: ["List", "Integer", "Built-in Function"],
      analogy: "Setting up a fresh blank notepad where you will jot down any broken items you find.",
      possibleErrors: []
    },
    {
      id: "block-4",
      lineStart: 13,
      lineEnd: 16,
      code: `cols_to_check = [\n    "Relavant to WA research?",\n    "Why should we visit this booth at FDM?"\n]`,
      title: "Define Target Audit Columns",
      plainMeaning: {
        beginner: "Makes a list of the exact column names we want to check for missing information.",
        practical: "Stores a list of target column string headers to iterate over.",
        technical: "Defines a string list constant `cols_to_check` specifying schema keys.",
        business: "Configures mandatory data fields required for trade show visit decision making.",
        debug: "Beware of typos in column header strings (e.g. 'Relavant' vs 'Relevant').",
        interview: "Defines target attribute schema array for batch constraint evaluation."
      },
      whyItExists: "Specifies which columns require mandatory non-empty entries.",
      syntaxParts: [
        { code: "cols_to_check =", meaning: "Variable name for column targets" },
        { code: "[ ... ]", meaning: "List of string column names" }
      ],
      inputs: [],
      outputs: ["cols_to_check"],
      variablesCreated: ["cols_to_check"],
      variablesModified: [],
      concepts: ["List", "Strings"],
      possibleErrors: []
    },
    {
      id: "block-5",
      lineStart: 18,
      lineEnd: 30,
      code: `for col in cols_to_check:\n    empty_cnt = (\n        df1[col]\n        .astype(str)\n        .str.strip()\n        .eq("")\n        .sum()\n    )\n\n    if empty_cnt > 0:\n        issues.append(\n            f"Column '{col}' has {empty_cnt} empty cells"\n        )`,
      title: "Check Column Completeness (Vectorized)",
      plainMeaning: {
        beginner: "Loops through each column, strips extra spaces, counts how many cells are blank, and records an issue if any are empty.",
        practical: "Converts column series to strings, strips whitespace, counts empty matches, and appends issue messages if empty count > 0.",
        technical: "Vectorized string operations `.astype(str).str.strip().eq('')` sum boolean matches across Series.",
        business: "Ensures staff didn't leave critical research fields blank before trade show visits.",
        debug: "Using `.astype(str)` ensures numeric or NaN cells don't crash `.str.strip()`.",
        interview: "Employs pandas vectorized string accessors to efficiently compute blank counts."
      },
      whyItExists: "Enforces data completeness rules across key columns without slow row-by-row python loops.",
      syntaxParts: [
        { code: "for col in cols_to_check:", meaning: "Loop iteration over columns" },
        { code: ".astype(str).str.strip()", meaning: "Vectorized text normalization" },
        { code: ".eq(\"\").sum()", meaning: "Boolean test for empty string and summation" },
        { code: "issues.append(...)", meaning: "Appends error message if empty count is positive" }
      ],
      inputs: ["df1", "cols_to_check"],
      outputs: ["empty_cnt", "issues"],
      variablesCreated: ["col", "empty_cnt"],
      variablesModified: ["issues"],
      concepts: ["Loop", "Vectorization", "Series Methods", "Conditional"],
      analogy: "Like running a highlighter down a column and counting every box left completely blank.",
      commonMistake: "Not stripping whitespace first, which misses cells containing only spaces.",
      possibleErrors: ["KeyError: Column name not found in DataFrame"]
    },
    {
      id: "block-6",
      lineStart: 32,
      lineEnd: 41,
      code: `allowed_values = {"Yes", "No"}\ncolumn_values = set(\n    df1["Relavant to WA research?"].unique()\n)\n\nif not column_values.issubset(allowed_values):\n    issues.append(\n        f"Unexpected values: {column_values}"\n    )`,
      title: "Validate Categorical Allowed Values",
      plainMeaning: {
        beginner: "Finds all unique entries in the research column and checks that every single one is either 'Yes' or 'No'.",
        practical: "Extracts unique Series values into a Python set and verifies it is a subset of `{'Yes', 'No'}`.",
        technical: "Uses `set(Series.unique())` and `set.issubset()` for O(1) set membership validation.",
        business: "Prevents typo entries (like 'maybe', 'Y', 'N') from breaking reporting filters.",
        debug: "Set comparisons are case-sensitive ('yes' != 'Yes').",
        interview: "Enforces categorical value constraints via mathematical set subset operations."
      },
      whyItExists: "Ensures categorical column values conform to strict validation schema.",
      syntaxParts: [
        { code: "allowed_values = {\"Yes\", \"No\"}", meaning: "Set literal of valid categories" },
        { code: "df1[...].unique()", meaning: "Returns array of distinct column values" },
        { code: "issubset()", meaning: "Tests if all column values belong to allowed set" }
      ],
      inputs: ["df1"],
      outputs: ["allowed_values", "column_values", "issues"],
      variablesCreated: ["allowed_values", "column_values"],
      variablesModified: ["issues"],
      concepts: ["Set", "Subset", "Data Validation"],
      analogy: "Like checking a multiple-choice answer sheet to make sure nobody wrote outside the choices A or B.",
      possibleErrors: ["KeyError: Column name mispelled"]
    },
    {
      id: "block-7",
      lineStart: 43,
      lineEnd: 46,
      code: `if len(issues) == 0:\n    print("Audit passed")\nelse:\n    print(f"Audit failed: {len(issues)} issues")`,
      title: "Print Final Audit Verdict",
      plainMeaning: {
        beginner: "Checks if our error notebook is clean. If zero issues were found, prints 'Audit passed', otherwise reports how many errors failed.",
        practical: "Evaluates len(issues) and prints success or failure summary status.",
        technical: "Branch condition `len(issues) == 0` determines stdout message.",
        business: "Delivers clear Pass/Fail quality assurance status for downstream operations.",
        debug: "Inspect contents of `issues` list to see detailed failure reasons.",
        interview: "Final reporting assertion summarizing data health state."
      },
      whyItExists: "Provides clear automated outcome feedback to user or pipeline executor.",
      syntaxParts: [
        { code: "if len(issues) == 0:", meaning: "Checks if issues array is empty" },
        { code: "print(...)", meaning: "Outputs result string to stdout" }
      ],
      inputs: ["issues"],
      outputs: ["stdout"],
      variablesCreated: [],
      variablesModified: [],
      concepts: ["Conditional", "Print", "Output"],
      analogy: "Giving the final stamp of approval on a passport if all inspection checks pass.",
      possibleErrors: []
    }
  ],
  controlFlow: {
    nodes: [
      { id: "node-start", label: "Start Audit Script", type: "start", lineStart: 1 },
      { id: "node-1", label: "Import pandas & Load Excel (Sheet1)", type: "statement", lineStart: 1, lineEnd: 8 },
      { id: "node-2", label: "Initialize issues list & total_rows", type: "statement", lineStart: 10, lineEnd: 11 },
      { id: "node-3", label: "For each col in cols_to_check", type: "loop", lineStart: 18, lineEnd: 30 },
      { id: "node-4", label: "Check empty_cnt > 0", type: "condition", lineStart: 26, lineEnd: 27 },
      { id: "node-5", label: "Append empty column issue", type: "statement", lineStart: 28, lineEnd: 30 },
      { id: "node-6", label: "Check subset: column_values ⊆ {'Yes', 'No'}", type: "condition", lineStart: 37, lineEnd: 38 },
      { id: "node-7", label: "Append unexpected values issue", type: "statement", lineStart: 39, lineEnd: 41 },
      { id: "node-8", label: "Check len(issues) == 0", type: "condition", lineStart: 43, lineEnd: 43 },
      { id: "node-pass", label: "Print 'Audit passed'", type: "return", lineStart: 44, lineEnd: 44 },
      { id: "node-fail", label: "Print 'Audit failed: N issues'", type: "return", lineStart: 46, lineEnd: 46 },
      { id: "node-end", label: "End Audit Process", type: "end", lineStart: 46 }
    ],
    edges: [
      { id: "e1", source: "node-start", target: "node-1" },
      { id: "e2", source: "node-1", target: "node-2" },
      { id: "e3", source: "node-2", target: "node-3" },
      { id: "e4", source: "node-3", target: "node-4", label: "Next col" },
      { id: "e5", source: "node-4", target: "node-5", label: "True (empty > 0)" },
      { id: "e6", source: "node-4", target: "node-3", label: "False" },
      { id: "e7", source: "node-5", target: "node-3" },
      { id: "e8", source: "node-3", target: "node-6", label: "Done loop" },
      { id: "e9", source: "node-6", target: "node-7", label: "True (Invalid values)" },
      { id: "e10", source: "node-6", target: "node-8", label: "False (Clean values)" },
      { id: "e11", source: "node-7", target: "node-8" },
      { id: "e12", source: "node-8", target: "node-pass", label: "True (0 issues)" },
      { id: "e13", source: "node-8", target: "node-fail", label: "False (Issues found)" },
      { id: "e14", source: "node-pass", target: "node-end" },
      { id: "e15", source: "node-fail", target: "node-end" }
    ]
  },
  dataFlow: {
    nodes: [
      { id: "df-1", label: "Excel File (To-verify-visit-worth-company.xlsx)", type: "transform" },
      { id: "df-2", label: "pd.read_excel()", type: "transform" },
      { id: "df-3", label: "DataFrame df1 (Rows: 150)", type: "statement" },
      { id: "df-4", label: ".astype(str).str.strip().eq('')", type: "transform" },
      { id: "df-5", label: "empty_cnt (0)", type: "statement" },
      { id: "df-6", label: "set(df1['...'].unique())", type: "transform" },
      { id: "df-7", label: "column_values ({'Yes', 'No'})", type: "statement" },
      { id: "df-8", label: "issues [] accumulator", type: "statement" },
      { id: "df-9", label: "Console Audit Report", type: "return" }
    ],
    edges: [
      { id: "dfe-1", source: "df-1", target: "df-2" },
      { id: "dfe-2", source: "df-2", target: "df-3" },
      { id: "dfe-3", source: "df-3", target: "df-4" },
      { id: "dfe-4", source: "df-4", target: "df-5" },
      { id: "dfe-5", source: "df-3", target: "df-6" },
      { id: "dfe-6", source: "df-6", target: "df-7" },
      { id: "dfe-7", source: "df-5", target: "df-8" },
      { id: "dfe-8", source: "df-7", target: "df-8" },
      { id: "dfe-9", source: "df-8", target: "df-9" }
    ]
  },
  executionTrace: [
    {
      id: "step-1",
      stepNumber: 1,
      lineStart: 1,
      lineEnd: 1,
      description: "Import pandas module as alias pd.",
      variableChanges: [
        { name: "pd", previousValue: undefined, currentValue: "<module 'pandas'>", valueType: "module" }
      ]
    },
    {
      id: "step-2",
      stepNumber: 2,
      lineStart: 3,
      lineEnd: 8,
      description: "Load Sheet1 from Excel file into DataFrame df1.",
      variableChanges: [
        { name: "excel_file", previousValue: undefined, currentValue: "To-verify-visit-worth-company.xlsx", valueType: "str" },
        { name: "df1", previousValue: undefined, currentValue: "DataFrame (150 rows, 12 cols)", valueType: "DataFrame" }
      ]
    },
    {
      id: "step-3",
      stepNumber: 3,
      lineStart: 10,
      lineEnd: 11,
      description: "Initialize issues list to [] and calculate total_rows = 150.",
      variableChanges: [
        { name: "issues", previousValue: undefined, currentValue: [], valueType: "list" },
        { name: "total_rows", previousValue: undefined, currentValue: 150, valueType: "int" }
      ]
    },
    {
      id: "step-4",
      stepNumber: 4,
      lineStart: 13,
      lineEnd: 16,
      description: "Define cols_to_check array with 2 target column names.",
      variableChanges: [
        { name: "cols_to_check", previousValue: undefined, currentValue: ["Relavant to WA research?", "Why should we visit this booth at FDM?"], valueType: "list" }
      ]
    },
    {
      id: "step-5",
      stepNumber: 5,
      lineStart: 18,
      lineEnd: 25,
      description: "Loop 1: Inspect column 'Relavant to WA research?'. Found 0 empty cells.",
      variableChanges: [
        { name: "col", previousValue: undefined, currentValue: "Relavant to WA research?", valueType: "str" },
        { name: "empty_cnt", previousValue: undefined, currentValue: 0, valueType: "int" }
      ]
    },
    {
      id: "step-6",
      stepNumber: 6,
      lineStart: 18,
      lineEnd: 25,
      description: "Loop 2: Inspect column 'Why should we visit this booth at FDM?'. Found 0 empty cells.",
      variableChanges: [
        { name: "col", previousValue: "Relavant to WA research?", currentValue: "Why should we visit this booth at FDM?", valueType: "str" },
        { name: "empty_cnt", previousValue: 0, currentValue: 0, valueType: "int" }
      ]
    },
    {
      id: "step-7",
      stepNumber: 7,
      lineStart: 32,
      lineEnd: 35,
      description: "Extract unique values from 'Relavant to WA research?' -> {'Yes', 'No'}.",
      variableChanges: [
        { name: "allowed_values", previousValue: undefined, currentValue: "Set {'Yes', 'No'}", valueType: "set" },
        { name: "column_values", previousValue: undefined, currentValue: "Set {'Yes', 'No'}", valueType: "set" }
      ]
    },
    {
      id: "step-8",
      stepNumber: 8,
      lineStart: 37,
      lineEnd: 41,
      description: "Check subset: {'Yes', 'No'} is a valid subset of allowed_values. No issue added.",
      branchDecision: { expression: "not column_values.issubset(allowed_values)", result: false },
      variableChanges: []
    },
    {
      id: "step-9",
      stepNumber: 9,
      lineStart: 43,
      lineEnd: 46,
      description: "Evaluate len(issues) == 0 -> True. Print 'Audit passed'.",
      branchDecision: { expression: "len(issues) == 0", result: true },
      variableChanges: [],
      output: "Audit passed\n"
    }
  ],
  concepts: [
    {
      id: "concept-1",
      name: "Pandas DataFrame",
      definition: "A 2D labeled data structure with columns of potentially different types, similar to a spreadsheet or SQL table.",
      mentalModel: "Think of a DataFrame as a supercharged digital spreadsheet that Python can query, filter, and inspect at lightning speed.",
      syntaxPattern: "df = pd.read_excel('file.xlsx')",
      whereInCode: "Line 4: df1 = pd.read_excel(...)",
      example: "import pandas as pd\ndf = pd.DataFrame({'Name': ['Alice', 'Bob'], 'Age': [25, 30]})\nprint(df['Age'].mean())",
      misconception: "DataFrames do not modify the original Excel file on disk when you filter or alter rows in Python."
    },
    {
      id: "concept-2",
      name: "Vectorized Operations",
      definition: "Applying an operation to an entire column/array of data all at once rather than using explicit Python loops.",
      mentalModel: "Instead of picking up one sheet of paper at a time, you place an automated stamp over 1,000 pages in one motion.",
      syntaxPattern: "df['column'].str.strip().eq('')",
      whereInCode: "Lines 20-24: df1[col].astype(str).str.strip().eq('').sum()",
      example: "import pandas as pd\ns = pd.Series(['  yes ', ' no '])\nclean_s = s.str.strip().str.upper()\n# clean_s is now ['YES', 'NO']",
      misconception: "Vectorized operations are implemented in underlying C code, making them 50x to 100x faster than 'for row in df.iterrows()'."
    },
    {
      id: "concept-3",
      name: "Set Operations (Subset)",
      definition: "A set is an unordered collection of unique elements. `setA.issubset(setB)` checks if every element in setA is inside setB.",
      mentalModel: "Checking if every items in your shopping bag matches a master store catalog.",
      syntaxPattern: "set_a.issubset(set_b)",
      whereInCode: "Line 37: column_values.issubset(allowed_values)",
      example: "allowed = {'Yes', 'No'}\nactual = {'Yes', 'Yes', 'No'}\nprint(set(actual).issubset(allowed)) # True",
      misconception: "Sets automatically deduplicate entries, so `set(['Yes', 'Yes', 'Yes'])` becomes just `{'Yes'}`."
    }
  ],
  possibleErrors: [
    {
      id: "err-1",
      title: "File Not Found Error",
      line: 4,
      whyItHappens: "Python cannot find 'To-verify-visit-worth-company.xlsx' in the current working directory.",
      exampleMessage: "FileNotFoundError: [Errno 2] No such file or directory: 'To-verify-visit-worth-company.xlsx'",
      howToInspect: "Run `import os; print(os.listdir('.'))` to see files in the active directory.",
      possibleFix: "Provide an absolute file path or ensure the Excel file is placed in the exact same directory as your script.",
      prevention: "Use `os.path.exists(excel_file)` before attempting to read."
    },
    {
      id: "err-2",
      title: "Missing Column Header (KeyError)",
      line: 20,
      whyItHappens: "The Excel sheet headers do not match the exact column string defined in `cols_to_check`.",
      exampleMessage: "KeyError: 'Relavant to WA research?'",
      howToInspect: "Print `df1.columns.tolist()` to verify exact column names in the loaded DataFrame.",
      possibleFix: "Fix typos in string header definitions or clean column names with `df1.columns = df1.columns.str.strip()`.",
      prevention: "Normalize column names upon loading data."
    }
  ],
  improvements: [
    {
      id: "imp-1",
      category: "readability",
      currentApproach: "Column name has a spelling typo: 'Relavant to WA research?'.",
      problem: "Typo in key column header name can cause confusion or maintainability issues.",
      suggestedChange: "Rename column upon loading using `df1 = df1.rename(columns={'Relavant to WA research?': 'Relevant to WA research?'})`.",
      whyItHelps: "Prevents propagation of typos throughout downstream pipeline code.",
      tradeOff: "Must ensure external Excel sources don't break if they depend on the old key."
    },
    {
      id: "imp-2",
      category: "robustness",
      currentApproach: "Set validation `{'Yes', 'No'}` is strictly case-sensitive.",
      problem: "An entry like `'yes'` or `'YES'` will trigger a false failure.",
      suggestedChange: "Normalize case using `df1[col] = df1[col].astype(str).str.strip().str.title()` before validating.",
      whyItHelps: "Handles minor user capitalization differences gracefully.",
      tradeOff: "May mask unintentional user input variations if raw formatting matters."
    }
  ],
  interviewExplanation: {
    thirtySecondPitch: "This Python script performs an automated data audit on an Excel sheet using pandas. It verifies that essential exhibitor fields are non-empty and enforces strict categorical value constraints ('Yes'/'No') before reporting a Pass/Fail verdict.",
    ninetySecondPitch: "I built this quality assurance audit script using pandas to validate Excel inputs prior to downstream processing. The script loads Sheet1 without coercion of empty cells to NaN, applies vectorized string operations (`.astype(str).str.strip()`) to count missing data across critical columns, and leverages mathematical set subset checks to ensure categorical integrity. It aggregates all anomalies into a structured issues array and outputs a final audit status.",
    businessValue: "Prevents manual verification errors, saves hours of manual Excel auditing, and guarantees data integrity for business development teams before trade show visits.",
    keyDecisions: [
      "Used `keep_default_na=False` in `pd.read_excel` to maintain explicit empty string checking without NaN edge cases.",
      "Used pandas vectorized series methods instead of `iterrows()` for 50x faster execution.",
      "Used Python set subset operations (`issubset`) for clean O(1) categorical validation."
    ],
    challengesAndSolutions: [
      {
        challenge: "Handling whitespace-only cells (like '   ') that appear non-empty in standard checks.",
        solution: "Applied `.str.strip()` prior to equality testing `.eq('')` to catch hidden spaces."
      }
    ],
    questionsAndAnswers: [
      {
        question: "Why use vectorized operations instead of iterating with `for index, row in df1.iterrows()`?",
        answer: "Vectorized operations run in compiled C underneath pandas, which is significantly faster and more idiomatic for large datasets than row-by-row Python loops."
      },
      {
        question: "How would you handle Excel files with 1,000,000+ rows?",
        answer: "I would load data in chunks using `chunksize`, or read only the necessary columns with `usecols` to optimize memory consumption."
      }
    ],
    skillsDemonstrated: [
      "Pandas Data Wrangling",
      "Data Quality Auditing",
      "Vectorized String Processing",
      "Set Theory Validation",
      "Defensive Programming"
    ]
  }
};
