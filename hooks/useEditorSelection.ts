import { usePythonLensStore } from "@/lib/store/usePythonLensStore";

export function useEditorSelection() {
  const { selectedLine, selectedBlockId, setSelectedLine, setSelectedBlockId } = usePythonLensStore();

  const handleLineClick = (line: number) => {
    setSelectedLine(line);
  };

  const handleBlockSelect = (blockId: string) => {
    setSelectedBlockId(blockId);
  };

  return {
    selectedLine,
    selectedBlockId,
    handleLineClick,
    handleBlockSelect,
  };
}
