import type { Metadata } from "next";
import { Suspense } from "react";
import {
  LEGAL_DOCUMENT_GENERIC_TITLE,
  LEGAL_DOCUMENT_META_DESCRIPTION,
  LEGAL_DOCUMENT_PATH,
} from "@/content/legal";
import {
  LegalDocumentSkeleton,
  LegalDocumentView,
} from "@/components/legal/LegalDocumentView";
import { LegalPageShell } from "@/components/legal/LegalPageShell";

export const metadata: Metadata = {
  title: LEGAL_DOCUMENT_GENERIC_TITLE,
  description: LEGAL_DOCUMENT_META_DESCRIPTION,
  alternates: { canonical: LEGAL_DOCUMENT_PATH },
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function LegalDocumentPage({
  searchParams,
}: PageProps<"/legal/documento">) {
  return (
    <LegalPageShell>
      <Suspense fallback={<LegalDocumentSkeleton />}>
        <LegalDocumentView searchParams={searchParams} />
      </Suspense>
    </LegalPageShell>
  );
}
