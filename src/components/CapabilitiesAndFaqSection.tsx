import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronDown, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CAPABILITIES_BY_LANG,
  FAQS_BY_LANG,
} from '../data/wittBrandData';
import type { CapabilityTag, Lang, ServiceId } from '../types/wittBrand';

interface CapabilitiesAndFaqSectionProps {
  lang: Lang;
  onOpenTalkWithService: (serviceId?: ServiceId) => void;
}

export function CapabilitiesAndFaqSection({
  lang,
  onOpenTalkWithService,
}: CapabilitiesAndFaqSectionProps) {
  const capabilities = CAPABILITIES_BY_LANG[lang];
  const faqs = FAQS_BY_LANG[lang];

  const [selected, setSelected] = useState<CapabilityTag>(capabilities[0]);
  const [openFaqId, setOpenFaqId] = useState<string>(faqs[0].id);

  // Keep selected synced cleanly when language changes
  const activeCap = capabilities.find((c) => c.id === selected.id) ?? capabilities[0];

  const waDirectUrl = buildWhatsAppUrl(
    lang === 'es'
      ? `Hola witt, me interesa implementar "${activeCap.label}" en mi negocio.`
      : `Hi witt, I am interested in "${activeCap.label}" for our business.`
  );

  return (
    <section id="capacidades" className="py-20 sm:py-28 bg-[#F5F6FA]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 space-y-24">
        {/* CAPABILITIES PILL CLOUD (two26 WE'VE GOT RANGE rhythm) */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-4 mb-12 sm:mb-16">
            <div className="lg:col-span-3 flex items-center gap-3">
              <span className="witt-kicker-bar" />
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] text-[#343A46]">
                {lang === 'es' ? 'CAPACIDADES' : 'CAPABILITIES'}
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
                    TENEMOS
                    <br />
                    <span className="inline-block bg-[#B7F000] text-[#111318] px-5 rounded-xl">
                      ALCANCE
                    </span>
                  </>
                ) : (
                  <>
                    WE&apos;VE GOT
                    <br />
                    <span className="inline-block bg-[#B7F000] text-[#111318] px-5 rounded-xl">
                      RANGE
                    </span>
                  </>
                )}
              </h2>
            </motion.div>
            <div className="lg:col-span-3 hidden lg:flex justify-end">
              <span className="text-xs font-bold uppercase tracking-wider text-[#69707E] pt-2">
                {lang === 'es' ? 'Haz clic en cualquier solución' : 'Click any solution'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-3.5 max-w-[1160px] mx-auto">
            {capabilities.map((cap, idx) => {
              const isSelected = activeCap.id === cap.id;
              return (
                <motion.button
                  key={cap.id}
                  type="button"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: idx * 0.02 }}
                  onClick={() => setSelected(cap)}
                  className={`px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full text-sm sm:text-base font-bold transition-all duration-200 border ${
                    isSelected
                      ? 'bg-[#343A46] text-[#F5F6FA] border-[#111318] shadow-ink -translate-y-0.5'
                      : 'bg-[#FFFFFF] text-[#343A46] border-[#DCE0E7] hover:bg-[#B7F000] hover:text-[#111318] hover:border-[#111318]'
                  }`}
                >
                  {cap.label}
                </motion.button>
              );
            })}
          </div>

          {/* Live Detail Card for Selected Capability */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCap.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-10 max-w-[960px] mx-auto rounded-2xl border border-[#DCE0E7] bg-[#FFFFFF] p-6 sm:p-8 shadow-editorial flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-[#B7F000] text-[#111318] text-[11px] font-bold uppercase tracking-wider">
                    {activeCap.category}
                  </span>
                  <span className="text-xs font-semibold text-[#69707E]">
                    {activeCap.deliverable}
                  </span>
                </div>
                <div className="font-display-witt text-2xl font-extrabold text-[#111318]">
                  {activeCap.label}
                </div>
                <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
                  {activeCap.detail}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
                <a
                  href={waDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#B7F000] text-[#111318] text-xs font-bold uppercase tracking-wider border border-[#111318] hover:brightness-95 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{lang === 'es' ? 'Consultar por WhatsApp' : 'Ask on WhatsApp'}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onOpenTalkWithService(activeCap.serviceId)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#343A46] text-[#F5F6FA] text-xs font-bold uppercase tracking-wider hover:bg-[#111318] transition-colors"
                >
                  <span>{lang === 'es' ? 'Solicitar propuesta' : 'Request scope'}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B7F000]" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Centered CTA */}
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => onOpenTalkWithService(activeCap.serviceId)}
              className="group inline-flex items-center gap-3.5 pl-7 pr-2 py-2 rounded-full bg-[#111318] text-[#F5F6FA] text-base font-bold hover:bg-[#343A46] transition-all shadow-lg"
            >
              <span>{lang === 'es' ? 'Hablemos de tu proyecto' : "Let's Talk"}</span>
              <span className="w-10 h-10 rounded-full bg-[#B7F000] text-[#111318] flex items-center justify-center transition-transform duration-200 group-hover:rotate-45">
                <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
              </span>
            </button>
          </div>
        </div>

        {/* PREGUNTAS FRECUENTES (FAQ) REQUIRED BY OFFICIAL LANDING PAGE SPEC */}
        <div
          id="faq"
          className="rounded-3xl bg-[#FFFFFF] border border-[#DCE0E7] p-6 sm:p-10 lg:p-12 shadow-editorial grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
        >
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#343A46]">
              <span className="witt-kicker-bar" />
              <span>{lang === 'es' ? 'PREGUNTAS FRECUENTES' : 'FREQUENTLY ASKED'}</span>
            </div>
            <h3 className="font-display-witt text-3xl sm:text-4xl font-extrabold text-[#111318] leading-[1.06]">
              {lang === 'es'
                ? 'Respuestas directas, sin letra chica.'
                : 'Clear answers, zero fine print.'}
            </h3>
            <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
              {lang === 'es'
                ? 'Cómo trabajamos, qué incluye la capacitación de tu equipo y cómo iniciamos un proyecto paso a paso.'
                : 'How we work, what team training covers, and how we get your tools into production step by step.'}
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#DCE0E7] border-t border-b border-[#DCE0E7]">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display-witt font-bold text-base sm:text-lg text-[#111318]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#343A46] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#111318]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm sm:text-base text-[#525866] leading-relaxed">
                          {faq.answer}
                        </p>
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
