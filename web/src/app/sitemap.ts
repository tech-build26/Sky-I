import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/config/brands";
import { internalInspectionHref } from "@/content/skyi-internal-inspections";
import { externalInspectionHref } from "@/content/skyi-external-inspections";
import { windowWashingHref } from "@/content/skyi-window-washing";
import { safetyHref } from "@/content/skyi-safety";
import { sectorsHref } from "@/content/skyi-sectors";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl("skyi");
  return ["/", "/home/", "/about/", "/contact/", sectorsHref, safetyHref, internalInspectionHref, externalInspectionHref, windowWashingHref].map(path => ({ url: new URL(path, origin).toString() }));
}
