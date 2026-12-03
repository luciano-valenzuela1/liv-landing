/** Contact-form validation, mirroring the backend contract of POST /contact. No dependencies. */
export interface ContactPayload {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
}

export type ContactField = keyof ContactPayload;

export const CONTACT_LIMITS = {
  name: 160,
  company: 160,
  email: 254,
  phone: 20,
  message: 2000,
} as const satisfies Record<ContactField, number>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Digits, spaces, "+", "()" and "-", 6 to 20 characters (same rule as the backend). */
const PHONE_RE = /^[\d\s+()-]{6,20}$/;

export type ContactErrors = Partial<Record<ContactField, string>>;

/** Trims, bounds and validates raw input. Returns either clean data or errors. */
export function parseContact(
  raw: unknown,
): { ok: true; data: ContactPayload } | { ok: false; errors: ContactErrors } {
  const src = (raw && typeof raw === "object" ? raw : {}) as Record<
    string,
    unknown
  >;
  const read = (k: ContactField) =>
    typeof src[k] === "string" ? (src[k] as string).trim() : "";

  const data: ContactPayload = {
    name: read("name"),
    company: read("company"),
    email: read("email"),
    phone: read("phone"),
    message: read("message"),
  };

  const errors: ContactErrors = {};
  if (!data.name) errors.name = "Ingresá tu nombre.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Ingresá un email válido.";
  if (data.phone && !PHONE_RE.test(data.phone)) {
    errors.phone = "Ingresá un celular válido.";
  }
  if (!data.message) errors.message = "Contanos qué necesitás resolver.";
  for (const k of Object.keys(CONTACT_LIMITS) as ContactField[]) {
    if (data[k].length > CONTACT_LIMITS[k]) errors[k] = "El texto es muy largo.";
  }

  return Object.keys(errors).length
    ? { ok: false, errors }
    : { ok: true, data };
}

/** Request body for POST /contact: optional fields are omitted when empty. */
export function toContactRequest(data: ContactPayload): Record<string, string> {
  const body: Record<string, string> = {
    name: data.name,
    email: data.email,
    message: data.message,
  };
  if (data.company) body.company = data.company;
  if (data.phone) body.phone = data.phone;
  return body;
}
