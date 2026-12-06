import type { CookieConsentPreferences } from '../types/wittBrand';

export const COOKIE_CONSENT_STORAGE_KEY = 'witt_cookie_consent_v1';

export function readCookieConsent(): CookieConsentPreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentPreferences>;
    if (
      parsed &&
      parsed.version === 1 &&
      typeof parsed.analytics === 'boolean' &&
      typeof parsed.marketing === 'boolean'
    ) {
      return {
        version: 1,
        essential: true,
        analytics: parsed.analytics,
        marketing: parsed.marketing,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveCookieConsent(prefs: {
  analytics: boolean;
  marketing: boolean;
}): CookieConsentPreferences {
  const next: CookieConsentPreferences = {
    version: 1,
    essential: true,
    analytics: Boolean(prefs.analytics),
    marketing: Boolean(prefs.marketing),
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent('witt-cookie-consent-changed', { detail: next }));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }
  return next;
}

export function hasAnalyticsConsent(): boolean {
  return Boolean(readCookieConsent()?.analytics);
}
