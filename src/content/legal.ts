export const LEGAL_DOCUMENT_PATH = "/legal/documento";

export const LEGAL_DOCUMENT_TITLES: Record<string, string> = {
  TERMS: "Términos y Condiciones",
  PRIVACY: "Política de Privacidad",
  CONFLICT_RESOLUTION_MANUAL: "Manual de Resolución de Disputas",
  MANDATE_CULBIR: "Mandato Comercial Especial",
};

export const LEGAL_DOCUMENT_GENERIC_TITLE = "Documento legal";

export const CURRENT_LEGAL_DOCUMENTS = {
  TERMS: {
    path: "/terminos",
    description: "Términos y Condiciones vigentes de LIV.",
  },
  PRIVACY: {
    path: "/privacidad",
    description: "Política de Privacidad vigente de LIV.",
  },
  CONFLICT_RESOLUTION_MANUAL: {
    path: "/manual-de-disputas",
    description: "Manual de Resolución de Disputas vigente de LIV.",
  },
} as const;

export type CurrentLegalDocumentType = keyof typeof CURRENT_LEGAL_DOCUMENTS;

export const LEGAL_DOCUMENT_META_DESCRIPTION =
  "Consultá la versión exacta del documento legal que aceptaste en LIV.";

export const LEGAL_DOCUMENT_COPY = {
  eyebrow: "Documento legal",
  versionLabel: "Versión",
  effectiveFromLabel: "Vigente desde",
  acceptedNote:
    "Esta es la versión que aceptaste. Puede no ser la vigente hoy.",
  currentNote: "Esta es la versión vigente.",
  pdfLink: "Ver o descargar PDF",
  pdfLinkNewTab: "(se abre en una pestaña nueva)",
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
