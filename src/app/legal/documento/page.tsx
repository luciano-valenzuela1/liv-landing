import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import {
  LEGAL_DOCUMENT_COPY,
  LEGAL_DOCUMENT_GENERIC_TITLE,
  LEGAL_DOCUMENT_META_DESCRIPTION,
  LEGAL_DOCUMENT_PATH,
} from "@/content/legal";
import {
  LegalDocumentSkeleton,
  LegalDocumentView,
} from "@/components/legal/LegalDocumentView";
import { Logo } from "@/components/ui/Logo";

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
    <>
      <header className="border-b border-primary-200 bg-base">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3 md:px-6">
          <Link href="/" aria-label={LEGAL_DOCUMENT_COPY.homeAriaLabel}>
            <Logo variant="color" className="h-9 w-auto" priority />
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-body font-semibold text-primary-600 hover:underline"
          >
            <ArrowLeft size={18} strokeWidth={2.2} aria-hidden="true" />
            {LEGAL_DOCUMENT_COPY.homeLink}
          </Link>
        </div>
      </header>
      <main
        id="contenido"
        className="mx-auto w-full max-w-[820px] px-4 py-8 md:px-6 md:py-14"
      >
        <Suspense fallback={<LegalDocumentSkeleton />}>
          <LegalDocumentView searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}
