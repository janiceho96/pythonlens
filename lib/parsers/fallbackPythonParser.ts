import { ParsedBlock } from "./types";

export function parsePythonBlocks(code: string): ParsedBlock[] {
  const lines = code.split("\n");
  const blocks: ParsedBlock[] = [];
  let currentBlockLines: { lineNum: number; text: string }[] = [];
  let blockType: ParsedBlock["type"] = "statement";

  function finalizeBlock() {
    if (currentBlockLines.length === 0) return;
    const start = currentBlockLines[0].lineNum;
    const end = currentBlockLines[currentBlockLines.length - 1].lineNum;
    const blockCode = currentBlockLines.map((l) => l.text).join("\n");

    const varsCreated: string[] = [];
    const varsModified: string[] = [];

    // Extract basic assignments x = ...
    const assignMatch = blockCode.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=/m);
    if (assignMatch) {
      varsCreated.push(assignMatch[1]);
    }

    blocks.push({
      id: `block-${blocks.length + 1}`,
      lineStart: start,
      lineEnd: end,
      code: blockCode,
      type: blockType,
      variablesCreated: varsCreated,
      variablesModified: varsModified,
    });
    currentBlockLines = [];
  }

  for (let i = 0; i < lines.length; i++) {
    const lineNum = i + 1;
    const text = lines[i];
    const trimmed = text.trim();

    if (!trimmed || trimmed.startsWith("#")) {
      finalizeBlock();
      continue;
    }

    const isIndent = text.startsWith("    ") || text.startsWith("\t");

    if (!isIndent && currentBlockLines.length > 0) {
      const firstText = currentBlockLines[0].text.trim();
      const isBlockHeader =
        firstText.startsWith("if ") ||
        firstText.startsWith("for ") ||
        firstText.startsWith("while ") ||
        firstText.startsWith("def ");

      if (!isBlockHeader) {
        finalizeBlock();
      }
    }

    if (currentBlockLines.length === 0) {
      if (trimmed.startsWith("import ") || trimmed.startsWith("from ")) blockType = "import";
      else if (trimmed.startsWith("if ") || trimmed.startsWith("elif ") || trimmed.startsWith("else:")) blockType = "condition";
      else if (trimmed.startsWith("for ") || trimmed.startsWith("while ")) blockType = "loop";
      else if (trimmed.startsWith("def ")) blockType = "function";
      else if (trimmed.startsWith("print(")) blockType = "print";
      else if (trimmed.includes("=")) blockType = "assignment";
      else blockType = "statement";
    }

    currentBlockLines.push({ lineNum, text });
  }

  finalizeBlock();
  return blocks;
}
