import { useState } from 'react';
import { motion, useReducedMotion, type PanInfo } from 'framer-motion';
import { ArrowLeft, ArrowRight, Lightbulb } from 'lucide-react';
import { USE_CASES_BY_LANG } from '../data/wittBrandData';
import { WITT_SPRING } from '../lib/motion';
import type { Lang } from '../types/wittBrand';

/**
 * Etapa 05: Soluciones en Acción — Interactive Stacked 3D Use-Case Card Deck (01 / 07).
 * Framed strictly as practical problem-and-solution spotlights without fake client quotes.
 */
export function TestimonialDeckSection({ lang }: { lang: Lang }) {
  const cards = USE_CASES_BY_LANG[lang];
  const [frontIndex, setFrontIndex] = useState(0);
  const [exitDirection, setExitDirection] = useState<1 | -1>(1);
  const reduced = useReducedMotion();

  const stepNext = (dir: 1 | -1 = 1) => {
    setExitDirection(dir);
    setFrontIndex((prev) => (prev + (dir === 1 ? 1 : -1) + cards.length) % cards.length);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > 75 || info.velocity.x > 350) {
      stepNext(1);
    } else if (info.offset.x < -75 || info.velocity.x < -350) {
      stepNext(-1);
    }
  };

  const ordered = cards.map((_, offset) => ({
    card: cards[(frontIndex + offset) % cards.length],
    offset,
  }));

  return (
    <section
      data-cursor-theme="dark"
      className="relative bg-[#343A46] text-[#F5F6FA] py-12 sm:py-24 lg:py-28 overflow-hidden"
    >
      {/* Dynamic Digital diagonal Acid Green & Black wedges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 w-[46%] h-full bg-[#111318]/40"
        style={{ transform: 'skew(-25deg)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 bottom-0 w-44 h-3 bg-[#B7F000]"
      />

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
        {/* Left Copy + Controls */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-6">
          <div className="flex items-center gap-3">
            <span className="witt-kicker-bar" />
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-[#B7F000]">
              {lang === 'es' ? 'SOLUCIONES EN ACCIÓN' : 'SOLUTIONS IN ACTION'}
            </span>
          </div>

          <h2 className="font-display-witt font-extrabold uppercase text-[#FFFFFF] text-3xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-[-0.03em]">
            {lang === 'es' ? (
              <>
                PROBLEMAS
                <br />
                REALES.
                <br />
                <span className="text-[#B7F000]">
                  SOLUCIONES
                  <br />
                  PRÁCTICAS.
                </span>
              </>
            ) : (
              <>
                REAL
                <br />
                PROBLEMS.
                <br />
                <span className="text-[#B7F000]">
                  PRACTICAL
                  <br />
                  SOLUTIONS.
                </span>
              </>
            )}
          </h2>

          <p className="text-sm sm:text-base text-[#C9CDD5] leading-relaxed max-w-[440px]">
            {lang === 'es'
              ? 'Conoce diferentes formas de aplicar la tecnología a los desafíos cotidianos de tu negocio.'
              : 'Discover practical ways to apply technology to your business’s everyday challenges.'}
          </p>

          <div className="flex items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => stepNext(-1)}
              aria-label={lang === 'es' ? 'Caso anterior' : 'Previous use case'}
              data-cursor="pointer"
              className="w-11 h-11 rounded-full bg-[#111318] border border-white/25 text-[#F5F6FA] flex items-center justify-center hover:bg-[#B7F000] hover:text-[#111318] hover:border-[#B7F000] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => stepNext(1)}
              aria-label={lang === 'es' ? 'Siguiente caso' : 'Next use case'}
              data-cursor="pointer"
              className="w-11 h-11 rounded-full bg-[#B7F000] text-[#111318] border border-[#111318] flex items-center justify-center hover:brightness-95 transition-all"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#B7F000] tabular-nums ml-1">
              {String(frontIndex + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Right Fanned 3D Stacked Use-Case Card Deck */}
        <div className="lg:col-span-7 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[560px] h-[395px] sm:h-[430px] select-none">
            {[...ordered].reverse().map(({ card, offset }) => {
              const isFront = offset === 0;
              const rotateRest =
                offset === 0
                  ? 0
                  : offset === 1
                    ? 3.2
                    : offset === 2
                      ? -3.6
                      : offset === 3
                        ? 5.5
                        : -5.5;
              const translateY = offset * 9;
              const translateX = offset * (offset % 2 === 0 ? -7 : 7);
              const scale = Math.max(0.84, 1 - offset * 0.045);
              const zIndex = cards.length - offset;

              return (
                <motion.div
                  key={card.id}
                  style={{ zIndex }}
                  initial={{
                    scale: 0.9,
                    opacity: 0,
                    x: exitDirection * 80,
                    rotate: exitDirection * 8,
                  }}
                  animate={{
                    scale,
                    opacity: offset > 3 ? 0 : 1 - offset * 0.08,
                    x: translateX,
                    y: translateY,
                    rotate: reduced ? 0 : rotateRest,
                  }}
                  transition={WITT_SPRING}
                  drag={isFront && !reduced ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.48}
                  whileDrag={{ scale: 1.02, rotate: -4 }}
                  onDragEnd={isFront ? handleDragEnd : undefined}
                  onClick={isFront ? () => stepNext(1) : undefined}
                  data-cursor={isFront ? 'next' : undefined}
                  data-cursor-label={lang === 'es' ? 'Siguiente ↻' : 'Next ↻'}
                  data-cursor-theme="light"
                  className={`absolute inset-0 rounded-[24px] sm:rounded-[28px] bg-[#FFFFFF] text-[#111318] border-2 border-[#111318] shadow-editorial-dark p-5 sm:p-8 flex flex-col justify-between ${
                    isFront ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                  }`}
                >
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <span className="px-3 py-1 rounded-md bg-[#B7F000] text-[#111318] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider border border-[#111318]">
                        {card.sector}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-[#F5F6FA] border border-[#DCE0E7] flex items-center justify-center shrink-0">
                        <Lightbulb className="w-4 h-4 text-[#343A46]" />
                      </span>
                    </div>

                    <h3 className="font-display-witt text-lg sm:text-2xl font-extrabold text-[#111318] leading-[1.2] tracking-[-0.02em]">
                      {card.headline}
                    </h3>

                    <p className="text-xs sm:text-[15px] text-[#343A46]/90 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="pt-3.5 sm:pt-4 border-t border-[#DCE0E7] space-y-2.5">
                    <div>
                      <div className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#111318]">
                        {card.improvementLabel}
                      </div>
                      <p className="text-xs sm:text-[13px] text-[#525866] leading-snug mt-0.5">
                        {card.improvementText}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {card.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2.5 sm:px-3 py-1 rounded-full bg-[#343A46] text-[#F5F6FA] text-[11px] font-bold"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
