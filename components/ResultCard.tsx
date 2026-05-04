import type { ValidationResult } from "@/lib/types";
import StatusBadge from "./StatusBadge";
import IssueBadge from "./IssueBadge";
import AISection from "./AISection";
import { User, FolderKanban } from "lucide-react";

interface ResultCardProps {
  result: ValidationResult;
}

export default function ResultCard({ result }: ResultCardProps) {
  const hasAI = result.status === "ERROR" && (result.ai_explanation || result.ai_suggestion);

  return (
    <div
      className={`rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 ${
        result.status === "ERROR"
          ? "border-red-100 hover:border-red-200"
          : "border-slate-200 hover:border-slate-300"
      }`}
    >
      {/* Top row */}
      <div className="flex flex-wrap items-start gap-3">
        {/* Employee & project */}
        <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
            <User className="h-3.5 w-3.5 flex-shrink-0 text-slate-400" />
            {result.employee}
          </span>
          <span className="flex items-center gap-1.5 text-sm text-slate-500">
            <FolderKanban className="h-3.5 w-3.5 flex-shrink-0 text-slate-400" />
            {result.project}
          </span>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={result.status} />
          <IssueBadge issue={result.issue} />
        </div>
      </div>

      {/* Details */}
      <p className="mt-3 text-sm text-slate-600">{result.details}</p>

      {/* AI section */}
      {hasAI && (
        <AISection
          explanation={result.ai_explanation ?? ""}
          suggestion={result.ai_suggestion ?? ""}
        />
      )}
    </div>
  );
}
