"use client";

import { useState } from "react";
import { ChevronDown, Lightbulb, BrainCircuit } from "lucide-react";

interface AISectionProps {
  explanation: string;
  suggestion: string;
}

export default function AISection({ explanation, suggestion }: AISectionProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-indigo-200 bg-indigo-50">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors duration-150 hover:bg-indigo-100"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2 text-sm font-medium text-indigo-700">
          <BrainCircuit className="h-4 w-4 flex-shrink-0" />
          AI Analysis
        </span>
        <ChevronDown
          className={`h-4 w-4 flex-shrink-0 text-indigo-500 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <div className="space-y-3 px-4 pb-4 pt-1">
            {/* Explanation */}
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-indigo-600">
                <BrainCircuit className="h-3.5 w-3.5" />
                Explanation
              </p>
              <p className="mt-1 text-sm text-indigo-900">{explanation}</p>
            </div>

            {/* Suggestion */}
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-indigo-600">
                <Lightbulb className="h-3.5 w-3.5" />
                Suggestion
              </p>
              <p className="mt-1 text-sm text-indigo-900">{suggestion}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
