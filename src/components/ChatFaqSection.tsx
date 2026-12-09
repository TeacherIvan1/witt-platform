import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { FAQS_BY_LANG } from '../data/wittBrandData';
import { WITT_EASE, WITT_SPRING } from '../lib/motion';
import type { Lang } from '../types/wittBrand';
import { WittIsotipo } from './WittLogo';

interface ChatFaqSectionProps {
  lang: Lang;
  onOpenTalk: () => void;
}

/**
 * Animation #10: Sticky-Illustrated Chat-Bubble FAQ Accordion (01:07–01:22).
 * Left column stays sticky (no ancestor overflow-hidden) with animated WItt illustration;
 * right column unfolds spring chat-bubble answers stamped with WItt's circular W avatar badge.
 */
export function ChatFaqSection({ lang, onOpenTalk }: ChatFaqSectionProps) {
  const faqs = FAQS_BY_LANG[lang];
  const [openFaqId, setOpenFaqId] = useState<string>(faqs[0].id);
  const reduced = useReducedMotion();

  return (
    <section
      id="faq"
      data-cursor-theme="light"
      className="py-12 sm:py-24 lg:py-28 bg-[#F5F6FA] border-t border-[#DCE0E7]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-start">
          {/* Sticky Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-4 sm:space-y-6">
            <div className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#343A46]">
              <span className="witt-kicker-bar" />
              <span>{lang === 'es' ? 'PREGUNTAS FRECUENTES' : 'THINGS YOU MIGHT ASK'}</span>
            </div>

            <h2 className="font-display-witt font-extrabold uppercase text-[#111318] text-3xl sm:text-5xl lg:text-[54px] leading-[0.96] tracking-[-0.03em]">
              {lang === 'es' ? (
                <>
                  RESPUESTAS
                  <br />
                  DIRECTAS, SIN
                  <br />
                  LETRA CHICA
                </>
              ) : (
                <>
                  CLEAR
                  <br />
                  ANSWERS, ZERO
                  <br />
                  FINE PRINT
                </>
              )}
            </h2>

            <p className="text-sm sm:text-base text-[#525866] leading-relaxed max-w-[420px]">
              {lang === 'es'
                ? 'Resolvemos tus dudas sobre nuestros servicios, cómo trabajamos y qué puedes esperar al contratar una solución con witt.'
                : 'We answer your questions about our services, how we work, and what you can expect when partnering with witt.'}
            </p>

            {/* Subtly Animated Sticky WItt Brand Chat Illustration (shown on sm+ to keep mobile tight) */}
            <div className="hidden sm:block rounded-3xl bg-[#FFFFFF] border border-[#DCE0E7] p-5 shadow-editorial max-w-[380px]">
              <svg
                viewBox="0 0 320 170"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto"
                role="img"
                aria-label={lang === 'es' ? 'Ilustración de conversación witt' : 'witt chat illustration'}
              >
                <motion.g
                  animate={reduced ? undefined : { y: [0, -5, 0] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <rect
                    x="18"
                    y="22"
                    width="180"
                    height="46"
                    rx="16"
                    fill="#F5F6FA"
                    stroke="#111318"
                    strokeWidth="3.5"
                  />
                  <circle cx="48" cy="45" r="5" fill="#343A46" />
                  <circle cx="68" cy="45" r="5" fill="#343A46" />
                  <circle cx="88" cy="45" r="5" fill="#B7F000" stroke="#111318" strokeWidth="2" />
                  <rect x="108" y="39" width="68" height="12" rx="6" fill="#DCE0E7" />
                </motion.g>

                <motion.g
                  animate={reduced ? undefined : { y: [0, 5, 0] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <rect
                    x="78"
                    y="86"
                    width="222"
                    height="62"
                    rx="20"
                    fill="#343A46"
                    stroke="#111318"
                    strokeWidth="3.5"
                  />
                  <circle cx="112" cy="117" r="18" fill="#B7F000" stroke="#111318" strokeWidth="3" />
                  <path
                    d="M101 110H105.5L108.2 121L111 110H114L116.8 121L119.5 110H124L119.2 126H115.6L112.5 115L109.4 126H105.8L101 110Z"
                    fill="#111318"
                  />
                  <rect x="144" y="104" width="126" height="10" rx="5" fill="#F5F6FA" />
                  <rect x="144" y="122" width="90" height="8" rx="4" fill="#B7F000" />
                </motion.g>
              </svg>
            </div>

            <button
              type="button"
              onClick={onOpenTalk}
              data-cursor="pointer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111318] text-[#F5F6FA] text-xs font-bold uppercase tracking-wider hover:bg-[#343A46] transition-colors"
            >
              <span>{lang === 'es' ? '¿Otra duda? Hablemos' : 'Another question? Let us talk'}</span>
              <ArrowUpRight className="w-4 h-4 text-[#B7F000]" />
            </button>
          </div>

          {/* Right Column: Chat-Bubble FAQ Cards */}
          <div className="lg:col-span-7 space-y-2.5 sm:space-y-4">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? 'bg-[#FFFFFF] border-[#111318] shadow-editorial'
                      : 'bg-[#FFFFFF] border-[#DCE0E7] hover:border-[#343A46]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    data-cursor="pointer"
                    className="w-full px-4 sm:px-7 py-3.5 sm:py-5 flex items-center justify-between gap-3 sm:gap-4 text-left"
                  >
                    <span className="font-display-witt font-extrabold text-sm sm:text-lg text-[#111318]">
                      {faq.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                        isOpen
                          ? 'bg-[#B7F000] text-[#111318] border-[#111318] rotate-180'
                          : 'bg-[#F5F6FA] text-[#343A46] border-[#DCE0E7]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: WITT_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-7 pb-4 sm:pb-6 pt-1 flex items-end gap-2.5 sm:gap-3">
                          <div className="shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#B7F000] border-2 border-[#111318] flex items-center justify-center shadow-sm">
                            <WittIsotipo variant="graphite" size={18} />
                          </div>
                          <motion.div
                            initial={{ y: 8, scale: 0.97 }}
                            animate={{ y: 0, scale: 1 }}
                            transition={WITT_SPRING}
                            className="relative rounded-2xl rounded-bl-sm bg-[#343A46] text-[#F5F6FA] px-4 py-3 sm:px-5 sm:py-4 text-xs sm:text-[15px] leading-relaxed shadow-sm"
                          >
                            {faq.answer}
                          </motion.div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
