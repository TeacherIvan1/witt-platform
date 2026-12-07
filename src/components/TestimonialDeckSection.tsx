import { useState } from 'react';
import { motion, useReducedMotion, type PanInfo } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { TESTIMONIAL_DECK_BY_LANG } from '../data/wittBrandData';
import { WITT_SPRING } from '../lib/motion';
import type { Lang } from '../types/wittBrand';

/**
 * Animation #9: Interactive Stacked 3D Testimonial / Client-Outcome Card Deck (01:00–01:05).
 * Full-bleed dark contrast band with fanned crisp White cards. Clicking or dragging the front card
 * tosses/rotates it out with spring physics while the next card scales smoothly into focus.
 */
export function TestimonialDeckSection({ lang }: { lang: Lang }) {
  const cards = TESTIMONIAL_DECK_BY_LANG[lang];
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

  // Ordered slice starting from current front card so cards stack in loop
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

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
        {/* Left Copy + Controls */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-6">
          <div className="flex items-center gap-3">
            <span className="witt-kicker-bar" />
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-[#B7F000]">
              {lang === 'es' ? 'IMPACTO OPERATIVO' : 'CLIENT OUTCOMES'}
            </span>
          </div>

          <h2 className="font-display-witt font-extrabold uppercase text-[#FFFFFF] text-3xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-[-0.03em]">
            {lang === 'es' ? (
              <>
                LO QUE PASA
                <br />
                CUANDO SE
                <br />
                <span className="text-[#B7F000]">IMPLEMENTA BIEN</span>
              </>
            ) : (
              <>
                BUILT TO RUN
                <br />
                EVERY SINGLE
                <br />
                <span className="text-[#B7F000]">WORKING DAY</span>
              </>
            )}
          </h2>

          <p className="text-sm sm:text-base text-[#C9CDD5] leading-relaxed max-w-[440px]">
            {lang === 'es'
              ? 'Haz clic o arrastra la tarjeta superior para recorrer escenarios reales por sector.'
              : 'Click or drag the front card to cycle through sector workflow spotlights.'}
          </p>

          <div className="flex items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => stepNext(-1)}
              aria-label={lang === 'es' ? 'Tarjeta anterior' : 'Previous card'}
              data-cursor="pointer"
              className="w-11 h-11 rounded-full bg-[#111318] border border-white/25 text-[#F5F6FA] flex items-center justify-center hover:bg-[#B7F000] hover:text-[#111318] hover:border-[#B7F000] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => stepNext(1)}
              aria-label={lang === 'es' ? 'Siguiente tarjeta' : 'Next card'}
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

        {/* Right Fanned 3D Stacked Card Deck */}
        <div className="lg:col-span-7 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[540px] h-[310px] sm:h-[375px] select-none">
            {[...ordered].reverse().map(({ card, offset }) => {
              const isFront = offset === 0;
              const rotateRest =
                offset === 0
                  ? 0
                  : offset === 1
                    ? 3.8
                    : offset === 2
                      ? -4.2
                      : offset === 3
                        ? 6.5
                        : -6.5;
              const translateY = offset * 10;
              const translateX = offset * (offset % 2 === 0 ? -8 : 8);
              const scale = Math.max(0.84, 1 - offset * 0.048);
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
                  className={`absolute inset-0 rounded-[24px] sm:rounded-[28px] bg-[#FFFFFF] text-[#111318] border-2 border-[#111318] shadow-editorial-dark p-5 sm:p-9 flex flex-col justify-between ${
                    isFront ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="px-3 py-1 rounded-md bg-[#B7F000] text-[#111318] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider border border-[#111318]">
                        {card.sector}
                      </span>
                      <Quote className="w-6 h-6 text-[#343A46]/35 shrink-0" />
                    </div>

                    <p className="font-display-witt text-base sm:text-2xl font-extrabold text-[#111318] leading-[1.28] tracking-[-0.015em]">
                      “{card.quote}”
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#DCE0E7] flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-extrabold text-[#111318]">{card.author}</div>
                      <div className="text-xs font-medium text-[#69707E]">
                        {card.role} · {card.context}
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#343A46] text-[#F5F6FA] text-[11px] font-bold">
                      {card.outcomeTag}
                    </span>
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
