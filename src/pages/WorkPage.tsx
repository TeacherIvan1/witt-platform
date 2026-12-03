import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, SERVICE_PILLARS } from '../data/wittData';
import type { PageRoute, ServiceId } from '../types/witt';
import { ClosingFooter } from '../components/ClosingFooter';

interface WorkPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenTalk: (options?: { service?: ServiceId; founder?: string }) => void;
}

export function WorkPage({ onNavigate, onOpenTalk }: WorkPageProps) {
  const [filter, setFilter] = useState<'all' | ServiceId>('all');

  const visibleCases =
    filter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.pillarIds.includes(filter));

  return (
    <main className="bg-[#F6F4EE]">
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-[#C8F53B] border border-[#141413] font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#141413]">
            PROYECTOS SELECCIONADOS · SAAS Y CRECIMIENTO
          </span>
          <h1 className="font-display-witt font-extrabold uppercase text-[#141413] text-5xl sm:text-7xl lg:text-[98px] leading-[0.88] tracking-[-0.035em]">
            PRUEBAS EN VEZ
            <br />
            DE <span className="text-[#1A4BFF]">PROMESAS</span>
          </h1>
          <p className="max-w-2xl text-lg sm:text-xl text-[#4B4A45] font-medium leading-relaxed pt-2">
            Lanzamientos SaaS B2B, rescates de servicios web, automatizaciones operativas,
            rediseños de marca, indexación en Google y campañas con retorno auditado ejecutados
            por los 4 fundadores de witt.
          </p>
        </div>

        {/* Service Pillar Filter Pills */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold border-[1.5px] transition-all ${
              filter === 'all'
                ? 'bg-[#141413] text-[#C8F53B] border-[#141413] shadow-ink'
                : 'bg-white text-[#141413] border-[#141413] hover:bg-[#C8F53B]'
            }`}
          >
            Todos los casos ({CASE_STUDIES.length})
          </button>
          {SERVICE_PILLARS.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => setFilter(pillar.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold border-[1.5px] transition-all ${
                filter === pillar.id
                  ? 'bg-[#1A4BFF] text-[#F6F4EE] border-[#141413] shadow-ink'
                  : 'bg-white text-[#141413] border-[#141413]/40 hover:border-[#141413] hover:bg-[#C8F53B]'
              }`}
            >
              {pillar.shortLabel}
            </button>
          ))}
        </div>

        {/* Case Studies Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visibleCases.map((cs, idx) => (
            <motion.article
              key={cs.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="rounded-3xl bg-white border-2 border-[#141413] shadow-ink-lg overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[#141413] overflow-hidden border-b-2 border-[#141413]">
                  <img
                    src={cs.image}
                    alt={cs.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#141413] text-[#F6F4EE] font-mono text-xs font-bold border border-[#C8F53B]/40">
                    {cs.client} · {cs.year}
                  </div>
                  <div className="absolute bottom-4 right-4 px-4 py-2 rounded-2xl bg-[#C8F53B] text-[#141413] border-2 border-[#141413] shadow-ink">
                    <div className="font-display-witt text-3xl font-extrabold leading-none">
                      {cs.metric}
                    </div>
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider mt-0.5">
                      {cs.metricLabel}
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#1A4BFF]">
                    {cs.category}
                  </div>
                  <h2 className="font-display-witt text-2xl sm:text-3xl font-extrabold text-[#141413] leading-tight">
                    {cs.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#4B4A45] leading-relaxed">
                    {cs.summary}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#D4CFC3] text-xs sm:text-sm">
                    <div>
                      <div className="font-mono text-[11px] font-bold uppercase text-[#141413] mb-1">
                        Bloqueo inicial
                      </div>
                      <p className="text-[#4B4A45] leading-relaxed">{cs.challenge}</p>
                    </div>
                    <div>
                      <div className="font-mono text-[11px] font-bold uppercase text-[#1A4BFF] mb-1">
                        Ejecución witt
                      </div>
                      <p className="text-[#141413] leading-relaxed font-medium">{cs.execution}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-8 py-4 bg-[#EAE6DC] border-t-2 border-[#141413] flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#4B4A45]">
                  Entrega sin excusas
                </span>
                <button
                  type="button"
                  onClick={() => onOpenTalk({ service: cs.pillarIds[0] })}
                  className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#1A4BFF] hover:text-[#141413] transition-colors"
                >
                  <span>Cotizar un proyecto similar</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <ClosingFooter onNavigate={onNavigate} onOpenTalk={() => onOpenTalk()} />
    </main>
  );
}
