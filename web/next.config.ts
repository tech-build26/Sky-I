import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  distDir: process.env.NEXT_BUILD_DIR || ".next",
  images: { qualities: [75, 90] },
  headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        { key: "Content-Security-Policy", value: "base-uri 'self'; frame-ancestors 'none'; object-src 'none'" },
      ],
    }];
  },
  redirects() {
    return [{
      source: "/home/",
      has: [{ type: "query", key: "service", value: "internal-inspections|external-inspections|window-washing" }],
      destination: "/contact/",
      permanent: true,
    }];
  },
};

export default nextConfig;
