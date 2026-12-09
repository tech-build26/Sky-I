import { SkyIContactPage } from "@/components/skyi/SkyIContactPage";
import { SkyIStructuredData } from "@/components/skyi/SkyIStructuredData";
import { skyIContactPage, contactHref } from "@/content/skyi-contact";
import { homeHref } from "@/config/brands";
import { breadcrumb, pageMetadata, publicUrl } from "@/lib/skyi-seo";

export const metadata = pageMetadata(contactHref, skyIContactPage);

export default function ContactPage() {
  const path = contactHref;
  return <>
    <SkyIContactPage skyridersHref={homeHref("skyi", "skyriders")} />
    <SkyIStructuredData data={{
      "@type": "ContactPage",
      name: skyIContactPage.title,
      description: skyIContactPage.description,
      url: publicUrl(path),
      inLanguage: "en-ZA",
      breadcrumb: breadcrumb(path, "Contact"),
    }} />
  </>;
}
