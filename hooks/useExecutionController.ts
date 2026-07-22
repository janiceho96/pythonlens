import { useEffect } from "react";
import { usePythonLensStore } from "@/lib/store/usePythonLensStore";

export function useExecutionController() {
  const { isPlaying, playbackSpeed, nextStep } = usePythonLensStore();

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      nextStep();
    }, playbackSpeed);
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed, nextStep]);
}
