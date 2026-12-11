import type { MetadataRoute } from "next";
import { CURRENT_LEGAL_DOCUMENTS } from "@/content/legal";
import { SITE_URL } from "@/lib/site";


// /registro and /login belong to the platform and are not listed here.
// /legal/documento is a per-user email link and stays out of the index.
// /verificacion-de-identidad is where the phone lands after identity verification and stays out of the index.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    ...Object.values(CURRENT_LEGAL_DOCUMENTS).map(({ path }) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.3,
    })),
  ];
}
