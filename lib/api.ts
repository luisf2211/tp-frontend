import type { ValidationResponse } from "./types";

export class BillingApiError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
    this.name = "BillingApiError";
  }
}

export async function validateBilling(
  billing: File,
  contracts: File,
  timesheet: File
): Promise<ValidationResponse> {
  const form = new FormData();
  form.append("billing", billing);
  form.append("contracts", contracts);
  form.append("timesheet", timesheet);

  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";
  const url = `${baseUrl}/billing/validate`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      body: form,
    });
  } catch {
    throw new BillingApiError(
      "Unable to reach the validation server. Please check your connection and try again.",
      0
    );
  }

  if (!response.ok) {
    let message = `Request failed with status ${response.status}.`;
    try {
      const body = await response.json();
      if (body?.detail) {
        message =
          typeof body.detail === "string"
            ? body.detail
            : JSON.stringify(body.detail);
      } else if (body?.message) {
        message = body.message;
      }
    } catch {
      // ignore JSON parse errors; use default message
    }

    if (response.status === 400) {
      throw new BillingApiError(`Missing required file: ${message}`, 400);
    }
    if (response.status === 422) {
      throw new BillingApiError(
        `Invalid CSV format: ${message}`,
        422
      );
    }
    throw new BillingApiError(message, response.status);
  }

  return response.json() as Promise<ValidationResponse>;
}
