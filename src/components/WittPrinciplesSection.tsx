import { PRINCIPLES_BY_LANG } from '../data/wittBrandData';
import type { Lang } from '../types/wittBrand';

const STICKY_TOP_CLASSES = [
  'md:top-[84px] z-10',
  'md:top-[142px] z-20',
  'md:top-[200px] z-30',
  'md:top-[258px] z-40',
];

/**
 * Animation #16: Sticky-Stacking Office Rules (02:40–02:45).
 * Scroll-pinned sticky panels with incremental top offsets and opaque card surfaces
 * so Rules 01–03 remain visible as stacked header strips cleanly above Rule 04.
 */
export function WittPrinciplesSection({ lang }: { lang: Lang }) {
  const principles = PRINCIPLES_BY_LANG[lang];

  return (
    <section
      data-cursor-theme="light"
      className="py-16 sm:py-24 bg-[#FFFFFF] border-y border-[#DCE0E7]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 sm:mb-12">
          <div className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#343A46]">
            <span className="witt-kicker-bar" />
            <span>
              {lang === 'es'
                ? 'REGLAS DE TRABAJO — WHATEVER IT TAKES'
                : 'THE OFFICE RULES — WHATEVER IT TAKES'}
            </span>
          </div>
          <span className="text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full border border-[#111318] bg-[#B7F000] text-[#111318]">
            {lang === 'es' ? 'Principios 01 – 04' : 'Rules 01 – 04'}
          </span>
        </div>

        {/* Sticky-Stacking Rules Container (No overflow-hidden so position: sticky pins natively) */}
        <div className="relative space-y-6 pb-12 sm:pb-20">
          {principles.map((rule, idx) => {
            const stickyClass = STICKY_TOP_CLASSES[idx] ?? 'md:top-[84px] z-10';
            const isAlt = idx % 2 === 1;
            return (
              <article
                key={rule.number}
                data-rule-card={rule.number}
                className={`md:sticky ${stickyClass} rounded-2xl border border-[#DCE0E7] ${
                  isAlt ? 'bg-[#F5F6FA]' : 'bg-[#FFFFFF]'
                } shadow-[0_-12px_30px_rgba(17,19,24,0.06)] transition-shadow`}
              >
                {/* Sticky Header Strip */}
                <div className="px-6 sm:px-9 py-4 border-b border-[#DCE0E7] flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.09em] text-[#343A46]">
                    <span className="w-2.5 h-4 bg-[#B7F000] inline-block -skew-x-[25deg] border border-[#111318]" />
                    <span>
                      {lang === 'es'
                        ? `REGLA DE TRABAJO ${rule.number}`
                        : `OFFICE RULE ${rule.number}`}
                    </span>
                  </div>
                  <span className="text-[11px] sm:text-xs font-bold text-[#111318] bg-[#B7F000] px-3 py-1 rounded-full border border-[#111318]">
                    {rule.tag}
                  </span>
                </div>

                {/* Rule Body */}
                <div className="px-6 sm:px-9 py-8 sm:py-12 min-h-[220px] sm:min-h-[260px] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                  <div className="lg:col-span-6">
                    <h3 className="font-display-witt font-extrabold uppercase text-[#343A46] text-3xl sm:text-5xl lg:text-[54px] leading-[0.95] tracking-[-0.03em]">
                      {rule.title}
                    </h3>
                  </div>
                  <div className="lg:col-span-5 lg:col-start-8">
                    <p className="text-[#111318] text-base sm:text-lg lg:text-[19px] font-medium leading-[1.58]">
                      {rule.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
