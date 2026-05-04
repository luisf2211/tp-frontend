import type { IssueType } from "@/lib/types";

interface IssueBadgeProps {
  issue: IssueType;
}

const config: Record<IssueType, { label: string; className: string }> = {
  VALID: {
    label: "Valid",
    className: "bg-green-100 text-green-800",
  },
  OVERBILLING: {
    label: "Overbilling",
    className: "bg-red-100 text-red-800",
  },
  RATE_MISMATCH: {
    label: "Rate Mismatch",
    className: "bg-orange-100 text-orange-800",
  },
  HOURS_MISMATCH: {
    label: "Hours Mismatch",
    className: "bg-yellow-100 text-yellow-800",
  },
  MISSING_CONTRACT: {
    label: "Missing Contract",
    className: "bg-purple-100 text-purple-800",
  },
  MISSING_TIMESHEET: {
    label: "Missing Timesheet",
    className: "bg-purple-100 text-purple-800",
  },
};

export default function IssueBadge({ issue }: IssueBadgeProps) {
  const { label, className } = config[issue] ?? {
    label: issue,
    className: "bg-slate-100 text-slate-700",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${className}`}
    >
      {label}
    </span>
  );
}
