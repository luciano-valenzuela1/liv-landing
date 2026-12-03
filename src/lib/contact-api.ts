/**
 * Browser-side client for POST /contact.
 *
 * Called from the browser (not a server action) on purpose: the backend rate-limits
 * per IP, so requests must carry each visitor's IP instead of the landing server's.
 * NEXT_PUBLIC_* vars are inlined at build time.
 */
import {
  toContactRequest,
  type ContactErrors,
  type ContactField,
  type ContactPayload,
} from "@/lib/contact";

const CONTACT_TIMEOUT_MS = 15_000;
const DEFAULT_API_VERSION = "api/v1";
const FIELDS: readonly ContactField[] = ["name", "company", "email", "phone", "message"];

export type ContactSubmitResult =
  | { ok: true }
  | { ok: false; kind: "validation"; errors: ContactErrors }
  | { ok: false; kind: "rate_limited"; retryAfterSeconds: number | null }
  | { ok: false; kind: "failed" };

function getPublicApiBaseUrl(): string | undefined {
  const origin = process.env.NEXT_PUBLIC_API_LANDING?.trim().replace(/\/+$/, "");
  if (!origin) return undefined;
  const version = (
    process.env.NEXT_PUBLIC_API_LANDING_V?.trim() || DEFAULT_API_VERSION
  ).replace(/^\/+|\/+$/g, "");
  return `${origin}/${version}`;
}

const isField = (value: unknown): value is ContactField =>
  typeof value === "string" && (FIELDS as readonly string[]).includes(value);

/** Maps `details[]` of a 400 VALIDATION_ERROR to per-field messages. */
function readValidationErrors(raw: unknown): ContactErrors {
  const errors: ContactErrors = {};
  if (!raw || typeof raw !== "object") return errors;
  const details = (raw as { details?: unknown }).details;
  if (!Array.isArray(details)) return errors;
  for (const item of details) {
    if (!item || typeof item !== "object") continue;
    const { field, errors: messages } = item as { field?: unknown; errors?: unknown };
    if (!isField(field)) continue;
    const first = Array.isArray(messages)
      ? messages.find((m): m is string => typeof m === "string")
      : undefined;
    errors[field] = first ?? "Revisá este dato.";
  }
  return errors;
}

const readCode = (raw: unknown): string | undefined =>
  raw && typeof raw === "object" && typeof (raw as { code?: unknown }).code === "string"
    ? (raw as { code: string }).code
    : undefined;

function readRetryAfter(response: Response): number | null {
  const seconds = Number(response.headers.get("Retry-After"));
  return Number.isFinite(seconds) && seconds > 0 ? Math.ceil(seconds) : null;
}

export async function submitContact(data: ContactPayload): Promise<ContactSubmitResult> {
  const baseUrl = getPublicApiBaseUrl();
  if (!baseUrl) {
    console.error("[contact] NEXT_PUBLIC_API_LANDING is not configured");
    return { ok: false, kind: "failed" };
  }

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(toContactRequest(data)),
      signal: AbortSignal.timeout(CONTACT_TIMEOUT_MS),
    });
  } catch {
    // Network, CORS or timeout: nothing reached the team.
    return { ok: false, kind: "failed" };
  }

  if (response.ok) return { ok: true };

  const raw: unknown = await response.json().catch(() => null);
  const code = readCode(raw);

  if (response.status === 429 || code === "CONTACT_TOO_MANY_REQUESTS") {
    return { ok: false, kind: "rate_limited", retryAfterSeconds: readRetryAfter(response) };
  }
  if (response.status === 400 && code === "VALIDATION_ERROR") {
    const errors = readValidationErrors(raw);
    if (Object.keys(errors).length) return { ok: false, kind: "validation", errors };
  }
  return { ok: false, kind: "failed" };
}
