import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { SHOWCASE_PROJECTS_BY_LANG } from '../data/wittBrandData';
import { Magnetic, WITT_CURTAIN_EASE, WITT_EASE, WITT_SPRING } from '../lib/motion';
import type { Lang, PageRoute, ServiceId, ShowcaseProject } from '../types/wittBrand';

interface ProjectGridSectionProps {
  lang: Lang;
  projects?: ShowcaseProject[];
  showHeader?: boolean;
  showBridgeCta?: boolean;
  onNavigate?: (next: PageRoute) => void;
  onOpenTalkWithService: (serviceId?: ServiceId, context?: string) => void;
}

/**
 * Animation #7: Selected Works & /work Cards — Signature Curtain-Wipe Hover Swap (00:37–00:45, 01:37–01:53).
 * Diagonal/curved curtain wipe swaps default cover for secondary UI/editorial frame + kinetic bridge band.
 */
export function ProjectGridSection({
  lang,
  projects: customProjects,
  showHeader = true,
  showBridgeCta = true,
  onNavigate,
  onOpenTalkWithService,
}: ProjectGridSectionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ShowcaseProject | null>(null);

  const projects = customProjects ?? SHOWCASE_PROJECTS_BY_LANG[lang];

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProject]);

  return (
    <section data-cursor-theme="light" className="py-20 sm:py-28 bg-[#F5F6FA]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        {showHeader && (
          <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-4 mb-12 sm:mb-16">
            <div className="lg:col-span-3 flex items-center gap-3">
              <span className="witt-kicker-bar" />
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-[#343A46]">
                {lang === 'es' ? 'TRABAJOS SELECCIONADOS' : 'SELECTED WORKS'}
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: WITT_EASE }}
              className="lg:col-span-6 text-left lg:text-center"
            >
              <h2 className="font-display-witt font-extrabold uppercase text-[#111318] text-5xl sm:text-6xl lg:text-[74px] leading-[0.95] tracking-[-0.03em]">
                {lang === 'es' ? (
                  <>
                    SISTEMAS QUE
                    <br />
                    RESUELVEN
                  </>
                ) : (
                  <>
                    SOLUTIONS
                    <br />
                    THAT WORK
                  </>
                )}
              </h2>
            </motion.div>

            <div className="lg:col-span-3 hidden lg:flex justify-end pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#69707E]">
                {lang === 'es' ? 'Pasa el cursor sobre cada tarjeta' : 'Hover cards to inspect'}
              </span>
            </div>
          </div>
        )}

        {/* 3-Column Card Grid with Curtain-Wipe Hover Swap */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {projects.map((project, idx) => {
            const isHovered = hoveredId === project.id;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: WITT_EASE }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === project.id ? null : prev))}
                onFocus={() => setHoveredId(project.id)}
                onBlur={() => setHoveredId((prev) => (prev === project.id ? null : prev))}
                className="group rounded-[26px] bg-[#FFFFFF] border border-[#DCE0E7] shadow-editorial overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-[#111318]"
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  data-cursor="view"
                  data-cursor-label={lang === 'es' ? 'Explorar ↗' : 'Inspect ↗'}
                  className="text-left flex flex-col flex-1 focus:outline-none"
                >
                  {/* Visual Stage: Locked 4:3 Ratio + Diagonal/Curved Curtain Wipe */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECEAE7]">
                    {/* Primary Image */}
                    <img
                      src={project.primaryImage}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />

                    {/* Acid Green Diagonal Leading Wipe Edge */}
                    <motion.div
                      aria-hidden="true"
                      initial={false}
                      animate={{
                        x: isHovered ? '115%' : '-125%',
                        skewX: -18,
                      }}
                      transition={{ duration: 0.56, ease: WITT_CURTAIN_EASE }}
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-[#B7F000] z-20"
                    />

                    {/* Secondary Curtain Layer Revealed via Animated Polygon Clip-Path */}
                    <motion.div
                      initial={false}
                      animate={{
                        clipPath: isHovered
                          ? 'polygon(-15% 0%, 118% 0%, 118% 100%, -15% 100%)'
                          : 'polygon(-30% 0%, -12% 0%, -30% 100%, -45% 100%)',
                      }}
                      transition={{ duration: 0.52, ease: WITT_CURTAIN_EASE }}
                      className="absolute inset-0 z-10 bg-[#111318]"
                    >
                      <img
                        src={project.secondaryImage}
                        alt={project.secondaryTitle}
                        className="w-full h-full object-cover opacity-55"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111318]/95 via-[#111318]/75 to-[#343A46]/45 p-5 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-1 rounded-md bg-[#B7F000] text-[#111318] text-[10px] font-extrabold uppercase tracking-wider">
                            {project.secondaryTitle}
                          </span>
                          <span className="text-[11px] font-bold text-[#F5F6FA]/80">witt system</span>
                        </div>
                        <div className="space-y-2">
                          <p className="text-xs sm:text-sm font-medium text-[#F5F6FA] leading-snug">
                            {project.tagline}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {project.secondaryMetrics.map((m) => (
                              <span
                                key={m}
                                className="px-2 py-0.5 rounded-full bg-[#343A46] border border-[#B7F000]/45 text-[10px] font-bold text-[#B7F000]"
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Card Footer Metadata Bar */}
                  <div className="p-5 flex items-center justify-between gap-3 bg-[#FFFFFF] border-t border-[#DCE0E7]">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-display-witt text-xs font-extrabold shrink-0 border ${
                          project.accentStyle === 'acid'
                            ? 'bg-[#B7F000] text-[#111318] border-[#111318]'
                            : 'bg-[#343A46] text-[#F5F6FA] border-[#111318]'
                        }`}
                      >
                        {project.monogram}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display-witt text-lg font-extrabold text-[#111318] truncate leading-tight">
                          {project.title}
                        </h3>
                        <p className="text-xs font-semibold text-[#69707E] truncate mt-0.5">
                          {project.category}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isHovered
                          ? 'bg-[#B7F000] text-[#111318] border-[#111318] rotate-45 scale-105'
                          : 'bg-[#F5F6FA] text-[#343A46] border-[#DCE0E7]'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4 stroke-[2.3]" />
                    </span>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>

        {/* Kinetic "We could keep going..." Bridge Band */}
        {showBridgeCta && onNavigate && (
          <div className="mt-16 sm:mt-20 rounded-3xl bg-[#FFFFFF] border border-[#DCE0E7] p-8 sm:p-12 shadow-editorial flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative overflow-hidden">
            <div className="relative z-10 space-y-3 max-w-[680px]">
              <div className="flex flex-wrap items-center gap-2">
                <motion.span
                  initial={{ opacity: 0, scale: 0.75, rotate: -6 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={WITT_SPRING}
                  className="px-3 py-1 rounded-full bg-[#B7F000] text-[#111318] border border-[#111318] text-xs font-extrabold uppercase"
                >
                  {lang === 'es' ? '+ Sistemas a medida' : '+ Custom Systems'}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, scale: 0.75, rotate: 6 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 3 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: 0.08, ...WITT_SPRING }}
                  className="px-3 py-1 rounded-full bg-[#343A46] text-[#F5F6FA] text-xs font-extrabold uppercase"
                >
                  {lang === 'es' ? '+ Crecimiento medible' : '+ Measurable Growth'}
                </motion.span>
              </div>
              <h3 className="font-display-witt text-3xl sm:text-5xl font-extrabold uppercase text-[#111318] leading-[0.98]">
                {lang === 'es'
                  ? 'Podríamos seguir mostrando casos...'
                  : 'We could keep going...'}
              </h3>
              <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
                {lang === 'es'
                  ? 'Explora el catálogo completo de soluciones digitales, automatización e identidad en nuestra sección de Proyectos.'
                  : 'Browse the full showcase of SaaS products, web platforms, and growth systems on our Work page.'}
              </p>
            </div>

            <Magnetic strength={7}>
              <button
                type="button"
                onClick={() => onNavigate('work')}
                data-cursor="pointer"
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#111318] text-[#F5F6FA] text-sm sm:text-base font-bold hover:bg-[#343A46] transition-colors shadow-lg shrink-0"
              >
                <span>
                  {lang === 'es' ? 'Ver todos los proyectos' : 'See all projects'}
                </span>
                <span className="w-10 h-10 rounded-full bg-[#B7F000] text-[#111318] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                </span>
              </button>
            </Magnetic>
          </div>
        )}
      </div>

      {/* Spring Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            key="witt-project-modal"
            data-cursor-theme="dark"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveProject(null);
            }}
            className="fixed inset-0 z-[85] bg-[#111318]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              data-cursor-theme="light"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={WITT_SPRING}
              className="relative w-full max-w-[820px] rounded-3xl bg-[#F5F6FA] text-[#111318] border border-[#DCE0E7] shadow-editorial-dark overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label={lang === 'es' ? 'Cerrar' : 'Close'}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#DCE0E7] text-[#111318] flex items-center justify-center hover:bg-[#B7F000] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-6 aspect-[4/3] md:aspect-auto bg-[#ECEAE7] overflow-hidden">
                  <img
                    src={activeProject.primaryImage}
                    alt={activeProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#B7F000] text-[#111318] text-xs font-extrabold uppercase tracking-wider border border-[#111318]">
                      {activeProject.category}
                    </span>
                    <h3 className="font-display-witt text-3xl font-extrabold text-[#111318] leading-tight">
                      {activeProject.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#343A46] leading-relaxed">
                      {activeProject.summary}
                    </p>
                    <ul className="space-y-2 pt-2 border-t border-[#DCE0E7]">
                      {activeProject.secondaryMetrics.map((m) => (
                        <li key={m} className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111318]">
                          <CheckCircle2 className="w-4 h-4 text-[#343A46] shrink-0" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const srv = activeProject.serviceId;
                      const title = activeProject.title;
                      setActiveProject(null);
                      onOpenTalkWithService(
                        srv,
                        lang === 'es'
                          ? `Me interesa una implementación similar a "${title}".`
                          : `Interested in a solution similar to "${title}".`
                      );
                    }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#111318] text-[#F5F6FA] text-sm font-bold hover:bg-[#343A46] transition-colors"
                  >
                    <span>
                      {lang === 'es' ? 'Cotizar esta solución' : 'Scope a similar system'}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#B7F000]" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
