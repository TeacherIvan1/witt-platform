import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/wittBrandData';
import { trackEvent } from '../lib/analytics';
import { Magnetic, WITT_EASE, WITT_SPRING } from '../lib/motion';
import type { Lang, ServiceId } from '../types/wittBrand';
import { ServicesJourneySection } from './ServicesJourneySection';

interface WorkPageProps {
  lang: Lang;
  onOpenTalkWithService: (serviceId?: ServiceId, context?: string) => void;
}

/**
 * Clean Soluciones & Casos Reales view without AI mockup showcase cards.
 */
export function WorkPage({ lang, onOpenTalkWithService }: WorkPageProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const graphicY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  const waUrl = buildWhatsAppUrl(
    lang === 'es'
      ? 'Hola witt, quiero conversar sobre una solución digital o software a medida para mi negocio.'
      : 'Hi witt, I would like to discuss a custom software or digital solution for our business.'
  );

  return (
    <div data-cursor-theme="light">
      <section
        ref={heroRef}
        className="relative pt-24 pb-10 sm:pt-32 lg:pt-36 sm:pb-14 bg-[#F5F6FA] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute -left-24 top-10 w-64 h-[420px] bg-[#343A46]/[0.05] rotate-[35deg] rounded-3xl"
        />

        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <motion.span
                  initial={{ opacity: 0, scale: 0.75, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: -3 }}
                  transition={{ delay: 0.1, ...WITT_SPRING }}
                  className="px-3.5 py-1 rounded-full bg-[#B7F000] text-[#111318] border border-[#111318] text-xs font-extrabold uppercase shadow-ink"
                >
                  {lang === 'es' ? 'Soluciones & Capacidades' : 'Solutions & Stack'}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, scale: 0.75, rotate: 6 }}
                  animate={{ opacity: 1, scale: 1, rotate: 2.5 }}
                  transition={{ delay: 0.18, ...WITT_SPRING }}
                  className="px-3.5 py-1 rounded-full bg-[#343A46] text-[#F5F6FA] text-xs font-bold uppercase"
                >
                  Whatever It Takes
                </motion.span>
              </div>

              <div className="overflow-hidden pb-2 pr-2">
                <motion.h1
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.7, ease: WITT_EASE }}
                  className="font-display-witt font-extrabold uppercase text-[#111318] text-4xl sm:text-7xl lg:text-[76px] leading-[0.95] tracking-[-0.035em]"
                >
                  {lang === 'es' ? (
                    <>
                      SOLUCIONES QUE{' '}
                      <span className="inline-block bg-[#B7F000] px-3 sm:px-4 rounded-xl border border-[#111318] shadow-ink">
                        ESCALAN
                      </span>
                    </>
                  ) : (
                    <>
                      SOLUTIONS BUILT{' '}
                      <span className="inline-block bg-[#B7F000] px-3 sm:px-4 rounded-xl border border-[#111318] shadow-ink">
                        TO SCALE
                      </span>
                    </>
                  )}
                </motion.h1>
              </div>

              <p className="text-base sm:text-xl text-[#343A46]/90 max-w-[620px] leading-relaxed font-medium">
                {lang === 'es'
                  ? 'Software SaaS B2B, plataformas web gestionadas, automatización de procesos, indexación técnica en Google, medición de métricas y capacitación directa.'
                  : 'B2B SaaS products, managed web platforms, workflow automations, technical Google indexing, KPI tracking, and hands-on team training.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Magnetic strength={5}>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('whatsapp_click', {
                        contact: 'Majo Iriarte',
                        source: 'work_hero',
                      })
                    }
                    data-cursor="pointer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#B7F000] text-[#111318] text-sm font-bold border border-[#111318] shadow-ink hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4 stroke-[2.2]" />
                    <span>{lang === 'es' ? 'Consultar por WhatsApp' : 'Ask on WhatsApp'}</span>
                  </a>
                </Magnetic>

                <button
                  type="button"
                  onClick={() => onOpenTalkWithService('saas')}
                  data-cursor="pointer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#343A46] text-[#F5F6FA] text-sm font-semibold hover:bg-[#111318] transition-colors min-h-[44px]"
                >
                  <span>{lang === 'es' ? 'Solicitar diagnóstico' : 'Request Consultation'}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B7F000]" />
                </button>
              </div>
            </div>

            {/* Editorial "Próximamente: Casos Reales" Card */}
            <motion.div
              style={{ y: graphicY }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: WITT_EASE }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl bg-[#343A46] text-[#F5F6FA] border-2 border-[#111318] shadow-editorial-dark p-6 sm:p-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111318] text-[#B7F000] text-xs font-extrabold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{lang === 'es' ? 'Próximamente: Casos Reales' : 'Upcoming: Real Case Studies'}</span>
                </div>
                <h2 className="font-display-witt text-2xl sm:text-3xl font-extrabold text-[#FFFFFF] leading-tight">
                  {lang === 'es'
                    ? 'Cero maquetas ficticias: documentamos implementaciones reales.'
                    : 'Zero fake mockups: only real documented deployments.'}
                </h2>
                <p className="text-sm text-[#C9CDD5] leading-relaxed">
                  {lang === 'es'
                    ? 'Estamos publicando métricas e historias verificadas de clientes a medida que entran en producción. Mientras tanto, revisa nuestros 8 pilares de ejecución abajo o pídenos una demostración en vivo.'
                    : 'We are publishing verified client stories and outcomes as systems go live. Explore our 8 execution pillars below or request a live walkthrough.'}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <ServicesJourneySection lang={lang} onOpenTalkWithService={onOpenTalkWithService} />
    </div>
  );
}
