import type { ValidationStatus } from "@/lib/types";

interface StatusBadgeProps {
  status: ValidationStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  if (status === "OK") {
    return (
      <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800">
        OK
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-800">
      ERROR
    </span>
  );
}
