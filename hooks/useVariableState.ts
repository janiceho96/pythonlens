import { usePythonLensStore } from "@/lib/store/usePythonLensStore";
import { VariableChange } from "@/lib/schema/execution";

export interface ActiveVariableState {
  name: string;
  currentValue: unknown;
  previousValue: unknown;
  valueType: string;
  hasChangedInStep: boolean;
  lastModifiedStep: number;
}

export function useVariableState() {
  const { analysis, currentStepIndex } = usePythonLensStore();

  if (!analysis || !analysis.executionTrace.length) {
    return { currentVariables: [], activeStep: null };
  }

  const activeStep = analysis.executionTrace[currentStepIndex] || null;

  // Aggregate variable state up to currentStepIndex
  const varMap = new Map<string, ActiveVariableState>();

  for (let i = 0; i <= currentStepIndex; i++) {
    const step = analysis.executionTrace[i];
    if (!step) continue;

    for (const vc of step.variableChanges) {
      const existing = varMap.get(vc.name);
      const isCurrentStep = i === currentStepIndex;

      varMap.set(vc.name, {
        name: vc.name,
        currentValue: vc.currentValue,
        previousValue: isCurrentStep ? vc.previousValue : existing?.currentValue ?? vc.previousValue,
        valueType: vc.valueType,
        hasChangedInStep: isCurrentStep,
        lastModifiedStep: step.stepNumber,
      });
    }
  }

  const currentVariables = Array.from(varMap.values());

  return {
    currentVariables,
    activeStep,
    totalSteps: analysis.executionTrace.length,
  };
}
