import { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SHOWCASE_PROJECTS_BY_LANG } from '../data/wittBrandData';
import { WITT_EASE, WITT_SPRING } from '../lib/motion';
import type { Lang, ProjectCategoryFilter, ServiceId } from '../types/wittBrand';
import { ProjectGridSection } from './ProjectGridSection';

interface WorkPageProps {
  lang: Lang;
  onOpenTalkWithService: (serviceId?: ServiceId, context?: string) => void;
}

/**
 * Animation #12: Work Page (/work) Hero (01:32–01:35) + Filterable Hover-Wipe Grid.
 */
export function WorkPage({ lang, onOpenTalkWithService }: WorkPageProps) {
  const [filter, setFilter] = useState<ProjectCategoryFilter>('all');
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const graphicY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  const allProjects = SHOWCASE_PROJECTS_BY_LANG[lang];
  const filteredProjects = useMemo(() => {
    if (filter === 'all') return allProjects;
    return allProjects.filter((p) => p.categoryId === filter);
  }, [allProjects, filter]);

  const filters: { id: ProjectCategoryFilter; es: string; en: string }[] = [
    { id: 'all', es: 'Todos', en: 'All Work' },
    { id: 'saas', es: 'Software SaaS', en: 'SaaS Software' },
    { id: 'web', es: 'Web & Capacitación', en: 'Web & Training' },
    { id: 'automation', es: 'Automatización', en: 'Automation' },
    { id: 'brand-growth', es: 'Marca, SEO & Ads', en: 'Brand, SEO & Ads' },
  ];

  return (
    <div data-cursor-theme="light">
      <section
        ref={heroRef}
        className="relative pt-28 sm:pt-32 lg:pt-36 pb-10 sm:pb-14 bg-[#F5F6FA] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute -left-24 top-10 w-64 h-[420px] bg-[#343A46]/[0.05] rotate-[35deg] rounded-3xl"
        />

        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <motion.span
                  initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: -3 }}
                  transition={{ delay: 0.12, ...WITT_SPRING }}
                  className="px-3.5 py-1 rounded-full bg-[#B7F000] text-[#111318] border border-[#111318] text-xs font-extrabold uppercase shadow-ink"
                >
                  {lang === 'es' ? 'Portafolio & Arquitecturas' : 'Work & Architectures'}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, scale: 0.7, rotate: 6 }}
                  animate={{ opacity: 1, scale: 1, rotate: 2.5 }}
                  transition={{ delay: 0.2, ...WITT_SPRING }}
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
                  className="font-display-witt font-extrabold uppercase text-[#111318] text-5xl sm:text-7xl lg:text-[78px] leading-[0.95] tracking-[-0.035em]"
                >
                  {lang === 'es' ? (
                    <>
                      PROYECTOS QUE{' '}
                      <span className="inline-block bg-[#B7F000] px-3 sm:px-4 rounded-xl border border-[#111318] shadow-ink">
                        ESCALAN
                      </span>
                    </>
                  ) : (
                    <>
                      WORK BUILT TO{' '}
                      <span className="inline-block bg-[#B7F000] px-3 sm:px-4 rounded-xl border border-[#111318] shadow-ink">
                        PERFORM
                      </span>
                    </>
                  )}
                </motion.h1>
              </div>

              <p className="text-base sm:text-xl text-[#343A46]/90 max-w-[620px] leading-relaxed font-medium">
                {lang === 'es'
                  ? 'Software SaaS B2B, plataformas web gestionadas, flujos automatizados, rediseño de marca, indexación en Google, métricas y campañas con capacitación incluida.'
                  : 'B2B SaaS products, managed web platforms, workflow automations, brand redesign, Google indexing, KPI tracking, and paid campaigns with full team training.'}
              </p>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {filters.map((f) => {
                  const active = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFilter(f.id)}
                      data-cursor="pointer"
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all ${
                        active
                          ? 'bg-[#343A46] text-[#F5F6FA] border-[#111318] shadow-sm'
                          : 'bg-[#FFFFFF] text-[#343A46] border-[#DCE0E7] hover:bg-[#B7F000] hover:text-[#111318] hover:border-[#111318]'
                      }`}
                    >
                      {f[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Layered Parallax Hero Illustration */}
            <motion.div
              style={{ y: graphicY }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.15, ease: WITT_EASE }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <svg
                viewBox="0 0 460 360"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full max-w-[420px] h-auto"
                role="img"
                aria-label={lang === 'es' ? 'Sistemas digitales witt' : 'witt digital systems graphic'}
              >
                <rect
                  x="48"
                  y="34"
                  width="364"
                  height="236"
                  rx="26"
                  fill="#343A46"
                  stroke="#111318"
                  strokeWidth="5"
                />
                <circle cx="88" cy="68" r="7" fill="#B7F000" />
                <circle cx="110" cy="68" r="7" fill="#F5F6FA" fillOpacity="0.4" />
                <circle cx="132" cy="68" r="7" fill="#F5F6FA" fillOpacity="0.4" />
                <rect x="78" y="100" width="170" height="24" rx="8" fill="#B7F000" />
                <rect x="78" y="138" width="290" height="14" rx="7" fill="#F5F6FA" fillOpacity="0.85" />
                <rect x="78" y="164" width="230" height="14" rx="7" fill="#F5F6FA" fillOpacity="0.45" />
                <rect x="78" y="198" width="120" height="42" rx="14" fill="#FFFFFF" />
                <rect x="212" y="198" width="160" height="42" rx="14" fill="#111318" stroke="#B7F000" strokeWidth="3" />

                <motion.g
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <rect
                    x="22"
                    y="214"
                    width="196"
                    height="98"
                    rx="20"
                    fill="#FFFFFF"
                    stroke="#111318"
                    strokeWidth="4.5"
                  />
                  <rect x="42" y="236" width="66" height="16" rx="8" fill="#B7F000" stroke="#111318" strokeWidth="2.5" />
                  <rect x="42" y="264" width="148" height="10" rx="5" fill="#343A46" />
                  <rect x="42" y="282" width="108" height="10" rx="5" fill="#DCE0E7" />
                </motion.g>
              </svg>
            </motion.div>
          </div>
        </div>
      </section>

      <ProjectGridSection
        lang={lang}
        projects={filteredProjects}
        showHeader={false}
        showBridgeCta={false}
        onOpenTalkWithService={onOpenTalkWithService}
      />
    </div>
  );
}
