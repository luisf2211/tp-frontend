export type ValidationStatus = "OK" | "ERROR";

export type IssueType =
  | "VALID"
  | "OVERBILLING"
  | "RATE_MISMATCH"
  | "HOURS_MISMATCH"
  | "MISSING_CONTRACT"
  | "MISSING_TIMESHEET";

export interface ValidationResult {
  employee: string;
  project: string;
  issue: IssueType;
  status: ValidationStatus;
  details: string;
  ai_explanation: string | null;
  ai_suggestion: string | null;
}

export interface ValidationResponse {
  total_records: number;
  total_errors: number;
  error_rate: number;
  results: ValidationResult[];
}

export interface ApiError {
  message: string;
  status: number;
}
