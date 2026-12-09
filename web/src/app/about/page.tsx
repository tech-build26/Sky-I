import { SkyIAboutPage } from "@/components/skyi/SkyIAboutPage";
import { SkyIStructuredData } from "@/components/skyi/SkyIStructuredData";
import { skyIAboutPage } from "@/content/skyi-about-page";
import { homeHref } from "@/config/brands";
import { breadcrumb, pageMetadata, publicUrl } from "@/lib/skyi-seo";

const aboutHref = "/about/";
export const metadata = pageMetadata(aboutHref, skyIAboutPage);

export default function AboutPage() {
  const path = aboutHref;
  return <>
    <SkyIAboutPage skyridersHref={homeHref("skyi", "skyriders")} />
    <SkyIStructuredData data={{
      "@type": "AboutPage",
      name: skyIAboutPage.title,
      description: skyIAboutPage.description,
      url: publicUrl(path),
      inLanguage: "en-ZA",
      breadcrumb: breadcrumb(path, "About Sky I"),
    }} />
  </>;
}
