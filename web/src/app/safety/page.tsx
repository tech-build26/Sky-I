import { SkyISafetyPage } from "@/components/skyi/SkyISafetyPage";
import { SkyIStructuredData } from "@/components/skyi/SkyIStructuredData";
import { skyISafety, safetyHref } from "@/content/skyi-safety";
import { homeHref } from "@/config/brands";
import { breadcrumb, pageMetadata, publicUrl } from "@/lib/skyi-seo";

export const metadata = pageMetadata(safetyHref, skyISafety);

export default function SafetyPage() {
  const path = safetyHref;
  return <>
    <SkyISafetyPage skyridersHref={homeHref("skyi", "skyriders")} />
    <SkyIStructuredData data={{
      "@type": "WebPage",
      name: skyISafety.title,
      description: skyISafety.description,
      url: publicUrl(path),
      inLanguage: "en-ZA",
      breadcrumb: breadcrumb(path, "Safety & preparation"),
    }} />
  </>;
}
