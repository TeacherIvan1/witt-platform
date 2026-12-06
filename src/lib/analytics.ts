import { hasAnalyticsConsent } from './cookieConsent';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const RAW_GA_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
const VALID_GA_ID = /^G-[A-Z0-9]+$/i.test(RAW_GA_ID) ? RAW_GA_ID : '';

let initialized = false;

/**
 * Non-blocking Google Analytics 4 initializer gated strictly behind user cookie consent.
 * Safely no-ops when consent has not been granted or VITE_GA_MEASUREMENT_ID is unset.
 */
export function initAnalytics(): void {
  if (!VALID_GA_ID || initialized || typeof window === 'undefined') return;
  if (!hasAnalyticsConsent()) return;
  initialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  window.gtag('js', new Date());
  window.gtag('config', VALID_GA_ID, {
    send_page_view: false,
    anonymize_ip: true,
  });

  if (!document.querySelector(`script[data-witt-ga="${VALID_GA_ID}"]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(VALID_GA_ID)}`;
    script.setAttribute('data-witt-ga', VALID_GA_ID);
    document.head.appendChild(script);
  }
}

export function trackPageView(pagePath: string, pageTitle: string): void {
  if (!VALID_GA_ID || !hasAnalyticsConsent() || typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_title: pageTitle,
    page_location: window.location.href,
  });
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (!VALID_GA_ID || !hasAnalyticsConsent() || typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  window.gtag('event', eventName, params ?? {});
}
