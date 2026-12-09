import { SkyIExternalInspections } from "@/components/skyi/SkyIExternalInspections";
import { SkyIStructuredData } from "@/components/skyi/SkyIStructuredData";
import { homeHref } from "@/config/brands";
import { externalInspections, externalInspectionHref } from "@/content/skyi-external-inspections";
import { pageMetadata, serviceSchema } from "@/lib/skyi-seo";

export const metadata = pageMetadata(externalInspectionHref, externalInspections, "Sky I external drone inspections");

export default function ExternalInspectionsPage() {
  return <>
    <SkyIExternalInspections skyridersHref={homeHref("skyi", "skyriders")} />
    <SkyIStructuredData data={serviceSchema(externalInspectionHref, "External drone inspections", "External industrial visual inspection", externalInspections.description)} />
  </>;
}
