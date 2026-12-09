"use client";

import { useEffect } from "react";
import { contactHref } from "@/content/skyi-contact";
import { sectorsHref } from "@/content/skyi-sectors";

// Fragments are never sent to the server. Replace old bookmarks without
// adding a Back loop.
export function SkyILegacyHomeRedirect() {
  useEffect(() => {
    const redirect = () => {
      if (location.hash === "#contact" || location.hash === "#enquiry-privacy") {
        location.replace(`${contactHref}${location.search}${location.hash}`);
      }
      if (location.hash === "#industries") location.replace(`${sectorsHref}${location.search}`);
    };
    redirect();
    window.addEventListener("hashchange", redirect);
    window.addEventListener("pageshow", redirect);
    return () => { window.removeEventListener("hashchange", redirect); window.removeEventListener("pageshow", redirect); };
  }, []);
  return null;
}
