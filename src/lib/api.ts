import { z } from "zod";

export const API_REQUEST_TIMEOUT_MS = 15_000;

const DEFAULT_API_VERSION = "api/v1";

export type ApiError = {
  code: string;
  statusCode: number;
  message: string;
};

export type ApiResult<T> =
  | { success: true; data: T }
  | { success: false; error: ApiError };

const ErrorResponseSchema = z.object({
  statusCode: z.number(),
  code: z.string(),
  message: z.union([z.string(), z.array(z.string())]),
});

export function getApiBaseUrl(): string | undefined {
  const origin = process.env.API_LANDING?.trim().replace(/\/+$/, "");
  if (!origin) return undefined;
  const version = (process.env.API_LANDING_V?.trim() || DEFAULT_API_VERSION).replace(
    /^\/+|\/+$/g,
    "",
  );
  return `${origin}/${version}`;
}

const failure = (
  code: string,
  statusCode: number,
  message: string,
): ApiResult<never> => ({ success: false, error: { code, statusCode, message } });

const isTimeoutError = (error: unknown) =>
  error instanceof Error &&
  (error.name === "TimeoutError" || error.name === "AbortError");

export async function apiGet<TSchema extends z.ZodType>(
  path: string,
  schema: TSchema,
  timeoutMs: number = API_REQUEST_TIMEOUT_MS,
): Promise<ApiResult<z.infer<TSchema>>> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    return failure("MISSING_API_CONFIG", 500, "API_LANDING is not configured");
  }

  let response: Response;
  let raw: unknown;
  try {
    response = await fetch(`${baseUrl}${path}`, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(timeoutMs),
    });
    raw = await response.json().catch(() => null);
  } catch (error) {
    return isTimeoutError(error)
      ? failure("TIMEOUT", 504, `GET ${path} exceeded ${timeoutMs}ms`)
      : failure("NETWORK_ERROR", 503, "Could not connect to the server");
  }

  if (!response.ok) {
    const parsedError = ErrorResponseSchema.safeParse(raw);
    if (parsedError.success) {
      const { code, message } = parsedError.data;
      return failure(
        code,
        response.status,
        Array.isArray(message) ? message.join(", ") : message,
      );
    }
    return failure("UNKNOWN_ERROR", response.status, "Unknown server error");
  }

  const parsedData = schema.safeParse(raw);
  if (!parsedData.success) {
    return failure("INVALID_RESPONSE", response.status, "Unexpected server response");
  }

  return { success: true, data: parsedData.data };
}
