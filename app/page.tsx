"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Loader2, AlertCircle } from "lucide-react";
import FileDropZone from "@/components/FileDropZone";
import { validateBilling, BillingApiError } from "@/lib/api";

export default function UploadPage() {
  const router = useRouter();

  const [billingFile, setBillingFile] = useState<File | null>(null);
  const [contractsFile, setContractsFile] = useState<File | null>(null);
  const [timesheetFile, setTimesheetFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const allFilesSelected = !!(billingFile && contractsFile && timesheetFile);

  async function handleValidate() {
    if (!billingFile || !contractsFile || !timesheetFile) return;

    setLoading(true);
    setError(null);

    try {
      const response = await validateBilling(
        billingFile,
        contractsFile,
        timesheetFile
      );
      sessionStorage.setItem("billing_results", JSON.stringify(response));
      router.push("/results");
    } catch (err) {
      if (err instanceof BillingApiError) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-6 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none text-slate-900">
              Billing Validator
            </h1>
            <p className="mt-0.5 text-xs text-slate-500">
              AI-powered billing audit
            </p>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex flex-1 items-start justify-center px-4 py-12">
        <div className="w-full max-w-3xl">
          {/* Hero */}
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              Powered by AI
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Validate your billing data
            </h2>
            <p className="mt-3 text-base text-slate-500">
              Upload three CSV files and get an instant AI-powered audit
              detecting rate mismatches, overbilling, and missing records.
            </p>
          </div>

          {/* Upload card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            {/* Error banner */}
            {error && (
              <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
                <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" />
                <div>
                  <p className="text-sm font-medium text-red-800">
                    Validation failed
                  </p>
                  <p className="mt-0.5 text-sm text-red-700">{error}</p>
                </div>
              </div>
            )}

            {/* File upload zones */}
            <div className="grid gap-4 sm:grid-cols-3">
              <FileDropZone
                label="Billing CSV"
                hint="Employee_ID, Project, Hours_Billed, Rate_Charged"
                accentColor="indigo"
                file={billingFile}
                onFileChange={setBillingFile}
                disabled={loading}
              />
              <FileDropZone
                label="Contracts CSV"
                hint="Project, Rate_per_Hour, Max_Hours_Per_Week"
                accentColor="violet"
                file={contractsFile}
                onFileChange={setContractsFile}
                disabled={loading}
              />
              <FileDropZone
                label="Timesheet CSV"
                hint="Employee_ID, Employee_Name, Project, Hours_Worked"
                accentColor="sky"
                file={timesheetFile}
                onFileChange={setTimesheetFile}
                disabled={loading}
              />
            </div>

            {/* Validate button */}
            <div className="mt-6">
              <button
                onClick={handleValidate}
                disabled={!allFilesSelected || loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Validating…
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-4 w-4" />
                    {allFilesSelected
                      ? "Run Validation"
                      : "Select all 3 files to continue"}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Progress hints */}
          <div className="mt-6 flex items-center justify-center gap-6 text-xs text-slate-400">
            <span
              className={`flex items-center gap-1.5 ${billingFile ? "text-green-600" : ""}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${billingFile ? "bg-green-500" : "bg-slate-300"}`}
              />
              Billing
            </span>
            <span
              className={`flex items-center gap-1.5 ${contractsFile ? "text-green-600" : ""}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${contractsFile ? "bg-green-500" : "bg-slate-300"}`}
              />
              Contracts
            </span>
            <span
              className={`flex items-center gap-1.5 ${timesheetFile ? "text-green-600" : ""}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${timesheetFile ? "bg-green-500" : "bg-slate-300"}`}
              />
              Timesheet
            </span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-400">
        Billing Validator cross-checks billed hours and rates against contracts
        and timesheets, flagging discrepancies with AI-generated explanations
        and fix suggestions.
      </footer>
    </div>
  );
}
