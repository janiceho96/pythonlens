"use client";

import React, { useRef, useEffect } from "react";
import Editor, { OnMount } from "@monaco-editor/react";
import { usePythonLensStore } from "@/lib/store/usePythonLensStore";
import { EditorToolbar } from "./EditorToolbar";

export function CodeEditor() {
  const { code, setCode, selectedLine, setSelectedLine, analysis, currentStepIndex } =
    usePythonLensStore();
  const editorRef = useRef<any>(null);
  const monacoRef = useRef<any>(null);
  const decorationsRef = useRef<string[]>([]);

  // Get currently executing line from active step
  const activeStep = analysis?.executionTrace[currentStepIndex];
  const executingLine = activeStep ? activeStep.lineStart : null;

  const handleEditorMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;

    // Line selection on click
    editor.onMouseDown((e) => {
      if (e.target.position) {
        const line = e.target.position.lineNumber;
        setSelectedLine(line);
      }
    });
  };

  // Update line decorations (Highlighting selected line & executing line)
  useEffect(() => {
    const editor = editorRef.current;
    const monaco = monacoRef.current;
    if (!editor || !monaco) return;

    const newDecorations = [];

    // Selected line decoration (Blue tint)
    if (selectedLine !== null) {
      newDecorations.push({
        range: new monaco.Range(selectedLine, 1, selectedLine, 1),
        options: {
          isWholeLine: true,
          className: "bg-blue-900/30 border-l-2 border-blue-500",
        },
      });
    }

    // Executing line decoration (Green tint)
    if (executingLine !== null && executingLine !== undefined) {
      newDecorations.push({
        range: new monaco.Range(executingLine, 1, executingLine, 1),
        options: {
          isWholeLine: true,
          className: "bg-emerald-900/40 border-l-2 border-emerald-400 font-semibold",
          glyphMarginClassName: "my-executing-glyph",
        },
      });
    }

    decorationsRef.current = editor.deltaDecorations(decorationsRef.current, newDecorations);
  }, [selectedLine, executingLine]);

  return (
    <div className="flex flex-col h-full bg-slate-950 border-r border-slate-800">
      <EditorToolbar />
      <div className="flex-1 w-full min-h-0">
        <Editor
          height="100%"
          language="python"
          theme="vs-dark"
          value={code}
          onChange={(val) => setCode(val || "")}
          onMount={handleEditorMount}
          options={{
            fontSize: 13,
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            lineNumbers: "on",
            renderLineHighlight: "all",
            padding: { top: 12, bottom: 12 },
            tabSize: 4,
          }}
        />
      </div>
    </div>
  );
}
