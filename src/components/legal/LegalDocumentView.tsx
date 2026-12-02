import { FileDown } from "lucide-react";
import { LEGAL_DOCUMENT_COPY, LEGAL_DOCUMENT_PATH } from "@/content/legal";
import { LegalDocumentStatus } from "@/components/legal/LegalDocumentStatus";
import { LegalMarkdown } from "@/components/legal/LegalMarkdown";
import {
  formatEffectiveFrom,
  formatLegalDocumentVersion,
  getLegalDocumentState,
  getLegalDocumentTitle,
  parseLegalDocumentId,
  type LegalDocument,
} from "@/lib/legal-document";
import { withQueryParam } from "@/lib/routes";

type SearchParams = Record<string, string | string[] | undefined>;

export async function LegalDocumentView({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const { id } = await searchParams;
  const state = await getLegalDocumentState(id);

  if (state.status === "found") {
    return (
      <LegalDocumentArticle
        document={state.document}
        note={LEGAL_DOCUMENT_COPY.acceptedNote}
      />
    );
  }

  const documentId = parseLegalDocumentId(id);
  if (state.status === "error" && documentId) {
    return (
      <LegalDocumentStatus
        variant="error"
        retryHref={withQueryParam(LEGAL_DOCUMENT_PATH, "id", documentId)}
      />
    );
  }

  return <LegalDocumentStatus variant="not_found" />;
}

export function LegalDocumentArticle({
  document,
  note,
}: {
  document: LegalDocument;
  note: string;
}) {
  const effectiveFrom = formatEffectiveFrom(document.effectiveFrom);

  return (
    <article className="flex flex-col gap-8 rounded-2xl border border-primary-200 bg-base p-6 shadow-card md:p-10">
      <header className="flex flex-col gap-3 border-b border-primary-200 pb-6">
        <p className="text-caption uppercase tracking-wider text-text-500">
          {LEGAL_DOCUMENT_COPY.eyebrow}
        </p>
        <h1 className="text-h1 text-text-900">{getLegalDocumentTitle(document.type)}</h1>
        <dl className="flex flex-wrap gap-x-6 gap-y-1 text-body text-text-600">
          <div className="flex gap-1.5">
            <dt>{LEGAL_DOCUMENT_COPY.versionLabel}</dt>
            <dd className="font-semibold text-text-900">
              {formatLegalDocumentVersion(document.version)}
            </dd>
          </div>
          <div className="flex gap-1.5">
            <dt>{LEGAL_DOCUMENT_COPY.effectiveFromLabel}</dt>
            <dd className="font-semibold text-text-900">
              <time dateTime={document.effectiveFrom}>{effectiveFrom}</time>
            </dd>
          </div>
        </dl>
        <p className="text-body-sm text-text-600">{note}</p>
        {document.pdfUrl && <LegalDocumentPdfLink href={document.pdfUrl} />}
      </header>
      <LegalMarkdown content={document.content} />
    </article>
  );
}

function LegalDocumentPdfLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-2 self-start rounded-lg border border-primary-600 bg-base px-[18px] text-[15px] font-semibold text-primary-600 transition-colors duration-150 hover:bg-primary-50"
    >
      <FileDown size={20} strokeWidth={2} aria-hidden="true" />
      {LEGAL_DOCUMENT_COPY.pdfLink}
      <span className="sr-only">{LEGAL_DOCUMENT_COPY.pdfLinkNewTab}</span>
    </a>
  );
}

export function LegalDocumentSkeleton() {
  return (
    <div
      aria-busy="true"
      className="flex flex-col gap-6 rounded-2xl border border-primary-200 bg-base p-6 shadow-card md:p-10"
    >
      <span className="sr-only">{LEGAL_DOCUMENT_COPY.loading}</span>
      <div className="h-4 w-32 animate-pulse rounded bg-bone motion-reduce:animate-none" />
      <div className="h-8 w-3/4 animate-pulse rounded bg-bone motion-reduce:animate-none" />
      <div className="flex flex-col gap-3">
        {[100, 92, 96, 70].map((width) => (
          <div
            key={width}
            style={{ width: `${width}%` }}
            className="h-4 animate-pulse rounded bg-bone motion-reduce:animate-none"
          />
        ))}
      </div>
    </div>
  );
}
