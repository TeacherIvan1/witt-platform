import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  Globe,
  GraduationCap,
  Layers,
  Megaphone,
  Palette,
  Search,
  Workflow,
} from 'lucide-react';
import { SERVICE_JOURNEY_BY_LANG } from '../data/wittBrandData';
import { WITT_EASE } from '../lib/motion';
import type { Lang, ServiceId, ServiceJourneyIcon } from '../types/wittBrand';

interface ServicesJourneySectionProps {
  lang: Lang;
  onOpenTalkWithService: (serviceId: ServiceId, context?: string) => void;
}

const WINDING_PATH_D =
  'M 150 30 C 260 110, 40 210, 150 300 C 260 390, 40 490, 150 580 C 260 670, 40 770, 150 860 C 260 950, 40 1050, 150 1140 C 260 1230, 40 1330, 150 1420';

function ServicePillarIcon({ name }: { name: ServiceJourneyIcon }) {
  const cls = 'w-5 h-5 text-[#111318] stroke-[2.2]';
  switch (name) {
    case 'saas':
      return <Layers className={cls} />;
    case 'web':
      return <Globe className={cls} />;
    case 'automation':
      return <Workflow className={cls} />;
    case 'brand':
      return <Palette className={cls} />;
    case 'seo':
      return <Search className={cls} />;
    case 'metrics':
      return <BarChart3 className={cls} />;
    case 'ads':
      return <Megaphone className={cls} />;
    case 'training':
      return <GraduationCap className={cls} />;
  }
}

/**
 * Animation #8: Scroll-Drawn Winding SVG Services Journey (00:47–00:59).
 * Continuous winding SVG stroke (pathLength scrubbed to scroll) with a live leading marker
 * anchoring all 8 WItt pillars along alternating speech-bubble cards.
 */
