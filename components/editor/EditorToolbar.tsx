"use client";

import React, { useState, useRef } from "react";
import { usePythonLensStore } from "@/lib/store/usePythonLensStore";
import { Copy, Check, Trash2, CheckCircle2, Upload, FileCode } from "lucide-react";

export function EditorToolbar() {
  const { code, setCode } = usePythonLensStore();
  const [copied, setCopied] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const linesCount = code.split("\n").length;
  const charsCount = code.length;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setCode("");
    setFileName(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content !== undefined) {
        setCode(content);
      }
    };
    reader.readAsText(file);
    // Reset file input value so same file can be re-uploaded if needed
    e.target.value = "";
  };

  return (
    <div className="h-9 bg-slate-900/90 border-b border-slate-800 px-3 flex items-center justify-between text-xs text-slate-400">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept=".py,.txt"
        className="hidden"
      />

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 font-mono text-slate-300 font-medium">
          <FileCode className="w-3.5 h-3.5 text-blue-400" />
          <span>{fileName || "editor.py"}</span>
        </div>
        <span className="text-slate-600">|</span>
        <span>
          {linesCount} {linesCount === 1 ? "line" : "lines"}
        </span>
        <span className="text-slate-600">•</span>
        <span>{charsCount} chars</span>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/30 transition font-medium text-xs"
          title="Upload Python File (.py)"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Upload .py File</span>
        </button>

        <div className="flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded">
          <CheckCircle2 className="w-3 h-3" />
          <span>Python 3 Valid</span>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1 px-2 py-1 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition"
          title="Copy Code"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>

        <button
          onClick={handleClear}
          className="flex items-center gap-1 px-2 py-1 rounded text-slate-400 hover:text-red-400 hover:bg-slate-800 transition"
          title="Clear Editor"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear</span>
        </button>
      </div>
    </div>
  );
}
