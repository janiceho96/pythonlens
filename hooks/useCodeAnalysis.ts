import { usePythonLensStore } from "@/lib/store/usePythonLensStore";

export function useCodeAnalysis() {
  const { code, mode, setIsLoading, setError, setAnalysis } = usePythonLensStore();

  const handleAnalyze = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language: "python", code, mode }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Analysis failed");
      }
      setAnalysis(data.analysis);
    } catch (err: any) {
      setError(err.message || "Failed to analyze code");
    } finally {
      setIsLoading(false);
    }
  };

  return { handleAnalyze };
}