export function ServicesJourneySection({ lang, onOpenTalkWithService }: ServicesJourneySectionProps) {
  const journeyRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reduced = useReducedMotion();
  const [markerPos, setMarkerPos] = useState({ x: 150, y: 30 });

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ['start 0.72', 'end 0.55'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.5,
  });

  useEffect(() => {
    if (reduced && pathRef.current) {
      const len = pathRef.current.getTotalLength();
      const pt = pathRef.current.getPointAtLength(len);
      setMarkerPos({ x: pt.x, y: pt.y });
    }
  }, [reduced]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (reduced || !pathRef.current) return;
    const clamped = Math.max(0, Math.min(1, latest));
    const len = pathRef.current.getTotalLength();
    if (len > 0) {
      const pt = pathRef.current.getPointAtLength(clamped * len);
      setMarkerPos({ x: pt.x, y: pt.y });
    }
  });

  const pillars = SERVICE_JOURNEY_BY_LANG[lang];

  return (
    <section
      ref={journeyRef}
      data-cursor-theme="light"
      className="py-20 sm:py-28 lg:py-32 bg-[#FFFFFF] border-t border-[#DCE0E7]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-4 mb-14 sm:mb-20">
          <div className="lg:col-span-3 flex items-center gap-3">
            <span className="witt-kicker-bar" />
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-[#343A46]">
              {lang === 'es' ? 'RUTA DE SERVICIOS' : 'OUR SERVICES'}
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: WITT_EASE }}
            className="lg:col-span-6 text-left lg:text-center space-y-3"
          >
            <h2 className="font-display-witt font-extrabold uppercase text-[#111318] text-4xl sm:text-6xl lg:text-[72px] leading-[0.96] tracking-[-0.03em]">
              {lang === 'es' ? (
                <>
                  8 PILARES DE
                  <br />
                  EJECUCIÓN
                </>
              ) : (
                <>
                  8 PILLARS OF
                  <br />
                  EXECUTION
                </>
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#525866] max-w-[540px] mx-auto">
              {lang === 'es'
                ? 'Del software SaaS y la web diaria hasta la indexación en Google, métricas, pauta y capacitación.'
                : 'From modular SaaS and managed web systems to Google indexing, metrics telemetry, paid ads, and training.'}
            </p>
          </motion.div>

          <div className="lg:col-span-3 hidden lg:flex justify-end pt-2">
            <span className="px-3.5 py-1.5 rounded-full bg-[#B7F000] text-[#111318] border border-[#111318] text-xs font-extrabold uppercase">
              Whatever It Takes
            </span>
          </div>
        </div>

        {/* Desktop Winding SVG Path + Alternating Speech-Bubble Cards */}
        <div className="relative">
          {/* Central Continuous Winding SVG Line (Desktop lg+) */}
          <div className="hidden lg:block pointer-events-none absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[300px] z-0">
            <svg
              viewBox="0 0 300 1450"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
              preserveAspectRatio="none"
            >
              {/* Subtle guide track */}
              <path
                d={WINDING_PATH_D}
                stroke="#DCE0E7"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray="10 14"
              />
              {/* Scroll-drawn Graphite stroke */}
              <motion.path
                ref={pathRef}
                d={WINDING_PATH_D}
                stroke="#343A46"
                strokeWidth="14"
                strokeLinecap="round"
                style={reduced ? undefined : { pathLength: smoothProgress }}
              />
              {/* Inner Acid Green kinetic core */}
              <motion.path
                d={WINDING_PATH_D}
                stroke="#B7F000"
                strokeWidth="4"
                strokeLinecap="round"
                style={reduced ? undefined : { pathLength: smoothProgress }}
              />
              {/* Live Leading Marker Dot */}
              <g transform={`translate(${markerPos.x}, ${markerPos.y})`}>
                <circle r="14" fill="#B7F000" fillOpacity="0.35" />
                <circle r="8" fill="#B7F000" stroke="#111318" strokeWidth="3" />
              </g>
            </svg>
          </div>

          {/* Mobile left progress spine */}
          <div className="lg:hidden pointer-events-none absolute left-5 top-0 bottom-0 w-1 bg-[#DCE0E7] rounded-full overflow-hidden">
            <motion.div
              style={reduced ? undefined : { scaleY: smoothProgress }}
              className="w-full h-full bg-[#B7F000] origin-top"
            />
          </div>

          <div className="relative z-10 space-y-6 sm:space-y-8 lg:space-y-6">
            {pillars.map((pillar, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={pillar.id}
                  className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 pl-10 lg:pl-0"
                >
                  <div
                    className={`lg:col-span-5 ${
                      isLeft ? 'lg:col-start-1' : 'lg:col-start-8'
                    }`}
                  >
                    <motion.button
                      type="button"
                      onClick={() =>
                        onOpenTalkWithService(
                          pillar.serviceId,
                          lang === 'es'
                            ? `Consulta sobre pilar ${pillar.index}: ${pillar.title}.`
                            : `Inquiry for pillar ${pillar.index}: ${pillar.title}.`
                        )
                      }
                      data-cursor="pointer"
                      initial={{
                        opacity: 0,
                        y: 22,
                        rotate: reduced ? 0 : isLeft ? -1.4 : 1.4,
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                        rotate: reduced ? 0 : isLeft ? -0.8 : 0.8,
                      }}
                      whileHover={reduced ? undefined : { y: -4, rotate: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.5, ease: WITT_EASE }}
                      className="group relative w-full text-left rounded-[24px] bg-[#F5F6FA] hover:bg-[#FFFFFF] border border-[#DCE0E7] hover:border-[#111318] p-6 sm:p-7 shadow-editorial transition-colors"
                    >
                      {/* Speech-bubble pointer triangle toward center stroke */}
                      <span
                        aria-hidden="true"
                        className={`hidden lg:block absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-[#F5F6FA] group-hover:bg-[#FFFFFF] border-[#DCE0E7] group-hover:border-[#111318] rotate-45 transition-colors ${
                          isLeft
                            ? '-right-2 border-t border-r'
                            : '-left-2 border-b border-l'
                        }`}
                      />

                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className="w-11 h-11 rounded-2xl bg-[#B7F000] border border-[#111318] flex items-center justify-center shadow-sm shrink-0">
                            <ServicePillarIcon name={pillar.iconName} />
                          </span>
                          <div>
                            <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#69707E]">
                              {pillar.index} · {pillar.subtitle}
                            </div>
                            <h3 className="font-display-witt text-xl sm:text-2xl font-extrabold text-[#111318] leading-tight">
                              {pillar.title}
                            </h3>
                          </div>
                        </div>

                        <span className="w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#DCE0E7] group-hover:bg-[#343A46] group-hover:text-[#B7F000] group-hover:border-[#343A46] flex items-center justify-center transition-all shrink-0">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>

                      <p className="mt-3.5 text-sm text-[#343A46]/90 leading-relaxed">
                        {pillar.description}
                      </p>

                      <div className="mt-4 pt-3 border-t border-[#DCE0E7] flex items-center justify-between text-xs font-bold text-[#343A46]">
                        <span>{pillar.deliverable}</span>
                        <span className="text-[#111318] group-hover:underline">
                          {lang === 'es' ? 'Consultar →' : 'Scope →'}
                        </span>
                      </div>
                    </motion.button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
