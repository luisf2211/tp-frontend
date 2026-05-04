"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  ArrowLeft,
  Download,
  AlertTriangle,
} from "lucide-react";
import type { ValidationResponse, ValidationResult, ValidationStatus } from "@/lib/types";
import SummaryBanner from "@/components/SummaryBanner";
import ResultCard from "@/components/ResultCard";
import FilterBar from "@/components/FilterBar";

export default function ResultsPage() {
  const router = useRouter();
  const [data, setData] = useState<ValidationResponse | null>(null);
  const [filter, setFilter] = useState<"ALL" | ValidationStatus>("ALL");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const stored = sessionStorage.getItem("billing_results");
    if (!stored) {
      router.replace("/");
      return;
    }
    try {
      setData(JSON.parse(stored) as ValidationResponse);
    } catch {
      router.replace("/");
    }
  }, [router]);

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
      </div>
    );
  }

  const filtered = data.results.filter((r: ValidationResult) => {
    const matchesFilter = filter === "ALL" || r.status === filter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      r.employee.toLowerCase().includes(q) ||
      r.project.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  const allOk = data.total_errors === 0;

  function handleDownload() {
    const date = new Date().toISOString().slice(0, 10);
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `billing-report-${date}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-none text-slate-900">
                Billing Validator
              </h1>
              <p className="mt-0.5 text-xs text-slate-500">
                Validation Report
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 hover:shadow"
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Download Report</span>
            </button>
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Validate New Files</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        {/* Summary */}
        <SummaryBanner
          totalRecords={data.total_records}
          totalErrors={data.total_errors}
          errorRate={data.error_rate}
        />

        {/* All OK celebration */}
        {allOk && (
          <div className="mb-8 flex flex-col items-center justify-center rounded-2xl border border-green-200 bg-green-50 px-8 py-10 text-center">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
              <ShieldCheck className="h-7 w-7 text-green-600" />
            </div>
            <p className="text-xl font-bold text-green-800">
              All records passed!
            </p>
            <p className="mt-1 text-sm text-green-700">
              No billing errors were detected across {data.total_records}{" "}
              record{data.total_records !== 1 ? "s" : ""}.
            </p>
          </div>
        )}

        {/* Filters */}
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          search={search}
          onSearchChange={setSearch}
          counts={{
            ALL: data.results.length,
            OK: data.results.filter((r) => r.status === "OK").length,
            ERROR: data.results.filter((r) => r.status === "ERROR").length,
          }}
        />

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white py-16 text-center">
            <AlertTriangle className="mb-3 h-8 w-8 text-slate-300" />
            <p className="font-medium text-slate-500">No results match your filters.</p>
            <button
              onClick={() => { setFilter("ALL"); setSearch(""); }}
              className="mt-3 text-sm text-indigo-600 hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((result, i) => (
              <ResultCard key={`${result.employee}-${result.project}-${i}`} result={result} />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-400">
        Billing Validator · {data.total_records} records validated
      </footer>
    </div>
  );
}
