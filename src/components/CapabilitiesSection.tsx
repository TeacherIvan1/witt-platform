import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CAPABILITIES_CLOUD, SERVICE_PILLARS } from '../data/wittData';
import type { CapabilityItem, ServiceId } from '../types/witt';

interface CapabilitiesSectionProps {
  onOpenTalkWithService: (serviceId?: ServiceId) => void;
}

export function CapabilitiesSection({ onOpenTalkWithService }: CapabilitiesSectionProps) {
  const [selected, setSelected] = useState<CapabilityItem>(CAPABILITIES_CLOUD[0]);
  const activePillar = SERVICE_PILLARS.find((p) => p.id === selected.pillarId);

  return (
    <section id="capacidades" className="py-20 sm:py-28 bg-[#F6F4EE]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-4 mb-12 sm:mb-16">
          <div className="lg:col-span-3">
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#141413]">
              CAPACIDADES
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
              TENEMOS
              <br />
              <span className="inline-block bg-[#C8F53B] px-4 rounded-xl border-2 border-[#141413] shadow-ink">
                ALCANCE
              </span>
            </h2>
          </motion.div>
          <div className="lg:col-span-3 hidden lg:flex justify-end">
            <span className="font-mono text-xs text-[#1A4BFF] font-bold uppercase tracking-wider pt-2">
              7 Pilares · Haz clic en cualquier etiqueta
            </span>
          </div>
        </div>

        {/* Interactive Neo-Tactile Pill Cloud */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-3.5 max-w-[1160px] mx-auto">
          {CAPABILITIES_CLOUD.map((cap, idx) => {
            const isSelected = selected.id === cap.id;
            return (
              <motion.button
                key={cap.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.025 }}
                onClick={() => setSelected(cap)}
                className={`px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full text-sm sm:text-lg font-bold transition-all duration-200 border-[1.5px] ${
                  isSelected
                    ? 'bg-[#1A4BFF] text-[#F6F4EE] border-[#141413] shadow-ink -translate-y-0.5'
                    : 'bg-white text-[#141413] border-[#141413] hover:bg-[#C8F53B]'
                }`}
              >
                {cap.label}
              </motion.button>
            );
          })}
        </div>

        {/* Live Inspector Strip */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mt-10 max-w-[920px] mx-auto rounded-2xl border-2 border-[#141413] bg-white p-5 sm:p-6 shadow-ink-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1A4BFF]">
                  {activePillar?.index} · {activePillar?.title}
                </span>
                {activePillar && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#C8F53B] border border-[#141413] text-[#141413] font-mono text-[11px] font-bold">
                    {activePillar.metric}
                  </span>
                )}
              </div>
              <div className="font-display-witt text-xl font-extrabold text-[#141413]">
                {selected.label}
              </div>
              <p className="text-sm text-[#4B4A45]">{selected.detail}</p>
            </div>
            <button
              type="button"
              onClick={() => onOpenTalkWithService(selected.pillarId)}
              className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#141413] text-[#F6F4EE] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#1A4BFF] transition-colors"
            >
              <span>Cotizar este servicio</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>
        </AnimatePresence>

        {/* Centered CTA Button below cloud */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => onOpenTalkWithService(selected.pillarId)}
            className="group inline-flex items-center gap-3.5 pl-7 pr-2 py-2 rounded-full bg-[#1A4BFF] text-[#F6F4EE] text-base font-bold border-2 border-[#141413] shadow-ink hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            <span>Trae tu problema</span>
            <span className="w-10 h-10 rounded-full bg-[#C8F53B] text-[#141413] border border-[#141413] flex items-center justify-center transition-transform duration-200 group-hover:rotate-45">
              <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
