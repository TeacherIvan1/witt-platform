import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cookie, SlidersHorizontal, X } from 'lucide-react';
import { readCookieConsent, saveCookieConsent } from '../lib/cookieConsent';
import { WITT_EASE } from '../lib/motion';
import type { CookieConsentPreferences, Lang, PageRoute } from '../types/wittBrand';

interface CookieConsentBannerProps {
  lang: Lang;
  forceOpenSettings: boolean;
  onCloseSettings: () => void;
  onNavigate: (next: PageRoute) => void;
  onConsentSaved: (prefs: CookieConsentPreferences) => void;
}

export function CookieConsentBanner({
  lang,
  forceOpenSettings,
  onCloseSettings,
  onNavigate,
  onConsentSaved,
}: CookieConsentBannerProps) {
  const [hasStoredChoice, setHasStoredChoice] = useState<boolean>(() => Boolean(readCookieConsent()));
  const [configuring, setConfiguring] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState<boolean>(
    () => readCookieConsent()?.analytics ?? true
  );
  const [marketingEnabled, setMarketingEnabled] = useState<boolean>(
    () => readCookieConsent()?.marketing ?? false
  );

  useEffect(() => {
    if (forceOpenSettings) {
      const existing = readCookieConsent();
      if (existing) {
        setAnalyticsEnabled(existing.analytics);
        setMarketingEnabled(existing.marketing);
      }
      setConfiguring(true);
    }
  }, [forceOpenSettings]);

  const isVisible = !hasStoredChoice || forceOpenSettings;

  const commit = (analytics: boolean, marketing: boolean) => {
    const saved = saveCookieConsent({ analytics, marketing });
    setAnalyticsEnabled(saved.analytics);
    setMarketingEnabled(saved.marketing);
    setHasStoredChoice(true);
    setConfiguring(false);
    onCloseSettings();
    onConsentSaved(saved);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          key="witt-cookie-consent-banner"
          data-cookie-banner="visible"
          data-cursor-theme="dark"
          role="dialog"
          aria-label={lang === 'es' ? 'Preferencias de cookies' : 'Cookie preferences'}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 28 }}
          transition={{ duration: 0.32, ease: WITT_EASE }}
          className="fixed bottom-3 sm:bottom-5 inset-x-3 sm:inset-x-6 z-[75] pointer-events-none"
        >
          <div className="max-w-[1120px] mx-auto pointer-events-auto rounded-2xl bg-[#111318]/95 backdrop-blur-md text-[#F5F6FA] border border-[#343A46] shadow-editorial-dark p-4 sm:p-6">
            {!configuring ? (
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6">
                <div className="flex items-start gap-3.5 max-w-[660px]">
                  <span className="w-9 h-9 rounded-xl bg-[#B7F000] text-[#111318] flex items-center justify-center shrink-0 mt-0.5 border border-[#111318]">
                    <Cookie className="w-4 h-4 stroke-[2.3]" />
                  </span>
                  <div className="space-y-1">
                    <div className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#B7F000]">
                      {lang === 'es' ? 'Uso de cookies' : 'Cookie Notice'}
                    </div>
                    <p className="text-xs sm:text-sm text-[#DCE0E7] leading-relaxed">
                      {lang === 'es' ? (
                        <>
                          Utilizamos cookies propias y de terceros para garantizar el funcionamiento
                          del sitio, analizar el tráfico (analítica) y medir campañas publicitarias.
                          Puedes aceptarlas, rechazar las no esenciales o configurarlas en nuestra{' '}
                        </>
                      ) : (
                        <>
                          We use first-party and third-party cookies for essential functionality,
                          traffic analytics, and advertising measurement. Manage your preferences or
                          read our{' '}
                        </>
                      )}
                      <a
                        href="#/politica-de-cookies"
                        onClick={(e) => {
                          e.preventDefault();
                          if (forceOpenSettings) onCloseSettings();
                          onNavigate('cookies');
                        }}
                        className="font-bold text-[#B7F000] underline underline-offset-2 hover:text-white transition-colors"
                      >
                        {lang === 'es' ? 'Política de Cookies' : 'Cookie Policy'}
                      </a>
                      .
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setConfiguring(true)}
                    data-cursor="pointer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/25 text-xs font-bold text-[#F5F6FA] hover:border-[#B7F000] hover:text-[#B7F000] transition-colors"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>{lang === 'es' ? 'Configurar' : 'Configure'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => commit(false, false)}
                    data-cursor="pointer"
                    className="px-4 py-2 rounded-full bg-[#343A46] text-[#F5F6FA] border border-white/15 text-xs font-bold hover:bg-[#252A34] transition-colors"
                  >
                    {lang === 'es' ? 'Rechazar no esenciales' : 'Reject non-essential'}
                  </button>

                  <button
                    type="button"
                    onClick={() => commit(true, true)}
                    data-cursor="pointer"
                    className="px-5 py-2 rounded-full bg-[#B7F000] text-[#111318] text-xs font-extrabold border border-[#111318] hover:brightness-95 transition-all"
                  >
                    {lang === 'es' ? 'Aceptar todas' : 'Accept all'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2.5">
                    <SlidersHorizontal className="w-4 h-4 text-[#B7F000]" />
                    <h3 className="font-display-witt text-base sm:text-lg font-extrabold text-[#FFFFFF]">
                      {lang === 'es' ? 'Configurar cookies por categoría' : 'Configure cookie preferences'}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (hasStoredChoice && forceOpenSettings) {
                        setConfiguring(false);
                        onCloseSettings();
                      } else {
                        setConfiguring(false);
                      }
                    }}
                    aria-label={lang === 'es' ? 'Cerrar configurador' : 'Close settings'}
                    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#C9CDD5] hover:text-[#111318] hover:bg-[#B7F000] hover:border-[#B7F000] transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {/* Essential */}
                  <div className="rounded-xl bg-[#1C2029] border border-white/10 p-3.5 flex flex-col justify-between gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#FFFFFF]">
                        {lang === 'es' ? 'Técnicas / Esenciales' : 'Essential / Technical'}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#B7F000]/20 text-[#B7F000] text-[10px] font-bold uppercase">
                        {lang === 'es' ? 'Siempre activas' : 'Always on'}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#C9CDD5] leading-snug">
                      {lang === 'es'
                        ? 'Necesarias para navegación, idioma y guardar tu elección.'
                        : 'Required for navigation, language, and saving your consent.'}
                    </p>
                  </div>

                  {/* Analytics */}
                  <div className="rounded-xl bg-[#1C2029] border border-white/10 p-3.5 flex flex-col justify-between gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#FFFFFF]">
                        {lang === 'es' ? 'Analítica (Google Analytics)' : 'Analytics (GA4)'}
                      </span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={analyticsEnabled}
                        aria-label={lang === 'es' ? 'Activar cookies de analítica' : 'Toggle analytics cookies'}
                        onClick={() => setAnalyticsEnabled((prev) => !prev)}
                        className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                          analyticsEnabled ? 'bg-[#B7F000] justify-end' : 'bg-[#343A46] justify-start'
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full bg-[#111318] shadow-sm block" />
                      </button>
                    </div>
                    <p className="text-[11px] text-[#C9CDD5] leading-snug">
                      {lang === 'es'
                        ? 'Estadísticas agregadas de visitas y rendimiento del sitio.'
                        : 'Aggregated visitor and site performance telemetry.'}
                    </p>
                  </div>

                  {/* Advertising / Pixels */}
                  <div className="rounded-xl bg-[#1C2029] border border-white/10 p-3.5 flex flex-col justify-between gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#FFFFFF]">
                        {lang === 'es' ? 'Publicidad y píxeles' : 'Advertising & pixels'}
                      </span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={marketingEnabled}
                        aria-label={lang === 'es' ? 'Activar cookies publicitarias' : 'Toggle advertising cookies'}
                        onClick={() => setMarketingEnabled((prev) => !prev)}
                        className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                          marketingEnabled ? 'bg-[#B7F000] justify-end' : 'bg-[#343A46] justify-start'
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full bg-[#111318] shadow-sm block" />
                      </button>
                    </div>
                    <p className="text-[11px] text-[#C9CDD5] leading-snug">
                      {lang === 'es'
                        ? 'Medición de campañas y atribución de conversiones.'
                        : 'Campaign measurement and conversion attribution.'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <a
                    href="#/politica-de-cookies"
                    onClick={(e) => {
                      e.preventDefault();
                      onCloseSettings();
                      setConfiguring(false);
                      onNavigate('cookies');
                    }}
                    className="text-xs font-bold text-[#B7F000] underline underline-offset-2 hover:text-white"
                  >
                    {lang === 'es' ? 'Leer Política de Cookies completa →' : 'Read full Cookie Policy →'}
                  </a>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => commit(false, false)}
                      className="px-4 py-2 rounded-full bg-[#343A46] text-[#F5F6FA] text-xs font-bold hover:bg-[#252A34]"
                    >
                      {lang === 'es' ? 'Rechazar no esenciales' : 'Reject non-essential'}
                    </button>
                    <button
                      type="button"
                      onClick={() => commit(analyticsEnabled, marketingEnabled)}
                      className="px-5 py-2 rounded-full bg-[#FFFFFF] text-[#111318] text-xs font-extrabold hover:bg-[#B7F000]"
                    >
                      {lang === 'es' ? 'Guardar preferencias' : 'Save preferences'}
                    </button>
                    <button
                      type="button"
                      onClick={() => commit(true, true)}
                      className="px-5 py-2 rounded-full bg-[#B7F000] text-[#111318] text-xs font-extrabold hover:brightness-95"
                    >
                      {lang === 'es' ? 'Aceptar todas' : 'Accept all'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
