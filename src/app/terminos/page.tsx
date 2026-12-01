import {
  buildCurrentLegalDocumentMetadata,
  CurrentLegalDocumentPage,
} from "@/components/legal/CurrentLegalDocumentPage";

export const metadata = buildCurrentLegalDocumentMetadata("TERMS");

export default function TermsPage() {
  return <CurrentLegalDocumentPage type="TERMS" />;
}
