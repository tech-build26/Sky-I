import type { BrandId } from "@/config/brands";
import type { StaticImageData } from "next/image";
import ropeCutout from "../../public/images/rope-cutout.png";

export const choices: Record<BrandId, { number: string; image: string | StaticImageData; imageAlt: string }> = {
  skyriders: {
    number: "01",
    image: ropeCutout,
    imageAlt: "Rope-access technician suspended by ropes",
  },
  skyi: {
    number: "02",
    image: "/images/elios_3.png",
    imageAlt: "Elios 3 inspection drone inside its protective cage",
  },
};

export const industries = [
  "Petroleum", "Oil and Gas", "Mining", "Construction", "Facilities Maintenance", "Power Generation",
  "Telecommunications", "Municipal Infrastructure", "Buildings & Roofing", "Households",
] as const;

export const socialLinks = [
  { name: "Facebook", href: "https://web.facebook.com/SkyridersIndustrialRopeAccess" },
  { name: "LinkedIn", href: "https://za.linkedin.com/company/skyriders-access-specialists-pty-ltd" },
] as const;
