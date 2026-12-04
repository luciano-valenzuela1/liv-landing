import {
  buildCurrentLegalDocumentMetadata,
  CurrentLegalDocumentPage,
} from "@/components/legal/CurrentLegalDocumentPage";

export const metadata = buildCurrentLegalDocumentMetadata("CONFLICT_RESOLUTION_MANUAL");

export default function ConflictResolutionManualPage() {
  return <CurrentLegalDocumentPage type="CONFLICT_RESOLUTION_MANUAL" />;
}
