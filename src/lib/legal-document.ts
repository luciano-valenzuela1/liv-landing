import { cacheLife } from "next/cache";
import { z } from "zod";
import {
  LEGAL_DOCUMENT_GENERIC_TITLE,
  LEGAL_DOCUMENT_TITLES,
} from "@/content/legal";
import { apiGet, type ApiResult } from "@/lib/api";

export const LegalDocumentSchema = z.object({
  id: z.string(),
  type: z.string(),
  version: z.union([z.string(), z.number()]).transform(String),
  content: z.string(),
  effectiveFrom: z.string(),
  // Optional download of the rendered document. Missing, non-https or malformed
  // values degrade to null so they never invalidate the document itself.
  pdfUrl: z.url({ protocol: /^https$/ }).nullable().catch(null),
});

export type LegalDocument = z.infer<typeof LegalDocumentSchema>;

const LegalDocumentListSchema = z.array(z.object({ type: z.unknown() }).loose());

export type LegalDocumentState =
  | { status: "found"; document: LegalDocument }
  | { status: "not_found" }
  | { status: "error" };

type CacheableLegalDocumentState = Exclude<LegalDocumentState, { status: "error" }>;

const LegalDocumentIdSchema = z.guid();

const NOT_FOUND_STATUS_CODES: ReadonlySet<number> = new Set([400, 404]);

export function parseLegalDocumentId(
  value: string | string[] | undefined,
): string | undefined {
  const candidate = Array.isArray(value) ? value[0] : value;
  const parsed = LegalDocumentIdSchema.safeParse(candidate?.trim());
  return parsed.success ? parsed.data : undefined;
}

export function toLegalDocumentState(
  result: ApiResult<LegalDocument>,
): LegalDocumentState {
  if (result.success) return { status: "found", document: result.data };
  if (NOT_FOUND_STATUS_CODES.has(result.error.statusCode)) {
    return { status: "not_found" };
  }
  return { status: "error" };
}

export function getLegalDocumentTitle(type: string): string {
  return Object.hasOwn(LEGAL_DOCUMENT_TITLES, type)
    ? LEGAL_DOCUMENT_TITLES[type]
    : LEGAL_DOCUMENT_GENERIC_TITLE;
}

export function formatLegalDocumentVersion(version: string): string {
  return version.trim().replace(/^v(?=\d)/i, "");
}

const effectiveFromFormatter = new Intl.DateTimeFormat("es-AR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatEffectiveFrom(value: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value.trim());
  if (!match) return value;
  const [, year, month, day] = match;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  return Number.isNaN(date.getTime()) ? value : effectiveFromFormatter.format(date);
}

class LegalDocumentUnavailableError extends Error {
  constructor(result: ApiResult<unknown>, detail = "unexpected response") {
    super(
      result.success
        ? `Legal document unavailable: ${detail}`
        : `Legal document unavailable: ${result.error.code} (${result.error.statusCode})`,
    );
    this.name = "LegalDocumentUnavailableError";
  }
}

async function fetchLegalDocument(id: string): Promise<CacheableLegalDocumentState> {
  "use cache";
  const result = await apiGet(
    `/legal/documents/${encodeURIComponent(id)}`,
    LegalDocumentSchema,
  );
  const state = toLegalDocumentState(result);

  if (state.status === "error") {
    throw new LegalDocumentUnavailableError(result);
  }

  if (state.status === "found") {
    cacheLife("max");
  } else {
    cacheLife("minutes");
  }
  return state;
}

export async function getLegalDocumentState(
  rawId: string | string[] | undefined,
): Promise<LegalDocumentState> {
  const id = parseLegalDocumentId(rawId);
  if (!id) return { status: "not_found" };

  try {
    return await fetchLegalDocument(id);
  } catch (error) {
    console.error("[legal-document]", error instanceof Error ? error.message : error);
    return { status: "error" };
  }
}

async function fetchCurrentLegalDocument(type: string): Promise<LegalDocument> {
  "use cache";
  const result = await apiGet("/legal/documents", LegalDocumentListSchema);
  const parsed = result.success
    ? LegalDocumentSchema.safeParse(result.data.find((item) => item.type === type))
    : undefined;
  const document = parsed?.success ? parsed.data : undefined;

  if (!document) {
    throw new LegalDocumentUnavailableError(
      result,
      parsed ? `invalid ${type} document` : `${type} missing from list`,
    );
  }

  cacheLife("hours");
  return document;
}

export async function getCurrentLegalDocumentState(
  type: string,
): Promise<LegalDocumentState> {
  try {
    return { status: "found", document: await fetchCurrentLegalDocument(type) };
  } catch (error) {
    console.error("[legal-document]", error instanceof Error ? error.message : error);
    return { status: "error" };
  }
}
