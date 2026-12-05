import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRINCIPLES_BY_LANG } from '../data/wittBrandData';
import type { Lang } from '../types/wittBrand';

export function WittPrinciplesSection({ lang }: { lang: Lang }) {
  const [expandedAll, setExpandedAll] = useState(true);
  const [focusedRule, setFocusedRule] = useState<string>('01');
  const principles = PRINCIPLES_BY_LANG[lang];

  return (
    <section className="py-16 sm:py-24 bg-[#FFFFFF] border-y border-[#DCE0E7]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#343A46]">
            <span className="witt-kicker-bar" />
            <span>
              {lang === 'es'
                ? 'PRINCIPIOS OPERATIVOS — WHATEVER IT TAKES'
                : 'OPERATING PRINCIPLES — WHATEVER IT TAKES'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setExpandedAll((prev) => !prev)}
            className="text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full border border-[#111318] bg-[#B7F000] text-[#111318] hover:bg-[#343A46] hover:text-[#F5F6FA] transition-colors"
          >
            {expandedAll
              ? lang === 'es'
                ? 'Modo acordeón'
                : 'Accordion mode'
              : lang === 'es'
                ? 'Expandir todos'
                : 'Expand all'}
          </button>
        </div>

        <div className="border-b border-[#DCE0E7]">
          {principles.map((rule) => {
            const isOpen = expandedAll || focusedRule === rule.number;
            return (
              <div key={rule.number} className="border-t border-[#DCE0E7]">
                <button
                  type="button"
                  onClick={() => {
                    if (expandedAll) {
                      setExpandedAll(false);
                      setFocusedRule(rule.number);
                    } else {
                      setFocusedRule(rule.number);
                    }
                  }}
                  aria-expanded={isOpen}
                  className="w-full py-5 sm:py-6 flex items-center justify-between text-left group"
                >
                  <span className="inline-flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.08em] text-[#343A46] group-hover:text-[#111318] transition-colors">
                    <span className="w-2.5 h-4 bg-[#B7F000] inline-block -skew-x-[25deg]" />
                    <span>
                      {lang === 'es' ? `REGLA DE TRABAJO ${rule.number}` : `OFFICE RULE ${rule.number}`}
                    </span>
                  </span>
                  <span className="text-xs font-bold text-[#343A46] bg-[#F5F6FA] px-3 py-1 rounded-full border border-[#DCE0E7]">
                    {isOpen ? rule.tag : lang === 'es' ? '+ Ver regla' : '+ Open rule'}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={`rule-body-${rule.number}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 sm:pb-14 pt-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                        <div className="lg:col-span-6">
                          <h3 className="font-display-witt font-extrabold uppercase text-[#343A46] text-3xl sm:text-5xl lg:text-[56px] leading-[0.95] tracking-[-0.03em]">
                            {rule.title}
                          </h3>
                        </div>
                        <div className="lg:col-span-5 lg:col-start-8 pt-1">
                          <p className="text-[#111318] text-base sm:text-lg lg:text-[19px] font-medium leading-[1.55]">
                            {rule.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
