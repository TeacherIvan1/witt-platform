import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, WITT_BRAND_CONFIG } from '../data/wittBrandData';
import type { Lang } from '../types/wittBrand';
import { WittIsotipo, WittWordmark } from './WittLogo';

interface WittFooterProps {
  lang: Lang;
  onOpenTalk: () => void;
}

export function WittFooter({ lang, onOpenTalk }: WittFooterProps) {
  const hours = WITT_BRAND_CONFIG.hours[lang];
  const waUrl = buildWhatsAppUrl(
    lang === 'es'
      ? 'Hola witt, quiero conversar sobre cómo digitalizar o automatizar mi negocio.'
      : 'Hi witt, I would like to discuss digital tools or automation for my business.'
  );

  return (
    <footer className="relative bg-[#111318] text-[#F5F6FA] pt-16 sm:pt-24 pb-8 overflow-hidden">
      {/* Dynamic Digital diagonal Graphite panel + Acid Green lower wedge echoing Manual de Marca Cover */}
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
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 sm:pb-16">
          {/* Left Hook & Primary WhatsApp / Modal CTAs */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <WittIsotipo variant="framed-graphite" size={40} />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#B7F000]">
                Whatever It Takes
              </span>
            </div>

            <h2 className="font-display-witt text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#FFFFFF] leading-[1.02] tracking-[-0.03em]">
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
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B7F000] text-[#111318] text-sm font-bold hover:brightness-95 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onOpenTalk}
                className="group inline-flex items-center gap-2.5 pl-5 pr-1.5 py-1.5 rounded-full bg-[#343A46] text-[#F5F6FA] text-sm font-semibold border border-white/15 hover:bg-white hover:text-[#111318] transition-colors"
              >
                <span>{lang === 'es' ? 'Hablemos' : "Let's Talk"}</span>
                <span className="w-8 h-8 rounded-full bg-[#B7F000] text-[#111318] flex items-center justify-center transition-transform duration-200 group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </span>
              </button>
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
              <p className="text-xs text-[#A7ADB8] pt-1">
                © 2026 witt — Whatever It Takes
              </p>
            </div>
          </div>

          {/* Center Navigation */}
          <div className="md:col-span-4 md:col-start-7 flex flex-col justify-between gap-8">
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#B7F000]">
                {lang === 'es' ? 'Secciones' : 'Navigation'}
              </div>
              <div className="flex flex-col items-start gap-2 text-lg font-bold text-[#F5F6FA]">
                <a href="#nosotros" className="hover:text-[#B7F000] transition-colors">
                  {lang === 'es' ? 'Nosotros' : 'About'}
                </a>
                <a href="#soluciones" className="hover:text-[#B7F000] transition-colors">
                  {lang === 'es' ? 'Desarrollar · Implementar · Capacitar' : 'Develop · Implement · Train'}
                </a>
                <a href="#sectores" className="hover:text-[#B7F000] transition-colors">
                  {lang === 'es' ? 'Sectores' : 'Sectors'}
                </a>
                <a href="#capacidades" className="hover:text-[#B7F000] transition-colors">
                  {lang === 'es' ? 'Capacidades y FAQ' : 'Capabilities & FAQ'}
                </a>
              </div>
            </div>

            <div className="text-sm sm:text-base font-medium text-[#C9CDD5] leading-snug">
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

          {/* Far-Right Channels & Schedule */}
          <div className="md:col-span-2 flex flex-col justify-between gap-8">
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#B7F000]">
                {lang === 'es' ? 'Canales' : 'Channels'}
              </div>
              <ul className="space-y-2 text-lg font-bold text-[#F5F6FA]">
                <li>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#B7F000] transition-colors"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenTalk}
                    className="inline-flex items-center gap-1 hover:text-[#B7F000] transition-colors"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenTalk}
                    className="inline-flex items-center gap-1 hover:text-[#B7F000] transition-colors"
                  >
                    <span>Facebook</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenTalk}
                    className="inline-flex items-center gap-1 hover:text-[#B7F000] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </li>
              </ul>
            </div>

            <div className="text-sm font-medium text-[#F5F6FA]/90 leading-snug">
              {WITT_BRAND_CONFIG.location[lang]}
              <br />
              <span className="text-xs text-[#B7F000] tabular-nums">
                {hours.label} · {hours.value}
              </span>
            </div>
          </div>
        </div>

        {/* Monumental Full-Width Official Vector Wordmark ("witt.") */}
        <div className="pt-4 border-t border-white/10">
          <WittWordmark variant="dark" className="w-full max-w-[1180px] h-auto mx-auto" />
        </div>
      </div>
    </footer>
  );
}
