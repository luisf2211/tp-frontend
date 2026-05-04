"use client";

import { useRef, useState, useCallback } from "react";
import { FileText, CheckCircle2, Upload } from "lucide-react";

type AccentColor = "indigo" | "violet" | "sky";

interface FileDropZoneProps {
  label: string;
  hint: string;
  accentColor: AccentColor;
  file: File | null;
  onFileChange: (file: File | null) => void;
  disabled?: boolean;
}

const colorMap: Record<
  AccentColor,
  { border: string; bg: string; icon: string; text: string; ring: string }
> = {
  indigo: {
    border: "border-indigo-300",
    bg: "bg-indigo-50",
    icon: "text-indigo-500",
    text: "text-indigo-700",
    ring: "ring-indigo-200",
  },
  violet: {
    border: "border-violet-300",
    bg: "bg-violet-50",
    icon: "text-violet-500",
    text: "text-violet-700",
    ring: "ring-violet-200",
  },
  sky: {
    border: "border-sky-300",
    bg: "bg-sky-50",
    icon: "text-sky-500",
    text: "text-sky-700",
    ring: "ring-sky-200",
  },
};

export default function FileDropZone({
  label,
  hint,
  accentColor,
  file,
  onFileChange,
  disabled = false,
}: FileDropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const colors = colorMap[accentColor];

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      if (disabled) return;
      const dropped = e.dataTransfer.files[0];
      if (dropped) onFileChange(dropped);
    },
    [disabled, onFileChange]
  );

  const handleDragOver = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      if (!disabled) setIsDragging(true);
    },
    [disabled]
  );

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleClick = () => {
    if (!disabled) inputRef.current?.click();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) onFileChange(selected);
    e.target.value = "";
  };

  const hasFile = !!file;

  return (
    <div
      onClick={handleClick}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={[
        "relative flex cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed p-5 text-center transition-all duration-200",
        hasFile
          ? `${colors.border} ${colors.bg}`
          : isDragging
            ? `${colors.border} ${colors.bg} ring-4 ${colors.ring}`
            : "border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-white",
        disabled ? "pointer-events-none opacity-60" : "",
      ].join(" ")}
      role="button"
      tabIndex={0}
      aria-label={`Upload ${label}`}
      onKeyDown={(e) => e.key === "Enter" && handleClick()}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".csv,text/csv"
        className="hidden"
        onChange={handleChange}
        disabled={disabled}
      />

      {/* Icon */}
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 ${hasFile ? colors.bg : "bg-slate-100"}`}
      >
        {hasFile ? (
          <CheckCircle2 className={`h-5 w-5 ${colors.icon}`} />
        ) : isDragging ? (
          <Upload className={`h-5 w-5 ${colors.icon}`} />
        ) : (
          <FileText className="h-5 w-5 text-slate-400" />
        )}
      </div>

      {/* Label */}
      <div>
        <p
          className={`text-sm font-semibold ${hasFile ? colors.text : "text-slate-700"}`}
        >
          {label}
        </p>
        {hasFile ? (
          <p className="mt-0.5 max-w-[160px] truncate text-xs text-slate-500">
            {file.name}
          </p>
        ) : (
          <p className="mt-0.5 text-xs text-slate-400">
            {isDragging ? "Drop it here" : "Drop or click to browse"}
          </p>
        )}
      </div>

      {/* Column hint */}
      <p className="text-[10px] leading-relaxed text-slate-400">{hint}</p>
    </div>
  );
}
