import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { PageRoute } from '../types/witt';
import { WITT_BRAND } from '../data/wittData';
import { SparkKnotEmblem, WittWordmark } from './WittBrandMarks';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenTalk: () => void;
}

export function Navbar({ currentPage, onNavigate, onOpenTalk }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 pointer-events-none px-4 sm:px-7 pt-4 sm:pt-5">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2 sm:gap-3">
        {/* Left Navigation Pills */}
        <nav
          aria-label="Navegación principal"
          className="pointer-events-auto hidden md:flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() => handleNav('work')}
            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-200 border-[1.5px] ${
              currentPage === 'work'
                ? 'bg-[#141413] text-[#F6F4EE] border-[#141413] shadow-ink'
                : 'bg-[#F6F4EE]/95 text-[#141413] border-[#141413] hover:bg-[#C8F53B]'
            }`}
          >
            Proyectos
          </button>
          <button
            type="button"
            onClick={() => handleNav('about')}
            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-200 border-[1.5px] ${
              currentPage === 'about'
                ? 'bg-[#141413] text-[#F6F4EE] border-[#141413] shadow-ink'
                : 'bg-[#F6F4EE]/95 text-[#141413] border-[#141413] hover:bg-[#C8F53B]'
            }`}
          >
            Nosotros
          </button>
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-200 border-[1.5px] ${
              currentPage === 'home'
                ? 'bg-[#141413] text-[#F6F4EE] border-[#141413] shadow-ink'
                : 'bg-[#F6F4EE]/95 text-[#141413] border-[#141413] hover:bg-[#C8F53B]'
            }`}
          >
            SaaS y Crecimiento
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Abrir menú de navegación"
          className="pointer-events-auto md:hidden w-10 h-10 rounded-full bg-[#F6F4EE] border-[1.5px] border-[#141413] shadow-ink flex items-center justify-center text-[#141413]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Centered Official Option 2 Brand Lockup: Spark-Knot + witt */}
        <button
          type="button"
          onClick={() => handleNav('about')}
          aria-label="Inicio de witt"
          className="pointer-events-auto inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F6F4EE]/95 backdrop-blur-md border-[1.5px] border-[#141413] shadow-ink hover:-translate-y-0.5 transition-transform"
        >
          <SparkKnotEmblem size={26} />
          <WittWordmark variant="chalk" className="h-5 sm:h-6 w-auto" />
        </button>

        {/* Right Hours + Hablemos CTA Pill */}
        <div className="pointer-events-auto flex items-center gap-3.5">
          <div className="hidden lg:flex flex-col text-right text-[12px] leading-tight font-bold text-[#141413] bg-[#F6F4EE]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#D4CFC3]">
            <span>{WITT_BRAND.hoursLabel}</span>
            <span className="font-mono tabular-nums text-[#4B4A45]">{WITT_BRAND.hoursValue}</span>
          </div>

          <button
            type="button"
            onClick={onOpenTalk}
            className="group inline-flex items-center gap-2 sm:gap-3 pl-3.5 sm:pl-5 pr-1 sm:pr-1.5 py-1 sm:py-1.5 rounded-full bg-[#1A4BFF] text-[#F6F4EE] text-xs sm:text-sm font-bold border-[1.5px] border-[#141413] shadow-ink hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all shrink-0"
          >
            <span>Hablemos</span>
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#C8F53B] text-[#141413] border border-[#141413] flex items-center justify-center transition-transform duration-200 group-hover:rotate-45">
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="pointer-events-auto md:hidden mt-3 bg-[#F6F4EE] border-2 border-[#141413] rounded-2xl p-4 shadow-ink-lg space-y-2"
          >
            {(
              [
                { id: 'about', label: 'Nosotros (El Estudio)' },
                { id: 'work', label: 'Proyectos y Casos' },
                { id: 'home', label: 'Plataforma SaaS y Crecimiento' },
              ] as { id: PageRoute; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl font-bold text-sm border-[1.5px] transition-colors ${
                  currentPage === item.id
                    ? 'bg-[#1A4BFF] text-[#F6F4EE] border-[#141413]'
                    : 'bg-white text-[#141413] border-[#D4CFC3]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-[#D4CFC3] flex items-center justify-between text-xs text-[#4B4A45] px-2">
              <span>{WITT_BRAND.hoursLabel}</span>
              <span className="font-mono tabular-nums">{WITT_BRAND.hoursValue}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
