import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BEHIND_THE_WORK } from '../data/wittData';

export function BehindTheWorkStrip() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const nudge = (direction: 'left' | 'right') => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({
      left: direction === 'left' ? -420 : 420,
      behavior: 'smooth',
    });
  };

  return (
    <section className="py-20 sm:py-28 bg-[#F6F4EE] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 mb-12 sm:mb-14">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-4">
          <div className="lg:col-span-3">
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#141413]">
              TALLER ABIERTO
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 text-left lg:text-center"
          >
            <h2 className="font-display-witt font-extrabold uppercase text-[#141413] text-5xl sm:text-7xl lg:text-[84px] leading-[0.9] tracking-[-0.03em]">
              DETRÁS DEL
              <br />
              TRABAJO
            </h2>
          </motion.div>

          <div className="lg:col-span-3 flex lg:justify-end items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => nudge('left')}
              aria-label="Desplazar galería a la izquierda"
              className="w-10 h-10 rounded-full border-2 border-[#141413] bg-white shadow-ink flex items-center justify-center hover:bg-[#C8F53B] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => nudge('right')}
              aria-label="Desplazar galería a la derecha"
              className="w-10 h-10 rounded-full border-2 border-[#141413] bg-white shadow-ink flex items-center justify-center hover:bg-[#C8F53B] transition-colors"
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
        {BEHIND_THE_WORK.map((item, idx) => (
          <motion.figure
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.06 }}
            className="group relative shrink-0 w-[290px] sm:w-[370px] lg:w-[410px] aspect-square rounded-[22px] overflow-hidden border-2 border-[#141413] bg-white snap-start shadow-ink hover:-translate-y-1 transition-all"
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl bg-[#141413]/92 backdrop-blur-md text-[#F6F4EE] border border-[#C8F53B]/40 px-4 py-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C8F53B] font-bold">
                {item.category}
              </div>
              <div className="text-sm font-bold mt-0.5">{item.title}</div>
              <p className="text-xs text-[#F6F4EE]/85 mt-0.5 leading-snug">{item.caption}</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
