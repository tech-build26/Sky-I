"use client";

// ===== Live, hydration-safe motion preference =====
import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
const preferenceKey = "skyi-reduced-motion";
export const motionPreferenceEvent = "skyi-motion-preference";

export function hasMotionPreference() {
  try { return window.localStorage.getItem(preferenceKey) === "true"; }
  catch { return document.documentElement.dataset.motionPreference === "reduce"; }
}

export function setMotionPreference(value: boolean) {
  if (value) document.documentElement.dataset.motionPreference = "reduce";
  else delete document.documentElement.dataset.motionPreference;
  try { window.localStorage.setItem(preferenceKey, String(value)); } catch {}
  window.dispatchEvent(new Event(motionPreferenceEvent));
}

function subscribe(callback: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  window.addEventListener(motionPreferenceEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
    media.removeEventListener("change", callback);
    window.removeEventListener(motionPreferenceEvent, callback);
    window.removeEventListener("storage", callback);
  };
}
export function useMotionPreference() {
  return useSyncExternalStore(subscribe, hasMotionPreference, () => false);
}
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches || hasMotionPreference(), () => true);
}
