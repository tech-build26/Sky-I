import { SkyIHome } from "@/components/skyi/SkyIHome";
import { homeHref } from "@/config/brands";
import { skyISite } from "@/config/site";
import { pageMetadata } from "@/lib/skyi-seo";

export const metadata = pageMetadata("/home/", skyISite);

export default function HomePage() {
  return <SkyIHome skyridersHref={homeHref("skyi", "skyriders")} />;
}
