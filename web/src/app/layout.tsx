import type { Metadata } from "next";
import localFont from "next/font/local";
import { getSiteUrl } from "@/config/brands";
import { skyISite } from "@/config/site";
import "./globals.css";
import { BrandEntry } from "@/components/prelanding/BrandEntry";

const jost = localFont({ src: "../fonts/jost.woff2", variable: "--font-jost", display: "swap", weight: "100 900" });
const cormorant = localFont({ src: "../fonts/cormorant.woff2", variable: "--font-cormorant", display: "swap", weight: "300 700" });

export function generateMetadata(): Metadata {
  return {
    metadataBase: getSiteUrl("skyi"),
    title: "Page not found | Sky I",
    ...(skyISite.searchVerification ? { verification: { google: skyISite.searchVerification } } : {}),
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-ZA"
      suppressHydrationWarning
      className={`${jost.variable} ${cormorant.variable}`}
    >
      <body suppressHydrationWarning>{children}<BrandEntry /></body>
    </html>
  );
}
