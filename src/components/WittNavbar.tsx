import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Lang, PageRoute } from '../types/wittBrand';
import { WITT_BRAND_CONFIG } from '../data/wittBrandData';
import { WITT_EASE, Magnetic } from '../lib/motion';
import { WittWordmark } from './WittLogo';

interface WittNavbarProps {
  route: PageRoute;
  onNavigate: (next: PageRoute) => void;
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  onOpenTalk: () => void;
}

/**
 * Animation #2: Magnetic Top Navbar & Pill Transitions.
 * Clean route pills (Home / Work / About us), centered clickable witt. wordmark,
 * ES/EN switch, schedule indicator, and arrow-sliding Hablemos pill CTA.
 */
export function WittNavbar({
  route,
  onNavigate,
  lang,
  onToggleLang,
  onOpenTalk,
}: WittNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: PageRoute; href: string; label: string }[] =
    lang === 'es'
      ? [
          { id: 'home', href: '#/', label: 'Inicio' },
          { id: 'work', href: '#/work', label: 'Soluciones' },
          { id: 'about', href: '#/about', label: 'Nosotros' },
        ]
      : [
          { id: 'home', href: '#/', label: 'Home' },
          { id: 'work', href: '#/work', label: 'Solutions' },
          { id: 'about', href: '#/about', label: 'About us' },
        ];

  const hours = WITT_BRAND_CONFIG.hours[lang];

  const handleNavClick = (id: PageRoute, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 pointer-events-none px-3 sm:px-7 pt-3 sm:pt-5">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-1.5 sm:gap-3">
        {/* Left Navigation Pills */}
        <nav
          aria-label={lang === 'es' ? 'Navegación principal' : 'Primary navigation'}
          data-cursor-theme="light"
          className="pointer-events-auto hidden md:flex items-center gap-1.5"
        >
          {navItems.map((item) => {
            const active = route === item.id;
            return (
              <Magnetic key={item.id} strength={5}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(item.id, e)}
                  data-cursor="pointer"
                  className={`relative px-4 py-2 rounded-full text-sm font-semibold border transition-colors duration-200 inline-flex items-center gap-1.5 overflow-hidden shadow-sm ${
                    active
                      ? 'text-[#F5F6FA] border-[#343A46]'
                      : 'bg-white/95 text-[#343A46] border-[#DCE0E7] hover:bg-[#343A46] hover:text-[#F5F6FA] hover:border-[#343A46]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="witt-active-nav-pill"
                      transition={{ duration: 0.35, ease: WITT_EASE }}
                      className="absolute inset-0 bg-[#343A46] rounded-full -z-0"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                  {active && (
                    <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-[#B7F000]" />
                  )}
                </a>
              </Magnetic>
            );
          })}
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

        {/* Centered Official witt Wordmark -> navigates Home */}
        <Magnetic strength={4}>
          <a
            href="#/"
            onClick={(e) => handleNavClick('home', e)}
            data-cursor="pointer"
            data-cursor-theme="light"
            aria-label="witt — Inicio"
            className="pointer-events-auto inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#F5F6FA]/95 backdrop-blur-md border border-[#DCE0E7] shadow-sm hover:border-[#343A46] hover:bg-white transition-all duration-200"
          >
            <WittWordmark variant="primary" className="h-4 sm:h-6 w-auto" />
          </a>
        </Magnetic>

        {/* Right Controls: ES/EN Switch + Hours + Magnetic Hablemos Pill */}
        <div
          data-cursor-theme="light"
          className="pointer-events-auto flex items-center gap-1.5 sm:gap-3"
        >
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-full bg-white/95 border border-[#DCE0E7] p-0.5 text-[11px] sm:text-xs font-semibold shadow-sm"
          >
            <button
              type="button"
              onClick={() => onToggleLang('es')}
              className={`px-2 sm:px-2.5 py-1 rounded-full transition-colors ${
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
              className={`px-2 sm:px-2.5 py-1 rounded-full transition-colors ${
                lang === 'en'
                  ? 'bg-[#343A46] text-[#F5F6FA]'
                  : 'text-[#69707E] hover:text-[#343A46]'
              }`}
            >
              EN
            </button>
          </div>

          <div className="hidden lg:flex flex-col text-right text-[12px] leading-tight font-semibold text-[#343A46] bg-[#F5F6FA]/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#DCE0E7]">
            <span>{hours.label}</span>
            <span className="tabular-nums text-[#69707E]">{hours.value}</span>
          </div>

          <Magnetic strength={6}>
            <button
              type="button"
              onClick={onOpenTalk}
              data-cursor="pointer"
              className="group inline-flex items-center gap-2 sm:gap-3 pl-3.5 sm:pl-5 pr-1 sm:pr-1.5 py-1 sm:py-1.5 rounded-full bg-[#111318] text-[#F5F6FA] text-xs sm:text-sm font-semibold hover:bg-[#343A46] transition-colors shadow-md shrink-0"
            >
              <span>{lang === 'es' ? 'Hablemos' : "Let's Talk"}</span>
              <span className="relative overflow-hidden w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#B7F000] text-[#111318] flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-4 group-hover:-translate-y-4" />
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5] absolute -translate-x-4 translate-y-4 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
              </span>
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: WITT_EASE }}
            className="pointer-events-auto md:hidden mt-3 bg-white border border-[#DCE0E7] rounded-2xl p-4 shadow-editorial space-y-2"
          >
            {navItems.map((item) => {
              const active = route === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(item.id, e)}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
                    active
                      ? 'bg-[#343A46] text-[#F5F6FA]'
                      : 'text-[#343A46] bg-[#F5F6FA] hover:bg-[#B7F000] hover:text-[#111318]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="w-2 h-2 rounded-full bg-[#B7F000]" />}
                </a>
              );
            })}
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
