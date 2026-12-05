import { motion } from 'framer-motion';
import { BEHIND_THE_WORK_BY_LANG, wittAsset } from '../data/wittBrandData';
import { WITT_EASE } from '../lib/motion';
import type { Lang } from '../types/wittBrand';

/**
 * Animation #15: Behind the Work Photo Mosaic (02:32–02:37).
 * Staggered multi-row responsive photo mosaic with gentle scroll reveals & hover lift.
 */
export function BehindTheWorkSection({ lang }: { lang: Lang }) {
  const items = BEHIND_THE_WORK_BY_LANG[lang];

  const mosaicItems = [
    { ...items[0], span: 'md:col-span-6 lg:col-span-5 md:row-span-2 aspect-[4/4] md:aspect-auto md:min-h-[460px]' },
    { ...items[1], span: 'md:col-span-6 lg:col-span-4 aspect-[4/3]' },
    { ...items[2], span: 'md:col-span-6 lg:col-span-3 aspect-[4/3]' },
    { ...items[3], span: 'md:col-span-6 lg:col-span-3 aspect-[4/3]' },
    { ...items[4], span: 'md:col-span-6 lg:col-span-4 aspect-[4/3]' },
    {
      id: 'btw-tote',
      title: lang === 'es' ? 'Kit físico Dynamic Digital' : 'Dynamic Digital Brand Kit',
      category: lang === 'es' ? 'IDENTIDAD APLICADA' : 'BRAND COLLATERAL',
      caption:
        lang === 'es'
          ? 'Sistema gráfico adaptable para piezas físicas, digitales y comerciales.'
          : 'Cohesive visual system across web, print, and client deliverables.',
      image: wittAsset('images/witt/editorial/brand-tote.webp'),
      span: 'md:col-span-6 lg:col-span-6 aspect-[16/10]',
    },
    { ...items[5], span: 'md:col-span-12 lg:col-span-6 aspect-[16/10]' },
  ];

  return (
    <section
      data-cursor-theme="light"
      className="py-20 sm:py-28 bg-[#F5F6FA] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-4 mb-12 sm:mb-16">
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
            transition={{ duration: 0.6, ease: WITT_EASE }}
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

          <div className="lg:col-span-3 hidden lg:flex justify-end pt-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#69707E]">
              {lang === 'es' ? 'Cultura Whatever It Takes' : 'Whatever It Takes Culture'}
            </span>
          </div>
        </div>

        {/* Staggered Multi-Row Mosaic */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {mosaicItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.52, delay: idx * 0.05, ease: WITT_EASE }}
              whileHover={{ y: -4 }}
              data-cursor="view"
              data-cursor-label={item.category}
              className={`group relative rounded-[24px] overflow-hidden border border-[#DCE0E7] bg-[#FFFFFF] shadow-editorial ${item.span}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl bg-[#111318]/95 backdrop-blur-md text-[#F5F6FA] border border-[#B7F000]/45 px-4 py-3 translate-y-1 opacity-95 md:translate-y-2 md:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#B7F000]">
                  {item.category}
                </div>
                <div className="font-display-witt text-sm sm:text-base font-extrabold mt-0.5 text-[#FFFFFF]">
                  {item.title}
                </div>
                <p className="text-xs text-[#C9CDD5] mt-0.5 leading-snug">{item.caption}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
