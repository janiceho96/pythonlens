export interface ParsedBlock {
  id: string;
  lineStart: number;
  lineEnd: number;
  code: string;
  type: "import" | "assignment" | "condition" | "loop" | "function" | "print" | "statement";
  variablesCreated: string[];
  variablesModified: string[];
}
