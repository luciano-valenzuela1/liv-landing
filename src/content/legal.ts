export const LEGAL_DOCUMENT_PATH = "/legal/documento";

export const LEGAL_DOCUMENT_TITLES: Record<string, string> = {
  TERMS: "Términos y Condiciones",
  PRIVACY: "Política de Privacidad",
  CONFLICT_RESOLUTION_MANUAL: "Manual de Resolución de Disputas",
  MANDATE_CULBIR: "Mandato Comercial Especial",
};

export const LEGAL_DOCUMENT_GENERIC_TITLE = "Documento legal";

export const LEGAL_DOCUMENT_META_DESCRIPTION =
  "Consultá la versión exacta del documento legal que aceptaste en LIV.";

export const LEGAL_DOCUMENT_COPY = {
  eyebrow: "Documento legal",
  versionLabel: "Versión",
  effectiveFromLabel: "Vigente desde",
  acceptedNote:
    "Esta es la versión que aceptaste. Puede no ser la vigente hoy.",
  loading: "Cargando documento…",
  homeLink: "Volver al inicio",
  homeAriaLabel: "LIV, volver al inicio",
  notFound: {
    title: "No encontramos este documento",
    body: "El link puede estar incompleto o el documento ya no está disponible. Revisá que hayas abierto el botón completo del mail.",
  },
  error: {
    title: "No pudimos cargar el documento",
    body: "Tuvimos un problema para traer el documento. Probá de nuevo en unos minutos.",
    retry: "Reintentar",
  },
} as const;
