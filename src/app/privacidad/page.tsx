import {
  buildCurrentLegalDocumentMetadata,
  CurrentLegalDocumentPage,
} from "@/components/legal/CurrentLegalDocumentPage";

export const metadata = buildCurrentLegalDocumentMetadata("PRIVACY");

export default function PrivacyPage() {
  return <CurrentLegalDocumentPage type="PRIVACY" />;
}
