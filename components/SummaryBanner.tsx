import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";

interface SummaryBannerProps {
  totalRecords: number;
  totalErrors: number;
  errorRate: number;
}

export default function SummaryBanner({
  totalRecords,
  totalErrors,
  errorRate,
}: SummaryBannerProps) {
  const pct = Math.round(errorRate * 100);
  const isClean = pct === 0;
  const isWarning = pct > 0 && pct < 50;
  const isDanger = pct >= 50;

  const barColor = isClean
    ? "bg-green-500"
    : isWarning
      ? "bg-amber-500"
      : "bg-red-500";

  const bannerBg = isClean
    ? "bg-green-50 border-green-200"
    : isWarning
      ? "bg-amber-50 border-amber-200"
      : "bg-red-50 border-red-200";

  const Icon = isClean ? CheckCircle2 : isWarning ? AlertTriangle : XCircle;
  const iconColor = isClean
    ? "text-green-600"
    : isWarning
      ? "text-amber-600"
      : "text-red-600";

  const labelColor = isClean
    ? "text-green-900"
    : isWarning
      ? "text-amber-900"
      : "text-red-900";

  const mutedColor = isClean
    ? "text-green-700"
    : isWarning
      ? "text-amber-700"
      : "text-red-700";

  return (
    <div
      className={`mb-6 rounded-2xl border p-6 ${bannerBg}`}
    >
      <div className="flex flex-wrap items-center gap-6">
        {/* Icon + summary text */}
        <div className="flex items-center gap-3">
          <Icon className={`h-8 w-8 flex-shrink-0 ${iconColor}`} />
          <div>
            <p className={`text-lg font-bold ${labelColor}`}>
              {isClean
                ? "No errors found"
                : `${totalErrors} error${totalErrors !== 1 ? "s" : ""} detected`}
            </p>
            <p className={`text-sm ${mutedColor}`}>
              {totalRecords} record{totalRecords !== 1 ? "s" : ""} validated
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-4 text-center">
          <div className={`rounded-xl border bg-white/60 px-4 py-2 ${isClean ? "border-green-200" : isWarning ? "border-amber-200" : "border-red-200"}`}>
            <p className={`text-2xl font-bold ${labelColor}`}>{totalRecords}</p>
            <p className={`text-xs ${mutedColor}`}>Total Records</p>
          </div>
          <div className={`rounded-xl border bg-white/60 px-4 py-2 ${isClean ? "border-green-200" : isWarning ? "border-amber-200" : "border-red-200"}`}>
            <p className={`text-2xl font-bold ${labelColor}`}>{totalErrors}</p>
            <p className={`text-xs ${mutedColor}`}>Errors</p>
          </div>
          <div className={`rounded-xl border bg-white/60 px-4 py-2 ${isClean ? "border-green-200" : isWarning ? "border-amber-200" : "border-red-200"}`}>
            <p className={`text-2xl font-bold ${labelColor}`}>{pct}%</p>
            <p className={`text-xs ${mutedColor}`}>Error Rate</p>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-5">
        <div className="mb-1.5 flex justify-between text-xs">
          <span className={mutedColor}>Error rate</span>
          <span className={`font-semibold ${labelColor}`}>{pct}%</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/60">
          <div
            className={`h-full rounded-full transition-all duration-700 ${barColor}`}
            style={{ width: `${Math.min(pct, 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
