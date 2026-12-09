"use client";

import { useEffect } from "react";
import { setMotionPreference, useMotionPreference } from "@/hooks/useReducedMotion";
import { useClientReady } from "@/hooks/useClientReady";

export function MotionPreference() {
  const ready = useClientReady();
  const reduced = useMotionPreference();
  useEffect(() => {
    if (reduced) document.documentElement.dataset.motionPreference = "reduce";
    else delete document.documentElement.dataset.motionPreference;
  }, [reduced]);
  if (!ready) return null;
  return <label className="site-motion-preference">
    <input type="checkbox" checked={reduced} onChange={event => setMotionPreference(event.target.checked)} />
    Reduce motion
  </label>;
}
