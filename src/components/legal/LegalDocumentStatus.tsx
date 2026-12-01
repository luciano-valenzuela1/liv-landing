import { FileQuestionMark, RefreshCw, TriangleExclamationPoint } from "lucide-react";
import Link from "next/link";
import { LEGAL_DOCUMENT_COPY } from "@/content/legal";

const ACTION_BASE =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border px-6 text-body font-semibold transition-colors duration-150";

const PRIMARY_ACTION = `${ACTION_BASE} border-secondary-400 bg-secondary-400 text-text-900 hover:border-secondary-300 hover:bg-secondary-300`;

const SECONDARY_ACTION = `${ACTION_BASE} border-primary-600 bg-base text-primary-600 hover:bg-primary-50`;

type LegalDocumentStatusProps =
  | { variant: "not_found" }
  | { variant: "error"; retryHref: string };

export function LegalDocumentStatus(props: LegalDocumentStatusProps) {
  const isError = props.variant === "error";
  const copy = isError ? LEGAL_DOCUMENT_COPY.error : LEGAL_DOCUMENT_COPY.notFound;
  const StatusIcon = isError ? TriangleExclamationPoint : FileQuestionMark;

  return (
    <section
      role={isError ? "alert" : undefined}
      className="flex flex-col items-start gap-5 rounded-2xl border border-primary-200 bg-base p-6 shadow-card md:p-10"
    >
      <span className="flex size-12 items-center justify-center rounded-xl border border-icon-box-border bg-bone text-primary-600">
        <StatusIcon size={24} strokeWidth={2} aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-2">
        <h1 className="text-h1 text-text-900">{copy.title}</h1>
        <p className="max-w-prose text-body-lg text-text-600">{copy.body}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        {props.variant === "error" && (
          <a href={props.retryHref} className={PRIMARY_ACTION}>
            <RefreshCw size={18} strokeWidth={2.2} aria-hidden="true" />
            {LEGAL_DOCUMENT_COPY.error.retry}
          </a>
        )}
        <Link href="/" className={isError ? SECONDARY_ACTION : PRIMARY_ACTION}>
          {LEGAL_DOCUMENT_COPY.homeLink}
        </Link>
      </div>
    </section>
  );
}
