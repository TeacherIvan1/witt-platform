import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { OFFICE_RULES } from '../data/wittData';

export function OfficeRulesSection() {
  const [expandedAll, setExpandedAll] = useState(true);
  const [focusedRule, setFocusedRule] = useState<string>('01');

  return (
    <section className="py-16 sm:py-24 bg-[#F6F4EE]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#4B4A45]">
            CÓMO TRABAJAMOS — CULTURA LO QUE HAGA FALTA
          </span>
          <button
            type="button"
            onClick={() => setExpandedAll((prev) => !prev)}
            className="text-xs font-mono font-bold uppercase tracking-wider px-4 py-1.5 rounded-full border-[1.5px] border-[#141413] bg-[#C8F53B] text-[#141413] shadow-ink hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
          >
            {expandedAll ? 'Modo acordeón' : 'Expandir todas las reglas'}
          </button>
        </div>

        {/* Four Numbered Rules with crisp Carbon Ink rules */}
        <div className="border-b-2 border-[#141413]">
          {OFFICE_RULES.map((rule) => {
            const isOpen = expandedAll || focusedRule === rule.number;
            return (
              <div key={rule.number} className="border-t-2 border-[#141413] transition-colors">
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
                  <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.06em] text-[#141413] group-hover:text-[#1A4BFF] transition-colors">
                    LAS REGLAS DE LA CASA {rule.number}
                  </span>
                  <span className="font-mono text-xs text-[#1A4BFF] font-bold">
                    {isOpen ? rule.wittPrinciple : '+ Ver regla'}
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
                          <h3 className="font-display-witt font-extrabold uppercase text-[#1A4BFF] text-3xl sm:text-5xl lg:text-[58px] leading-[0.94] tracking-[-0.03em]">
                            {rule.title}
                          </h3>
                        </div>
                        <div className="lg:col-span-5 lg:col-start-8 pt-1">
                          <p className="text-[#141413] text-base sm:text-lg lg:text-[19px] font-medium leading-[1.5]">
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
