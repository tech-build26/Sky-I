import { Prelanding } from "@/components/prelanding/Prelanding";
import { getSiteBrand } from "@/config/brands";
import { pageMetadata, publicUrl, skyIOrganization } from "@/lib/skyi-seo";
import { SkyIStructuredData } from "@/components/skyi/SkyIStructuredData";

export const metadata = pageMetadata("/", {
  title: "Sky I & Skyriders | Drone Inspection and Rope Access",
  description: "Choose Sky I for industrial drone inspection and window washing, or Skyriders for industrial rope access and maintenance in South Africa.",
});

export default function CompanySelection() {
  return <>
    <Prelanding site={getSiteBrand().id} />
    <SkyIStructuredData data={{ "@graph": [
      skyIOrganization,
      { "@type": "WebSite", "@id": publicUrl("/#website"), name: "Sky I", url: publicUrl("/"), inLanguage: "en-ZA", publisher: { "@id": skyIOrganization["@id"] } },
    ] }} />
  </>;
}
