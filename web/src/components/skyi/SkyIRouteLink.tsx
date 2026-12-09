"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

// A native fragment entry can outlive its App Router tree in browser history.
// Leave that entry to the browser when opening a different document.
export function leavesFragment(href: string) {
  return !!location.hash && new URL(href, location.href).pathname !== location.pathname;
}

export function SkyIRouteLink({ href, prefetch = false, ...props }: Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & { href: string }) {
  return <Link {...props} href={href} prefetch={prefetch} onNavigate={event => {
    if (!leavesFragment(href)) return;
    event.preventDefault();
    location.assign(href);
  }} />;
}
