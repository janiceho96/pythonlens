import { SAMPLES, SampleProgram } from "../samples";

function normalizeCode(c: string): string {
  return c.replace(/\s+/g, " ").trim();
}

export function matchSample(code: string): SampleProgram | null {
  const norm = normalizeCode(code);
  for (const sample of SAMPLES) {
    if (normalizeCode(sample.code) === norm) {
      return sample;
    }
  }
  return null;
}
