import { ArrowUpRight } from 'lucide-react';
import type { PageRoute } from '../types/witt';
import { WITT_BRAND } from '../data/wittData';
import { SparkKnotEmblem } from './WittBrandMarks';

interface ClosingFooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenTalk: () => void;
}

export function ClosingFooter({ onNavigate, onOpenTalk }: ClosingFooterProps) {
  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#141413] text-[#F6F4EE] pt-16 sm:pt-24 pb-4 overflow-hidden border-t-2 border-[#141413]">
      {/* Subtle Electric Cobalt decorative swirling ribbon watermark behind footer */}
      <svg
        viewBox="0 0 1440 620"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
      >
        <path
          d="M120 40 C380 280, 620 40, 820 210 C1020 380, 1280 90, 1420 260 C1520 380, 1180 540, 920 420 C680 310, 440 530, 160 440"
          stroke="#1A4BFF"
          strokeWidth="62"
          strokeLinecap="round"
        />
      </svg>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 sm:pb-16">
          {/* Left Hook & Email */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <SparkKnotEmblem size={42} />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#C8F53B]">
                witt · sin excusas
              </span>
            </div>

            <h2 className="font-display-witt text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#F6F4EE] leading-[1.0] tracking-[-0.03em]">
              Bueno, ya fue
              <br />
              suficiente
              <br />
              sitio web
            </h2>

            <div>
              <button
                type="button"
                onClick={onOpenTalk}
                className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-[#1A4BFF] text-[#F6F4EE] text-sm font-bold border border-[#F6F4EE]/25 hover:bg-[#2A59FF] transition-colors"
              >
                <span>Hablemos</span>
                <span className="w-8 h-8 rounded-full bg-[#C8F53B] text-[#141413] flex items-center justify-center transition-transform duration-200 group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </span>
              </button>
            </div>

            <div className="pt-4 space-y-1">
              <div className="text-xs font-mono text-[#F6F4EE]/65 uppercase">Escríbenos</div>
              <a
                href={`mailto:${WITT_BRAND.email}`}
                className="text-base sm:text-lg font-bold text-[#F6F4EE] hover:text-[#C8F53B] transition-colors block"
              >
                {WITT_BRAND.email}
              </a>
              <p className="text-xs text-[#F6F4EE]/65 pt-1">{WITT_BRAND.copyright}</p>
            </div>
          </div>

          {/* Center-Right Main Menu */}
          <div className="md:col-span-4 md:col-start-7 flex flex-col justify-between gap-8">
            <div className="space-y-2.5">
              <div className="text-xs font-mono uppercase text-[#C8F53B]">Menú principal</div>
              <div className="flex flex-col items-start gap-2 text-lg font-bold text-[#F6F4EE]">
                <button
                  type="button"
                  onClick={() => handleNav('work')}
                  className="hover:text-[#C8F53B] transition-colors"
                >
                  Proyectos
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('about')}
                  className="hover:text-[#C8F53B] transition-colors"
                >
                  Nosotros
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('home')}
                  className="hover:text-[#C8F53B] transition-colors"
                >
                  SaaS y Crecimiento
                </button>
              </div>
            </div>

            <div className="text-sm sm:text-base font-medium text-[#F6F4EE]/85 leading-snug">
              Hecho por personas reales.
              <br />
              Diseñado para destrabar y escalar.
            </div>
          </div>

          {/* Far-Right Socials & Location */}
          <div className="md:col-span-2 flex flex-col justify-between gap-8">
            <div className="space-y-2.5">
              <div className="text-xs font-mono uppercase text-[#C8F53B]">Conectar</div>
              <ul className="space-y-2 text-lg font-bold text-[#F6F4EE]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenTalk}
                    className="inline-flex items-center gap-1 hover:text-[#C8F53B] transition-colors"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenTalk}
                    className="inline-flex items-center gap-1 hover:text-[#C8F53B] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenTalk}
                    className="inline-flex items-center gap-1 hover:text-[#C8F53B] transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </li>
              </ul>
            </div>

            <div className="text-sm font-medium text-[#F6F4EE]/90 leading-snug">
              {WITT_BRAND.location}
              <br />
              <span className="font-mono text-xs text-[#C8F53B] tabular-nums">
                {WITT_BRAND.hoursLabel} · {WITT_BRAND.hoursValue}
              </span>
            </div>
          </div>
        </div>

        {/* Monumental Edge-to-Edge Official Option 2 lowercase "witt" wordmark in Chalk + Acid Lime + Cobalt */}
        <div className="pt-2 select-none" aria-hidden="true">
          <svg
            viewBox="0 0 1320 340"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto block"
          >
            {/* w */}
            <path
              d="M28 96H104L154 268L210 96H276L332 268L382 96H458L368 326H296L242 174L188 326H116L28 96Z"
              fill="#F6F4EE"
            />
            {/* i stem */}
            <rect x="512" y="96" width="76" height="230" rx="10" fill="#F6F4EE" />
            {/* i square spark dot in Acid Lime */}
            <rect x="512" y="14" width="76" height="66" rx="10" fill="#C8F53B" />
            {/* first t */}
            <path
              d="M674 34H750V254C750 272 762 282 784 282H824V326H758C704 326 674 298 674 246V34Z"
              fill="#F6F4EE"
            />
            {/* second t */}
            <path
              d="M902 34H978V254C978 272 990 282 1012 282H1062V326H986C932 326 902 298 902 246V34Z"
              fill="#F6F4EE"
            />
            {/* fused crossbar */}
            <path d="M630 96H1166L1228 48L1218 148L1158 144H630V96Z" fill="#F6F4EE" />
            {/* Electric Cobalt + Acid Lime upward wedge */}
            <polygon points="1146,54 1296,26 1236,154" fill="#C8F53B" />
          </svg>
        </div>
      </div>
    </footer>
  );
}
