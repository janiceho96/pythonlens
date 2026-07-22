import { CodeAnalysis } from "../schema/analysis";
import { pandasAuditCode, pandasAuditAnalysis } from "./pandasAudit";
import { basicCode, basicAnalysis } from "./basic";
import { loopsCode, loopsAnalysis } from "./loops";
import { calculatorCode, calculatorAnalysis } from "./calculator";

export interface SampleProgram {
  id: string;
  name: string;
  description: string;
  code: string;
  analysis: CodeAnalysis;
}

export const SAMPLES: SampleProgram[] = [
  {
    id: "pandas-audit",
    name: "Pandas Excel Data Audit",
    description: "Quality verification audit on exhibitor spreadsheet rows (matches code-explanation.md)",
    code: pandasAuditCode,
    analysis: pandasAuditAnalysis,
  },
  {
    id: "basic-conditionals",
    name: "Basic Variables & Conditionals",
    description: "Simple temperature classifier evaluating numerical thresholds",
    code: basicCode,
    analysis: basicAnalysis,
  },
  {
    id: "loops-lists",
    name: "Loop & List Processing",
    description: "Iterates through array, filters values > 20, accumulates sum and average",
    code: loopsCode,
    analysis: loopsAnalysis,
  },
  {
    id: "calculator",
    name: "Function Calculator",
    description: "Modular math calculator with dictionary dispatch and zero-division protection",
    code: calculatorCode,
    analysis: calculatorAnalysis,
  },
];
