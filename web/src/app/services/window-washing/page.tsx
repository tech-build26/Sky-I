import { SkyIWindowWashing } from "@/components/skyi/SkyIWindowWashing";
import { SkyIStructuredData } from "@/components/skyi/SkyIStructuredData";
import { homeHref } from "@/config/brands";
import { windowWashing, windowWashingHref } from "@/content/skyi-window-washing";
import { pageMetadata, serviceSchema } from "@/lib/skyi-seo";

export const metadata = pageMetadata(windowWashingHref, windowWashing, "Sky I drone window washing");

export default function WindowWashingPage() {
  return <>
    <SkyIWindowWashing skyridersHref={homeHref("skyi", "skyriders")} />
    <SkyIStructuredData data={serviceSchema(windowWashingHref, "Drone window washing", "Exterior window washing", windowWashing.description)} />
  </>;
}
