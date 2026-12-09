import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { buildWhatsAppUrl, WITT_BRAND_CONFIG } from '../data/wittBrandData';
import { trackEvent } from '../lib/analytics';
import { Magnetic } from '../lib/motion';
import type { Lang, PageRoute } from '../types/wittBrand';
import { WittIsotipo, WittWordmark } from './WittLogo';

interface WittFooterProps {
  lang: Lang;
  onOpenTalk: () => void;
  onNavigate: (next: PageRoute) => void;
  onNavigateFaq: () => void;
  onOpenCookieSettings: () => void;
}

/**
 * Etapa 08: Commercial Conversion Footer.
 * - Headline: "HAGAMOS QUE LA TECNOLOGÍA TRABAJE PARA TU NEGOCIO."
 * - Differentiated dual CTAs: "Hablemos por WhatsApp" (direct corporate WA) vs "Enviar correo" (inquiry modal)
 * - Centralized corporate WhatsApp Business + info@wittdev.com (Alternativa B)
 * - Unified navigation "EXPLORA WITT" matching top navbar + FAQ
 * - Optional social links ("SÍGUENOS": Instagram, Facebook, LinkedIn, GitHub) + business hours + legal bar
 */
export function WittFooter({
  lang,
  onOpenTalk,
  onNavigate,
  onNavigateFaq,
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
  const corporateWaUrl = buildWhatsAppUrl(
    lang === 'es'
      ? 'Hola equipo witt, quiero conversar sobre una solución digital para mi negocio.'
      : 'Hi witt team, I would like to discuss a digital solution for my business.'
  );

  const verifiedSocials = [
    { label: 'Instagram', url: WITT_BRAND_CONFIG.social.instagram, Icon: Instagram },
    { label: 'Facebook', url: WITT_BRAND_CONFIG.social.facebook, Icon: Facebook },
    { label: 'LinkedIn', url: WITT_BRAND_CONFIG.social.linkedin, Icon: Linkedin },
    { label: 'GitHub', url: WITT_BRAND_CONFIG.social.github, Icon: Github },
  ].filter((item): item is { label: string; url: string; Icon: typeof Instagram } => Boolean(item.url));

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
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-8 sm:pb-14">
          {/* Left Commercial Hook & Differentiated Dual Buttons */}
          <div className="md:col-span-5 space-y-4 sm:space-y-6">
            <div className="flex items-center gap-3">
              <WittIsotipo variant="framed-graphite" size={34} />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#B7F000]">
                Whatever It Takes · wittdev.com
              </span>
            </div>

            <h2 className="font-display-witt text-3xl sm:text-5xl lg:text-[48px] font-extrabold uppercase text-[#FFFFFF] leading-[1.02] tracking-[-0.03em]">
              {lang === 'es' ? (
                <>
                  HAGAMOS QUE LA
                  <br />
                  TECNOLOGÍA TRABAJE
                  <br />
                  <span className="text-[#B7F000]">PARA TU NEGOCIO.</span>
                </>
              ) : (
                <>
                  LET&apos;S MAKE
                  <br />
                  TECHNOLOGY WORK
                  <br />
                  <span className="text-[#B7F000]">FOR YOUR BUSINESS.</span>
                </>
              )}
            </h2>

            {/* Two Distinct Conversion Actions */}
            <div className="flex flex-wrap gap-3">
              <Magnetic strength={6}>
                <a
                  href={corporateWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', {
                      contact: 'WITT Business',
                      source: 'footer_primary',
                    })
                  }
                  data-cursor="pointer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B7F000] text-[#111318] text-sm font-bold hover:brightness-95 transition-all"
                >
                  <MessageCircle className="w-4 h-4 stroke-[2.2]" />
                  <span>{lang === 'es' ? 'Hablemos por WhatsApp' : 'Chat on WhatsApp'}</span>
                </a>
              </Magnetic>

              <Magnetic strength={6}>
                <button
                  type="button"
                  onClick={onOpenTalk}
                  data-cursor="pointer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#343A46] text-[#F5F6FA] text-sm font-semibold border border-white/15 hover:bg-white hover:text-[#111318] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#B7F000]" />
                  <span>{lang === 'es' ? 'Enviar correo' : 'Send an email'}</span>
                </button>
              </Magnetic>
            </div>

            <p className="text-xs text-[#A7ADB8] pt-1">© 2026 witt — Whatever It Takes</p>
          </div>

          {/* Center Navigation: EXPLORA WITT (exact parity with navbar + FAQ) */}
          <div className="md:col-span-3 md:col-start-6 flex flex-col justify-between gap-5 sm:gap-8">
            <div className="space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#B7F000]">
                {lang === 'es' ? 'EXPLORA WITT' : 'EXPLORE WITT'}
              </div>
              <div className="flex flex-col items-start gap-2.5 text-sm sm:text-base font-bold text-[#F5F6FA]">
                <a
                  href="#/"
                  onClick={(e) => handleRouteClick('home', e)}
                  className="group inline-flex items-center justify-between w-full max-w-[230px] hover:text-[#B7F000] transition-colors"
                >
                  <span>{lang === 'es' ? 'Inicio' : 'Home'}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B7F000] opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
                <a
                  href="#/work"
                  onClick={(e) => handleRouteClick('work', e)}
                  className="group inline-flex items-center justify-between w-full max-w-[230px] hover:text-[#B7F000] transition-colors"
                >
                  <span>{lang === 'es' ? 'Soluciones' : 'Solutions'}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B7F000] opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
                <a
                  href="#/about"
                  onClick={(e) => handleRouteClick('about', e)}
                  className="group inline-flex items-center justify-between w-full max-w-[230px] hover:text-[#B7F000] transition-colors"
                >
                  <span>{lang === 'es' ? 'Nosotros' : 'About us'}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B7F000] opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
                <a
                  href="#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateFaq();
                  }}
                  className="group inline-flex items-center justify-between w-full max-w-[230px] hover:text-[#B7F000] transition-colors"
                >
                  <span>{lang === 'es' ? 'Preguntas frecuentes' : 'FAQ'}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B7F000] opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>

            <div className="hidden sm:block text-sm font-medium text-[#C9CDD5] leading-snug">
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

          {/* Right Column: Centralized Corporate Contact (Alternativa B) + Hours + Optional Socials */}
          <div className="md:col-span-4 flex flex-col justify-between gap-5 sm:gap-7">
            <div className="rounded-2xl bg-[#1C2029] border border-white/10 p-5 space-y-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#B7F000]">
                {lang === 'es' ? 'HABLEMOS' : "LET'S TALK"}
              </div>

              <a
                href={corporateWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', {
                    contact: 'WITT Business',
                    source: 'footer_centralized_card',
                  })
                }
                className="group flex items-start justify-between gap-3 pb-3 border-b border-white/10 hover:text-[#B7F000] transition-colors"
              >
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-[#B7F000] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-extrabold text-[#FFFFFF] group-hover:text-[#B7F000]">
                      WhatsApp Business
                    </div>
                    <div className="text-xs text-[#C9CDD5]">
                      {lang === 'es'
                        ? `Atención comercial WITT · ${WITT_BRAND_CONFIG.whatsappDisplay}`
                        : `WITT Commercial Desk · ${WITT_BRAND_CONFIG.whatsappDisplay}`}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#B7F000] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={`mailto:${WITT_BRAND_CONFIG.email}`}
                className="group flex items-start gap-3 hover:text-[#B7F000] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#B7F000] mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-extrabold text-[#FFFFFF] group-hover:text-[#B7F000]">
                    {WITT_BRAND_CONFIG.email}
                  </div>
                  <div className="text-xs text-[#C9CDD5]">
                    {lang === 'es' ? 'Correo corporativo' : 'Corporate email'}
                  </div>
                </div>
              </a>
            </div>

            {verifiedSocials.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#B7F000]">
                  {lang === 'es' ? 'SÍGUENOS' : 'FOLLOW US'}
                </div>
                <div className="flex flex-wrap gap-3">
                  {verifiedSocials.map(({ label, url, Icon }) => (
                    <a
                      key={label}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1C2029] border border-white/15 text-xs font-semibold text-[#F5F6FA] hover:border-[#B7F000] hover:text-[#B7F000] transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{label}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="text-xs sm:text-sm font-medium text-[#F5F6FA]/90 leading-snug">
              {WITT_BRAND_CONFIG.location[lang]}
              <br />
              <span className="text-[11px] sm:text-xs text-[#B7F000] tabular-nums">
                {hours.label} · {hours.value}
              </span>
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
