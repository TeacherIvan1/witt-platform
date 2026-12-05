import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Lang } from '../types/wittBrand';
import { WITT_BRAND_CONFIG } from '../data/wittBrandData';
import { WittWordmark } from './WittLogo';

interface WittNavbarProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  onOpenTalk: () => void;
}

export function WittNavbar({ lang, onToggleLang, onOpenTalk }: WittNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems =
    lang === 'es'
      ? [
          { href: '#nosotros', label: 'Nosotros' },
          { href: '#soluciones', label: 'Soluciones' },
          { href: '#sectores', label: 'Sectores' },
          { href: '#faq', label: 'FAQ' },
        ]
      : [
          { href: '#nosotros', label: 'About' },
          { href: '#soluciones', label: 'Solutions' },
          { href: '#sectores', label: 'Sectors' },
          { href: '#faq', label: 'FAQ' },
        ];

  const hours = WITT_BRAND_CONFIG.hours[lang];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 pointer-events-none px-4 sm:px-7 pt-4 sm:pt-5">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2 sm:gap-3">
        {/* Left Navigation Pills preserving two26.studio/about rhythm */}
        <nav
          aria-label={lang === 'es' ? 'Navegación principal' : 'Primary navigation'}
          className="pointer-events-auto hidden md:flex items-center gap-1.5"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-4 py-2 rounded-full text-sm font-semibold bg-white/95 text-[#343A46] border border-[#DCE0E7] hover:bg-[#343A46] hover:text-[#F5F6FA] hover:border-[#343A46] transition-all duration-200 shadow-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={lang === 'es' ? 'Abrir menú' : 'Toggle menu'}
          className="pointer-events-auto md:hidden w-10 h-10 rounded-full bg-white border border-[#DCE0E7] shadow-sm flex items-center justify-center text-[#343A46]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Centered Official witt Wordmark (never stretched/replaced) */}
        <a
          href="#inicio"
          aria-label="witt — Inicio"
          className="pointer-events-auto inline-flex items-center px-4 py-2 rounded-full bg-[#F5F6FA]/95 backdrop-blur-md border border-[#DCE0E7] shadow-sm hover:border-[#343A46] transition-colors"
        >
          <WittWordmark variant="primary" className="h-5 sm:h-6 w-auto" />
        </a>

        {/* Right Controls: ES/EN Switch + Hours + Let's Talk / Hablemos Pill */}
        <div className="pointer-events-auto flex items-center gap-2.5 sm:gap-3">
          <div
            role="group"
            aria-label="Language"
            className="hidden sm:inline-flex items-center rounded-full bg-white/95 border border-[#DCE0E7] p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => onToggleLang('es')}
              className={`px-2.5 py-1 rounded-full transition-colors ${
                lang === 'es'
                  ? 'bg-[#343A46] text-[#F5F6FA]'
                  : 'text-[#69707E] hover:text-[#343A46]'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2.5 py-1 rounded-full transition-colors ${
                lang === 'en'
                  ? 'bg-[#343A46] text-[#F5F6FA]'
                  : 'text-[#69707E] hover:text-[#343A46]'
              }`}
            >
              EN
            </button>
          </div>

          <div className="hidden lg:flex flex-col text-right text-[12px] leading-tight font-semibold text-[#343A46] bg-[#F5F6FA]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#DCE0E7]">
            <span>{hours.label}</span>
            <span className="tabular-nums text-[#69707E]">{hours.value}</span>
          </div>

          <button
            type="button"
            onClick={onOpenTalk}
            className="group inline-flex items-center gap-2 sm:gap-3 pl-3.5 sm:pl-5 pr-1 sm:pr-1.5 py-1 sm:py-1.5 rounded-full bg-[#111318] text-[#F5F6FA] text-xs sm:text-sm font-semibold hover:bg-[#343A46] transition-colors shadow-md shrink-0"
          >
            <span>{lang === 'es' ? 'Hablemos' : "Let's Talk"}</span>
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#B7F000] text-[#111318] flex items-center justify-center transition-transform duration-200 group-hover:rotate-45">
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="pointer-events-auto md:hidden mt-3 bg-white border border-[#DCE0E7] rounded-2xl p-4 shadow-editorial space-y-2"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2.5 rounded-xl font-semibold text-sm text-[#343A46] bg-[#F5F6FA] hover:bg-[#B7F000] hover:text-[#111318] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 border-t border-[#DCE0E7] flex items-center justify-between text-xs text-[#69707E] px-1">
              <span>
                {hours.label} · {hours.value}
              </span>
              <div className="inline-flex rounded-full border border-[#DCE0E7] p-0.5">
                <button
                  type="button"
                  onClick={() => onToggleLang('es')}
                  className={`px-2 py-0.5 rounded-full font-semibold ${
                    lang === 'es' ? 'bg-[#343A46] text-white' : 'text-[#69707E]'
                  }`}
                >
                  ES
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLang('en')}
                  className={`px-2 py-0.5 rounded-full font-semibold ${
                    lang === 'en' ? 'bg-[#343A46] text-white' : 'text-[#69707E]'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
