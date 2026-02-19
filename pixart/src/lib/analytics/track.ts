/**
 * Analytics: consent-aware event tracking.
 * Only sends if user has accepted analytics (or marketing for marketing events).
 * Replace the send() implementation with your real analytics (Yandex.Metrika, GA, etc.).
 */

import { getConsent, isCategoryAllowed } from "@/lib/consent/consent";

export function track(eventName: string, payload?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const consent = getConsent();
  const analyticsOk = consent ? isCategoryAllowed("analytics") : false;
  if (!analyticsOk) {
    if (process.env.NODE_ENV === "development") {
      console.log(`[Analytics] ${eventName}`, payload);
    }
    return;
  }
  send(eventName, payload);
}

/** Marketing-specific events — require marketing consent. */
export function trackMarketing(eventName: string, payload?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  if (!isCategoryAllowed("marketing")) return;
  send(eventName, payload);
}

function send(eventName: string, payload?: Record<string, unknown>) {
  if (process.env.NODE_ENV === "development") {
    console.log(`[Analytics] ${eventName}`, payload);
  }
}
