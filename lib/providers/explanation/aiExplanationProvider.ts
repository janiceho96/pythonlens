import { CodeAnalysis, CodeAnalysisSchema, ExplanationMode } from "../../schema/analysis";
import { buildFallbackAnalysis } from "../../analysis/buildFallbackAnalysis";
import fs from "fs";
import path from "path";

function getApiKey(): string | undefined {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  if (process.env.NEXT_PUBLIC_GEMINI_API_KEY) return process.env.NEXT_PUBLIC_GEMINI_API_KEY;

  // Fallback: Check if key was pasted in .env.example or .env or .env.local
  try {
    const envFiles = [".env.example", ".env", ".env.local"];
    for (const file of envFiles) {
      const filePath = path.resolve(process.cwd(), file);
      if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, "utf-8");
        const match = content.match(/GEMINI_API_KEY=(.+)/);
        if (match && match[1] && match[1].trim() && !match[1].includes("your_gemini_api_key")) {
          return match[1].trim();
        }
      }
    }
  } catch (e) {
    // Ignore file reading errors
  }

  return undefined;
}

const CANDIDATE_MODELS = [
  "gemini-1.5-flash",
  "gemini-1.5-flash-latest",
  "gemini-1.5-pro",
  "gemini-1.5-pro-latest",
  "gemini-2.0-flash-exp",
];

export async function generateAIExplanation(
  code: string,
  mode: ExplanationMode
): Promise<CodeAnalysis | null> {
  const apiKey = getApiKey();
  if (!apiKey) {
    console.log("[PythonLens AI] No GEMINI_API_KEY found, using fallback parser.");
    return null;
  }

  const prompt = `You are PythonLens, an expert Python educator. Analyze the following Python code and produce a complete JSON response matching the required schema.

Your analysis MUST include:
1. High-level summary (purpose, inputs, processingStages, outputs, libraries, assumptions, difficulty).
2. Code block explanations for lines (lineStart, lineEnd, code, title, plainMeaning for all 6 modes: beginner, practical, technical, business, debug, interview; whyItExists, syntaxParts, concepts, analogy, commonMistake, possibleErrors, simplerEquivalent).
3. Control flow graph nodes and edges.
4. Execution trace steps with simulated variable changes.
5. Concept cards with definition, mentalModel, syntaxPattern, whereInCode, example, misconception.
6. Possible errors with line, whyItHappens, exampleMessage, howToInspect, possibleFix, prevention.
7. Improvement suggestions categorized into correctness, readability, performance, maintainability, robustness, or security.
8. Interview explanations (thirtySecondPitch, ninetySecondPitch, businessValue, keyDecisions, challengesAndSolutions, questionsAndAnswers, skillsDemonstrated).

Python Code to Analyze:
\`\`\`python
${code}
\`\`\`

IMPORTANT: Return valid JSON ONLY. Do not output markdown explanation text before or after the JSON.`;

  for (const modelName of CANDIDATE_MODELS) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: "application/json",
            },
          }),
        }
      );

      if (!res.ok) {
        console.warn(`[PythonLens AI] Model ${modelName} returned status ${res.status}`);
        continue;
      }

      const data = await res.json();
      let rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) continue;

      // Clean markdown code fencing if present
      rawText = rawText.trim();
      if (rawText.startsWith("```")) {
        rawText = rawText.replace(/^```(json)?\s*/i, "").replace(/\s*```$/i, "").trim();
      }

      const parsedJson = JSON.parse(rawText);
      const validated = CodeAnalysisSchema.safeParse(parsedJson);
      if (validated.success) {
        console.log(`[PythonLens AI] Successfully generated AI explanation using ${modelName}!`);
        return validated.data;
      } else {
        console.warn("[PythonLens AI] JSON output validation warning:", validated.error.format());
        // If it's valid JSON but minor missing fields, fix up language
        if (typeof parsedJson === "object" && parsedJson !== null) {
          parsedJson.language = "python";
          const retryVal = CodeAnalysisSchema.safeParse(parsedJson);
          if (retryVal.success) return retryVal.data;
        }
      }
    } catch (error) {
      console.error(`[PythonLens AI] Error calling model ${modelName}:`, error);
    }
  }

  console.warn("[PythonLens AI] All Gemini candidate models failed or returned unparseable output. Using fallback.");
  return null;
}
