import { create } from "zustand";
import { CodeAnalysis, ExplanationMode } from "../schema/analysis";
import { SAMPLES } from "../samples";

export type AnalysisTab = "overview" | "lines" | "workflow" | "runtime" | "concepts" | "errors" | "improvements" | "interview";

interface PythonLensState {
  code: string;
  mode: ExplanationMode;
  sampleId: string;
  analysis: CodeAnalysis | null;
  selectedLine: number | null;
  selectedBlockId: string | null;
  currentStepIndex: number;
  isPlaying: boolean;
  playbackSpeed: number; // ms interval
  activeTab: AnalysisTab;
  diagramView: "control" | "data";
  isLoading: boolean;
  error: string | null;

  // Actions
  setCode: (code: string) => void;
  setMode: (mode: ExplanationMode) => void;
  loadSample: (sampleId: string) => void;
  setSelectedLine: (line: number | null) => void;
  setSelectedBlockId: (id: string | null) => void;
  setAnalysis: (analysis: CodeAnalysis | null) => void;
  setActiveTab: (tab: AnalysisTab) => void;
  setDiagramView: (view: "control" | "data") => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  // Execution controls
  nextStep: () => void;
  prevStep: () => void;
  jumpToStep: (index: number) => void;
  setIsPlaying: (playing: boolean) => void;
  setPlaybackSpeed: (speed: number) => void;
  resetExecution: () => void;
}

const defaultSample = SAMPLES[0]; // Pandas audit default

export const usePythonLensStore = create<PythonLensState>((set, get) => ({
  code: defaultSample.code,
  mode: "beginner",
  sampleId: defaultSample.id,
  analysis: defaultSample.analysis,
  selectedLine: 1,
  selectedBlockId: defaultSample.analysis.blocks[0]?.id || null,
  currentStepIndex: 0,
  isPlaying: false,
  playbackSpeed: 1000,
  activeTab: "overview",
  diagramView: "control",
  isLoading: false,
  error: null,

  setCode: (code) => set({ code, sampleId: "" }),
  setMode: (mode) => set({ mode }),
  loadSample: (sampleId) => {
    const found = SAMPLES.find((s) => s.id === sampleId);
    if (found) {
      set({
        sampleId,
        code: found.code,
        analysis: found.analysis,
        selectedLine: 1,
        selectedBlockId: found.analysis.blocks[0]?.id || null,
        currentStepIndex: 0,
        isPlaying: false,
        error: null,
      });
    }
  },
  setSelectedLine: (line) => {
    const analysis = get().analysis;
    let blockId = null;
    if (analysis && line !== null) {
      const block = analysis.blocks.find((b) => line >= b.lineStart && line <= b.lineEnd);
      if (block) blockId = block.id;
    }
    set({ selectedLine: line, selectedBlockId: blockId });
  },
  setSelectedBlockId: (id) => {
    const analysis = get().analysis;
    if (analysis && id) {
      const block = analysis.blocks.find((b) => b.id === id);
      if (block) {
        set({ selectedBlockId: id, selectedLine: block.lineStart });
        return;
      }
    }
    set({ selectedBlockId: id });
  },
  setAnalysis: (analysis) =>
    set({
      analysis,
      currentStepIndex: 0,
      selectedLine: analysis?.blocks[0]?.lineStart || 1,
      selectedBlockId: analysis?.blocks[0]?.id || null,
    }),
  setActiveTab: (activeTab) => set({ activeTab }),
  setDiagramView: (diagramView) => set({ diagramView }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),

  nextStep: () => {
    const { currentStepIndex, analysis } = get();
    if (!analysis) return;
    const maxSteps = analysis.executionTrace.length - 1;
    if (currentStepIndex < maxSteps) {
      const nextIndex = currentStepIndex + 1;
      const step = analysis.executionTrace[nextIndex];
      set({ currentStepIndex: nextIndex, selectedLine: step.lineStart });
    } else {
      set({ isPlaying: false });
    }
  },
  prevStep: () => {
    const { currentStepIndex, analysis } = get();
    if (!analysis) return;
    if (currentStepIndex > 0) {
      const prevIndex = currentStepIndex - 1;
      const step = analysis.executionTrace[prevIndex];
      set({ currentStepIndex: prevIndex, selectedLine: step.lineStart });
    }
  },
  jumpToStep: (index) => {
    const { analysis } = get();
    if (!analysis) return;
    if (index >= 0 && index < analysis.executionTrace.length) {
      const step = analysis.executionTrace[index];
      set({ currentStepIndex: index, selectedLine: step.lineStart });
    }
  },
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setPlaybackSpeed: (playbackSpeed) => set({ playbackSpeed }),
  resetExecution: () => {
    const { analysis } = get();
    set({
      currentStepIndex: 0,
      isPlaying: false,
      selectedLine: analysis?.blocks[0]?.lineStart || 1,
    });
  },
}));
