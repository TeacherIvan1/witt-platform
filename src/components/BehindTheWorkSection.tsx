import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BEHIND_THE_WORK_BY_LANG } from '../data/wittBrandData';
import type { Lang } from '../types/wittBrand';

export function BehindTheWorkSection({ lang }: { lang: Lang }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const items = BEHIND_THE_WORK_BY_LANG[lang];

  const nudge = (direction: 'left' | 'right') => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({
      left: direction === 'left' ? -420 : 420,
      behavior: 'smooth',
    });
  };

  return (
    <section className="py-20 sm:py-28 bg-[#F5F6FA] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 mb-12 sm:mb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-4">
          <div className="lg:col-span-3 flex items-center gap-3">
            <span className="witt-kicker-bar" />
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] text-[#343A46]">
              {lang === 'es' ? 'SOLUCIONES EN ACCIÓN' : 'IN PRACTICE'}
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 text-left lg:text-center"
          >
            <h2 className="font-display-witt font-extrabold uppercase text-[#111318] text-5xl sm:text-7xl lg:text-[82px] leading-[0.9] tracking-[-0.03em]">
              {lang === 'es' ? (
                <>
                  DETRÁS DEL
                  <br />
                  TRABAJO
                </>
              ) : (
                <>
                  BEHIND THE
                  <br />
                  WORK
                </>
              )}
            </h2>
          </motion.div>

          <div className="lg:col-span-3 flex lg:justify-end items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => nudge('left')}
              aria-label={lang === 'es' ? 'Desplazar a la izquierda' : 'Scroll left'}
              className="w-10 h-10 rounded-full border border-[#DCE0E7] bg-[#FFFFFF] text-[#343A46] shadow-sm flex items-center justify-center hover:bg-[#B7F000] hover:text-[#111318] hover:border-[#111318] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => nudge('right')}
              aria-label={lang === 'es' ? 'Desplazar a la derecha' : 'Scroll right'}
              className="w-10 h-10 rounded-full border border-[#DCE0E7] bg-[#FFFFFF] text-[#343A46] shadow-sm flex items-center justify-center hover:bg-[#B7F000] hover:text-[#111318] hover:border-[#111318] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Showcase Strip */}
      <div
        ref={scrollerRef}
        className="flex gap-5 overflow-x-auto px-5 sm:px-8 lg:px-10 pb-6 snap-x snap-mandatory scroll-smooth"
        style={{ scrollbarWidth: 'none' }}
      >
        {items.map((item, idx) => (
          <motion.figure
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.06 }}
            className="group relative shrink-0 w-[290px] sm:w-[370px] lg:w-[410px] aspect-square rounded-[22px] overflow-hidden border border-[#DCE0E7] bg-white snap-start shadow-editorial hover:-translate-y-1 transition-all"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl bg-[#111318]/94 backdrop-blur-md text-[#F5F6FA] border border-[#B7F000]/40 px-4 py-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#B7F000]">
                {item.category}
              </div>
              <div className="font-display-witt text-sm font-extrabold mt-0.5 text-[#FFFFFF]">
                {item.title}
              </div>
              <p className="text-xs text-[#C9CDD5] mt-0.5 leading-snug">{item.caption}</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
