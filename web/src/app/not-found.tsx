import Link from "next/link";
import { getSiteBrand } from "@/config/brands";

export default function NotFound() {
  const site = getSiteBrand();
  return (
    <main className={`preview-page preview-page--${site.id}`}>
      <p className="preview-eyebrow">Error 404</p>
      <h1>Page not found</h1>
      <p>
        This page may have moved. Explore Sky I’s drone services or return to company selection.
      </p>
      <div style={{ display: "flex", gap: "16px", marginTop: "24px", flexWrap: "wrap" }}>
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: "44px",
            minWidth: "44px",
            padding: "8px 18px",
            border: "1px solid var(--focus)",
            borderRadius: "4px",
            color: "var(--light)",
            textDecoration: "none",
            fontSize: "14px",
          }}
        >
          Company selection
        </Link>
        <Link
          href="/home/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: "44px",
            minWidth: "44px",
            padding: "8px 18px",
            border: "1px solid currentColor",
            borderRadius: "4px",
            color: "var(--light)",
            textDecoration: "none",
            fontSize: "14px",
          }}
        >
          {site.name} services
        </Link>
      </div>
    </main>
  );
}
