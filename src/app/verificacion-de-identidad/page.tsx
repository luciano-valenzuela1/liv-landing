import type { Metadata } from "next";
import { MonitorCheck } from "lucide-react";
import {
  IDENTITY_VERIFICATION_RETURN_COPY,
  IDENTITY_VERIFICATION_RETURN_PATH,
} from "@/content/identity-verification";
import { LegalPageShell } from "@/components/legal/LegalPageShell";

export const metadata: Metadata = {
  title: IDENTITY_VERIFICATION_RETURN_COPY.metaTitle,
  description: IDENTITY_VERIFICATION_RETURN_COPY.metaDescription,
  alternates: { canonical: IDENTITY_VERIFICATION_RETURN_PATH },
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function IdentityVerificationReturnPage() {
  return (
    <LegalPageShell>
      <section className="flex flex-col items-start gap-5 rounded-2xl border border-primary-200 bg-base p-6 shadow-card md:p-10">
        <span className="flex size-12 items-center justify-center rounded-xl border border-icon-box-border bg-bone text-primary-600">
          <MonitorCheck size={24} strokeWidth={2} aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-2">
          <h1 className="text-h1 text-text-900">
            {IDENTITY_VERIFICATION_RETURN_COPY.title}
          </h1>
          <p className="max-w-prose text-body-lg text-text-600">
            {IDENTITY_VERIFICATION_RETURN_COPY.body}
          </p>
          <p className="text-body-sm text-text-600">
            {IDENTITY_VERIFICATION_RETURN_COPY.note}
          </p>
        </div>
      </section>
    </LegalPageShell>
  );
}
