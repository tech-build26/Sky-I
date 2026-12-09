import { SkyISectorsPage } from "@/components/skyi/SkyISectorsPage";
import { SkyIStructuredData } from "@/components/skyi/SkyIStructuredData";
import { skyISectors, sectorsHref } from "@/content/skyi-sectors";
import { breadcrumb, pageMetadata, publicUrl } from "@/lib/skyi-seo";

export const metadata = pageMetadata(sectorsHref, skyISectors, "Sky I industrial drone inspections by sector");

export default function SectorsPage() {
  const path = sectorsHref;
  return <>
    <SkyISectorsPage />
    <SkyIStructuredData data={{
      "@type": "WebPage",
      name: skyISectors.title,
      description: skyISectors.description,
      url: publicUrl(path),
      inLanguage: "en-ZA",
      breadcrumb: breadcrumb(path, "Sectors"),
    }} />
  </>;
}
