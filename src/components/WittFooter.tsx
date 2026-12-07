import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  WITT_BRAND_CONFIG,
  WITT_WHATSAPP_CONTACTS,
} from '../data/wittBrandData';
import { trackEvent } from '../lib/analytics';
import { Magnetic } from '../lib/motion';
import type { Lang, PageRoute } from '../types/wittBrand';
import { WittIsotipo, WittWordmark } from './WittLogo';

interface WittFooterProps {
  lang: Lang;
  onOpenTalk: () => void;
  onNavigate: (next: PageRoute) => void;
  onOpenCookieSettings: () => void;
}

/**
 * Animation #11: Rising Giant Wordmark Closing Footer (01:25–01:30, 01:55–02:02, 02:50–02:55).
 * Bold closing band + 4 real founder WhatsApp channels + legal links + rising oversized witt wordmark.
 */
export function WittFooter({
  lang,
  onOpenTalk,
  onNavigate,
  onOpenCookieSettings,
}: WittFooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.6,
  });
  const wordmarkY = useTransform(smoothProgress, [0.15, 0.95], [96, 0]);
  const wordmarkScale = useTransform(smoothProgress, [0.15, 0.95], [0.95, 1]);

  const hours = WITT_BRAND_CONFIG.hours[lang];
  const waUrl = buildWhatsAppUrl(
    lang === 'es'
      ? 'Hola witt, vi wittdev.com y quiero conversar sobre cómo digitalizar o automatizar mi negocio.'
      : 'Hi witt, I visited wittdev.com and would like to discuss digital tools or automation for my business.'
  );

  const verifiedSocials = [
    { label: 'Instagram', url: WITT_BRAND_CONFIG.social.instagram },
    { label: 'LinkedIn', url: WITT_BRAND_CONFIG.social.linkedin },
    { label: 'Facebook', url: WITT_BRAND_CONFIG.social.facebook },
  ].filter((item): item is { label: string; url: string } => Boolean(item.url));

  const handleRouteClick = (next: PageRoute, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(next);
  };

  return (
    <footer
      ref={footerRef}
      data-cursor-theme="dark"
      className="relative bg-[#111318] text-[#F5F6FA] pt-10 sm:pt-20 pb-6 sm:pb-8 overflow-hidden"
    >
      {/* Dynamic Digital diagonal Graphite panel + Acid Green lower wedge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-26%] top-0 w-[55%] h-full bg-[#343A46]/75"
        style={{ transform: 'skew(-25deg)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[35%] h-4 bg-[#B7F000]"
        style={{ transform: 'skew(-35deg) translateX(-12px)' }}
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-10 pb-8 sm:pb-14">
          {/* Left Hook & Primary WhatsApp / Modal CTAs */}
          <div className="md:col-span-5 space-y-4 sm:space-y-6">
            <div className="flex items-center gap-3">
              <WittIsotipo variant="framed-graphite" size={34} />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#B7F000]">
                Whatever It Takes · wittdev.com
              </span>
            </div>

            <h2 className="font-display-witt text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-[#FFFFFF] leading-[1.02] tracking-[-0.03em]">
              {lang === 'es' ? (
                <>
                  Bueno, ya fue
                  <br />
                  suficiente
                  <br />
                  sitio web
                </>
              ) : (
                <>
                  Okay, that&apos;s
                  <br />
                  enough
                  <br />
                  website
                </>
              )}
            </h2>

            <div className="flex flex-wrap gap-3">
              <Magnetic strength={6}>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', {
                      contact: 'Majo Iriarte',
                      source: 'footer_primary',
                    })
                  }
                  data-cursor="pointer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B7F000] text-[#111318] text-sm font-bold hover:brightness-95 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </Magnetic>

              <Magnetic strength={6}>
                <button
                  type="button"
                  onClick={onOpenTalk}
                  data-cursor="pointer"
                  className="group inline-flex items-center gap-2.5 pl-5 pr-1.5 py-1.5 rounded-full bg-[#343A46] text-[#F5F6FA] text-sm font-semibold border border-white/15 hover:bg-white hover:text-[#111318] transition-colors"
                >
                  <span>{lang === 'es' ? 'Hablemos' : "Let's Talk"}</span>
                  <span className="relative overflow-hidden w-8 h-8 rounded-full bg-[#B7F000] text-[#111318] flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-4 group-hover:-translate-y-4" />
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5] absolute -translate-x-4 translate-y-4 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
                  </span>
                </button>
              </Magnetic>
            </div>

            <div className="pt-3 space-y-1">
              <div className="text-xs uppercase tracking-wider text-[#C9CDD5]">
                {lang === 'es' ? 'Escríbenos' : 'Email us'}
              </div>
              <a
                href={`mailto:${WITT_BRAND_CONFIG.email}`}
                className="text-base sm:text-lg font-bold text-[#FFFFFF] hover:text-[#B7F000] transition-colors block"
              >
                {WITT_BRAND_CONFIG.email}
              </a>
              <p className="text-xs text-[#A7ADB8] pt-1">© 2026 witt — Whatever It Takes</p>
            </div>
          </div>

          {/* Compact 2-Column Wrapper on Mobile -> preserved 12-Col spans on Desktop */}
          <div className="grid grid-cols-2 gap-5 md:contents">
            {/* Center Navigation */}
            <div className="md:col-span-3 md:col-start-6 flex flex-col justify-between gap-5 sm:gap-8">
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#B7F000]">
                  {lang === 'es' ? 'Páginas' : 'Main Menu'}
                </div>
                <div className="flex flex-col items-start gap-2 text-sm sm:text-lg font-bold text-[#F5F6FA]">
                  <a
                    href="#/"
                    onClick={(e) => handleRouteClick('home', e)}
                    className="group inline-flex items-center gap-1.5 hover:text-[#B7F000] transition-colors"
                  >
                    <span>{lang === 'es' ? 'Inicio' : 'Home'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#B7F000]" />
                  </a>
                  <a
                    href="#/work"
                    onClick={(e) => handleRouteClick('work', e)}
                    className="group inline-flex items-center gap-1.5 hover:text-[#B7F000] transition-colors"
                  >
                    <span>{lang === 'es' ? 'Soluciones y Pilares' : 'Solutions & Pillars'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#B7F000]" />
                  </a>
                  <a
                    href="#/about"
                    onClick={(e) => handleRouteClick('about', e)}
                    className="group inline-flex items-center gap-1.5 hover:text-[#B7F000] transition-colors"
                  >
                    <span>{lang === 'es' ? 'Sobre witt y el Equipo' : 'About us & Team'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#B7F000]" />
                  </a>
                </div>
              </div>

              <div className="hidden sm:block text-sm sm:text-base font-medium text-[#C9CDD5] leading-snug">
                {lang === 'es' ? (
                  <>
                    Soluciones digitales prácticas,
                    <br />
                    con la capacitación necesaria para aprovecharlas.
                  </>
                ) : (
                  <>
                    Practical digital solutions,
                    <br />
                    with the training needed to own them.
                  </>
                )}
              </div>
            </div>

            {/* Far-Right Direct Founder WhatsApp Channels & Verified Socials */}
            <div className="md:col-span-4 flex flex-col justify-between gap-5 sm:gap-8">
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#B7F000]">
                  {lang === 'es' ? 'WhatsApp Directo' : 'Direct WhatsApp'}
                </div>
                <ul className="space-y-2 text-xs sm:text-base font-bold text-[#F5F6FA]">
                  {WITT_WHATSAPP_CONTACTS.map((contact) => (
                    <li key={contact.id}>
                      <a
                        href={buildWhatsAppUrl(
                          lang === 'es'
                            ? `Hola ${contact.name.split(' ')[0]}, vi wittdev.com y quiero conversar sobre una solución digital.`
                            : `Hi ${contact.name.split(' ')[0]}, I visited wittdev.com and would like to inquire about a digital solution.`,
                          contact.digits
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('whatsapp_click', {
                            contact: contact.name,
                            source: 'footer_directory',
                          })
                        }
                        className="group flex flex-col sm:flex-row sm:items-center sm:justify-between w-full max-w-[300px] hover:text-[#B7F000] transition-colors"
                      >
                        <span>{contact.name}</span>
                        <span className="inline-flex items-center gap-1 text-[11px] sm:text-sm text-[#C9CDD5] group-hover:text-[#B7F000] tabular-nums">
                          {contact.display}
                          <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                {verifiedSocials.length > 0 && (
                  <div className="pt-3 flex flex-wrap gap-3 text-sm font-bold">
                    {verifiedSocials.map((soc) => (
                      <a
                        key={soc.label}
                        href={soc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#B7F000] transition-colors"
                      >
                        <span>{soc.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="text-xs sm:text-sm font-medium text-[#F5F6FA]/90 leading-snug">
                {WITT_BRAND_CONFIG.location[lang]}
                <br />
                <span className="text-[11px] sm:text-xs text-[#B7F000] tabular-nums">
                  {hours.label} · {hours.value}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Organized Accessible Legal Bar */}
        <div className="py-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-extrabold uppercase tracking-[0.14em] text-[#B7F000]">
              Legal
            </span>
            <nav aria-label={lang === 'es' ? 'Enlaces legales' : 'Legal links'} className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href="#/politica-de-privacidad"
                onClick={(e) => handleRouteClick('privacy', e)}
                className="font-semibold text-[#C9CDD5] hover:text-[#B7F000] transition-colors"
              >
                {lang === 'es' ? 'Política de Privacidad' : 'Privacy Policy'}
              </a>
              <a
                href="#/politica-de-cookies"
                onClick={(e) => handleRouteClick('cookies', e)}
                className="font-semibold text-[#C9CDD5] hover:text-[#B7F000] transition-colors"
              >
                {lang === 'es' ? 'Política de Cookies' : 'Cookie Policy'}
              </a>
              <a
                href="#/terminos-y-condiciones"
                onClick={(e) => handleRouteClick('terms', e)}
                className="font-semibold text-[#C9CDD5] hover:text-[#B7F000] transition-colors"
              >
                {lang === 'es' ? 'Términos y Condiciones' : 'Terms & Conditions'}
              </a>
            </nav>
          </div>

          <button
            type="button"
            onClick={onOpenCookieSettings}
            className="self-start sm:self-auto px-3.5 py-1.5 rounded-full border border-white/20 text-xs font-bold text-[#F5F6FA] hover:border-[#B7F000] hover:text-[#B7F000] transition-colors"
          >
            {lang === 'es' ? 'Preferencias de cookies' : 'Cookie preferences'}
          </button>
        </div>

        {/* Monumental Rising Full-Width Official Vector Wordmark ("witt.") */}
        <div className="pt-3 sm:pt-4 border-t border-white/10 overflow-hidden">
          <motion.div style={{ y: wordmarkY, scale: wordmarkScale }} className="will-change-transform">
            <WittWordmark variant="dark" className="w-full max-w-[260px] sm:max-w-[1180px] h-auto mx-auto" />
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
