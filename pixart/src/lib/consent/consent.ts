/**
 * Cookie consent: categories, storage, version.
 * Analytics/marketing scripts MUST check consent before loading.
 */

export const CONSENT_VERSION = 1;
export const CONSENT_COOKIE_NAME = "pixart_consent";
export const CONSENT_STORAGE_KEY = "pixart_consent";

export type ConsentCategory = "necessary" | "analytics" | "marketing";

export interface ConsentState {
  version: number;
  timestamp: string;
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

const defaultState: ConsentState = {
  version: CONSENT_VERSION,
  timestamp: "",
  necessary: true,
  analytics: false,
  marketing: false,
};

function getStored(): ConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw =
      localStorage.getItem(CONSENT_STORAGE_KEY) ??
      document.cookie
        .split("; ")
        .find((c) => c.startsWith(`${CONSENT_COOKIE_NAME}=`))
        ?.split("=")[1];
    if (!raw) return null;
    const parsed = JSON.parse(decodeURIComponent(raw)) as ConsentState;
    if (parsed.version !== CONSENT_VERSION) return null;
    return parsed;
  } catch {
    return null;
  }
}

function persist(state: ConsentState) {
  const value = encodeURIComponent(JSON.stringify(state));
  if (typeof window === "undefined") return;
  localStorage.setItem(CONSENT_STORAGE_KEY, value);
  document.cookie = `${CONSENT_COOKIE_NAME}=${value}; path=/; max-age=31536000; SameSite=Lax`;
}

/** Get current consent. Returns null if user has not chosen yet. */
export function getConsent(): ConsentState | null {
  return getStored();
}

/** Set consent and persist. */
export function setConsent(partial: Partial<ConsentState>) {
  const stored = getStored();
  const next: ConsentState = {
    ...(stored ?? defaultState),
    ...partial,
    version: CONSENT_VERSION,
    timestamp: new Date().toISOString(),
    necessary: true,
  };
  persist(next);
  return next;
}

/** Accept all optional categories. */
export function acceptAllConsent(): ConsentState {
  const next: ConsentState = {
    ...defaultState,
    timestamp: new Date().toISOString(),
    analytics: true,
    marketing: true,
  };
  persist(next);
  return next;
}

/** Reject all optional categories. */
export function rejectOptionalConsent(): ConsentState {
  const next: ConsentState = {
    ...defaultState,
    timestamp: new Date().toISOString(),
  };
  persist(next);
  return next;
}

/** Whether user has made a choice (banner can be hidden). */
export function hasConsentChoice(): boolean {
  return getStored() !== null;
}

/** Whether a specific category is allowed. */
export function isCategoryAllowed(category: ConsentCategory): boolean {
  const s = getStored();
  if (!s) return false;
  if (category === "necessary") return true;
  if (category === "analytics") return s.analytics;
  if (category === "marketing") return s.marketing;
  return false;
}
