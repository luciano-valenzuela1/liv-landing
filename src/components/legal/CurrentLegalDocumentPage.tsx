import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import {
  CURRENT_LEGAL_DOCUMENTS,
  LEGAL_DOCUMENT_COPY,
  type CurrentLegalDocumentType,
} from "@/content/legal";
import { LegalDocumentStatus } from "@/components/legal/LegalDocumentStatus";
import {
  LegalDocumentArticle,
  LegalDocumentSkeleton,
} from "@/components/legal/LegalDocumentView";
import { LegalPageShell } from "@/components/legal/LegalPageShell";
import {
  getCurrentLegalDocumentState,
  getLegalDocumentTitle,
} from "@/lib/legal-document";

type CurrentLegalDocumentProps = { type: CurrentLegalDocumentType };

export function buildCurrentLegalDocumentMetadata(
  type: CurrentLegalDocumentType,
): Metadata {
  const { path, description } = CURRENT_LEGAL_DOCUMENTS[type];
  return {
    title: getLegalDocumentTitle(type),
    description,
    alternates: { canonical: path },
  };
}

async function CurrentLegalDocument({ type }: CurrentLegalDocumentProps) {
  await connection();
  const state = await getCurrentLegalDocumentState(type);

  if (state.status === "found") {
    return (
      <LegalDocumentArticle
        document={state.document}
        note={LEGAL_DOCUMENT_COPY.currentNote}
      />
    );
  }

  return (
    <LegalDocumentStatus
      variant="error"
      retryHref={CURRENT_LEGAL_DOCUMENTS[type].path}
    />
  );
}

export function CurrentLegalDocumentPage({ type }: CurrentLegalDocumentProps) {
  return (
    <LegalPageShell>
      <Suspense fallback={<LegalDocumentSkeleton />}>
        <CurrentLegalDocument type={type} />
      </Suspense>
    </LegalPageShell>
  );
}
