import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICE_PILLARS } from '../data/wittData';
import type { PageRoute, ServiceId } from '../types/witt';
import { ClosingFooter } from '../components/ClosingFooter';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenTalk: (options?: { service?: ServiceId; founder?: string }) => void;
}

export function HomePage({ onNavigate, onOpenTalk }: HomePageProps) {
  return (
    <main className="bg-[#F6F4EE]">
      <section className="pt-28 sm:pt-36 pb-16 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-5xl space-y-5">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#C8F53B] border-2 border-[#141413] text-[#141413] font-mono text-xs font-bold uppercase tracking-wider shadow-ink">
            witt — Lo que haga falta · Software SaaS B2B y Crecimiento Integral
          </span>
          <h1 className="font-display-witt font-extrabold uppercase text-[#141413] text-5xl sm:text-7xl lg:text-[94px] leading-[0.88] tracking-[-0.035em]">
            UN SOLO ESTUDIO PARA
            <br />
            <span className="text-[#1A4BFF]">CONSTRUIR Y ESCALAR</span>
          </h1>
          <p className="text-lg sm:text-2xl text-[#4B4A45] font-medium max-w-3xl leading-snug">
            Comercializamos productos SaaS B2B y ejecutamos los seis pilares operativos que casi
            ningún equipo logra unir con coherencia: todo bajo cuatro fundadores responsables del
            resultado.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenTalk({ service: 'saas' })}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A4BFF] text-[#F6F4EE] text-sm font-extrabold border-2 border-[#141413] shadow-ink hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
            >
              <span>Solicitar demo SaaS y diagnóstico</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#141413] text-sm font-bold border-2 border-[#141413] hover:bg-[#C8F53B] transition-colors"
            >
              <span>Conocer al estudio y equipo</span>
            </button>
          </div>
        </div>

        {/* 7 Pillars Grid covering all mandatory witt SaaS & Growth lines */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`rounded-3xl p-6 sm:p-7 border-2 border-[#141413] flex flex-col justify-between gap-6 ${
                idx === 0
                  ? 'bg-[#1A4BFF] text-[#F6F4EE] shadow-ink-lg md:col-span-2 lg:col-span-2'
                  : 'bg-white text-[#141413] shadow-ink'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-xs font-bold uppercase tracking-widest ${
                      idx === 0 ? 'text-[#C8F53B]' : 'text-[#1A4BFF]'
                    }`}
                  >
                    PILAR {pillar.index}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full font-mono text-xs font-bold border border-[#141413] ${
                      idx === 0
                        ? 'bg-[#C8F53B] text-[#141413]'
                        : 'bg-[#F6F4EE] text-[#141413]'
                    }`}
                  >
                    {pillar.metric}
                  </span>
                </div>
                <h2 className="font-display-witt font-extrabold text-3xl sm:text-4xl leading-[0.98]">
                  {pillar.title}
                </h2>
                <p
                  className={`text-sm sm:text-base leading-relaxed ${
                    idx === 0 ? 'text-[#F6F4EE]/95 max-w-2xl' : 'text-[#4B4A45]'
                  }`}
                >
                  {pillar.summary}
                </p>
                <ul className="space-y-2 pt-1">
                  {pillar.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm font-semibold">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          idx === 0 ? 'text-[#C8F53B]' : 'text-[#1A4BFF]'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onOpenTalk({ service: pillar.id })}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider border-[1.5px] border-[#141413] transition-colors ${
                    idx === 0
                      ? 'bg-[#C8F53B] text-[#141413] hover:bg-[#F6F4EE]'
                      : 'bg-[#F6F4EE] text-[#141413] hover:bg-[#1A4BFF] hover:text-[#F6F4EE]'
                  }`}
                >
                  <span>Solicitar {pillar.shortLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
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
