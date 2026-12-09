import type { Metadata } from "next";
import { getSiteUrl } from "@/config/brands";
import { skyISite } from "@/config/site";

type PageCopy = { title: string; description: string };

export const publicUrl = (path: string) => new URL(path, getSiteUrl("skyi")).href;

export function pageMetadata(path: string, { title, description }: PageCopy, imageAlt?: string): Metadata {
  const image = {
    url: imageAlt ? `${path}opengraph-image` : "/opengraph-image",
    width: 1200,
    height: 630,
    alt: imageAlt ?? "Sky I industrial drone services",
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: skyISite.name, locale: "en_ZA", title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const skyIOrganization = {
  "@type": "Organization",
  "@id": publicUrl("/#organization"),
  name: skyISite.name,
  url: publicUrl("/"),
  logo: publicUrl("/images/sky-i-logo-20261005.png"),
  description: skyISite.description,
};

export function breadcrumb(path: string, label: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: publicUrl("/home/") },
      { "@type": "ListItem", position: 2, name: label, item: publicUrl(path) },
    ],
  };
}

export function serviceSchema(path: string, name: string, serviceType: string, description: string) {
  return { "@graph": [
    { "@type": "Service", "@id": publicUrl(`${path}#service`), name, serviceType, description, url: publicUrl(path), provider: skyIOrganization },
    breadcrumb(path, name),
  ] };
}
