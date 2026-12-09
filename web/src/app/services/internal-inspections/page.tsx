import { SkyIInternalInspections } from "@/components/skyi/SkyIInternalInspections";
import { SkyIStructuredData } from "@/components/skyi/SkyIStructuredData";
import { homeHref } from "@/config/brands";
import { internalInspections, internalInspectionHref } from "@/content/skyi-internal-inspections";
import { pageMetadata, serviceSchema } from "@/lib/skyi-seo";

export const metadata = pageMetadata(internalInspectionHref, internalInspections, "Sky I internal inspections with the Elios 3");

export default function InternalInspectionsPage() {
  return <>
    <SkyIInternalInspections skyridersHref={homeHref("skyi", "skyriders")} />
    <SkyIStructuredData data={serviceSchema(internalInspectionHref, "Internal drone inspections", "Internal industrial visual inspection", internalInspections.description)} />
  </>;
}
