import { describe, it, expect, beforeEach } from "vitest";
import { usePythonLensStore } from "@/lib/store/usePythonLensStore";
import { SAMPLES } from "@/lib/samples";

describe("PythonLens Store", () => {
  beforeEach(() => {
    usePythonLensStore.setState({
      code: SAMPLES[0].code,
      mode: "beginner",
      sampleId: SAMPLES[0].id,
      analysis: SAMPLES[0].analysis,
      selectedLine: 1,
      selectedBlockId: SAMPLES[0].analysis.blocks[0].id,
      currentStepIndex: 0,
      isPlaying: false,
    });
  });

  it("loads a sample correctly", () => {
    const store = usePythonLensStore.getState();
    store.loadSample("basic-conditionals");

    const updated = usePythonLensStore.getState();
    expect(updated.sampleId).toBe("basic-conditionals");
    expect(updated.code).toContain("temp_celsius");
    expect(updated.currentStepIndex).toBe(0);
  });

  it("advances execution step with nextStep", () => {
    const store = usePythonLensStore.getState();
    expect(store.currentStepIndex).toBe(0);

    store.nextStep();
    const updated = usePythonLensStore.getState();
    expect(updated.currentStepIndex).toBe(1);
  });

  it("switches explanation mode", () => {
    const store = usePythonLensStore.getState();
    store.setMode("technical");

    const updated = usePythonLensStore.getState();
    expect(updated.mode).toBe("technical");
  });
});
