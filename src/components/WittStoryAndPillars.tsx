import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  SECTORS_BY_LANG,
  VALUES_BY_LANG,
  WORK_DIMENSIONS_BY_LANG,
} from '../data/wittBrandData';
import type { Lang, SectorId } from '../types/wittBrand';

interface WittStoryAndPillarsProps {
  lang: Lang;
  onOpenTalkWithContext: (contextNote?: string) => void;
}

export function WittStoryAndPillars({ lang, onOpenTalkWithContext }: WittStoryAndPillarsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.45'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.6,
  });
  const ribbonShift = useTransform(smoothScroll, [0, 1], [-45, 55]);
  const illuLeftY = useTransform(smoothScroll, [0, 1], [-20, 32]);
  const illuRightY = useTransform(smoothScroll, [0, 1], [28, -28]);

  const dimensions = WORK_DIMENSIONS_BY_LANG[lang];
  const values = VALUES_BY_LANG[lang];
  const sectors = SECTORS_BY_LANG[lang];
  const [selectedSectorId, setSelectedSectorId] = useState<SectorId>('gastronomia');
  const activeSector = sectors.find((s) => s.id === selectedSectorId) ?? sectors[0];

  return (
    <section
      id="nosotros"
      ref={containerRef}
      data-cursor-theme="light"
      className="relative py-16 sm:py-24 lg:py-28 bg-[#F5F6FA] overflow-hidden"
    >
      {/* Continuous Graphite serpentine ribbon scrubbing pathLength + vertical parallax (Animation #13) */}
      <motion.svg
        style={{ y: ribbonShift }}
        viewBox="0 0 1440 1320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 w-full h-full opacity-95"
      >
        <path
          d="M780 -40 C860 180, 690 360, 380 430 C120 490, 40 620, 140 760 C270 940, 1120 560, 1220 880 C1295 1120, 930 1280, 660 1180 C490 1118, 370 1190, 320 1340"
          stroke="#DCE0E7"
          strokeWidth="82"
          strokeLinecap="round"
          className="hidden md:block"
        />
        <motion.path
          d="M780 -40 C860 180, 690 360, 380 430 C120 490, 40 620, 140 760 C270 940, 1120 560, 1220 880 C1295 1120, 930 1280, 660 1180 C490 1118, 370 1190, 320 1340"
          stroke="#343A46"
          strokeWidth="82"
          strokeLinecap="round"
          style={{ pathLength: smoothScroll }}
          className="hidden md:block"
        />
        <motion.path
          d="M380 430 C210 470, 95 555, 110 675"
          stroke="#B7F000"
          strokeWidth="16"
          strokeLinecap="round"
          style={{ pathLength: smoothScroll }}
          className="hidden md:block"
        />
      </motion.svg>

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-24 sm:space-y-32">
        {/* STORY 01: PROPÓSITO Y ORIGEN */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            style={{ y: illuLeftY }}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex justify-center"
          >
            {/* Illustration: Hands balancing Digital Tools (Web, Reservas, Capacitación) */}
            <svg
              viewBox="0 0 540 440"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full max-w-[490px] h-auto"
              role="img"
              aria-label={
                lang === 'es'
                  ? 'Ilustración de manos equilibrando diseño, tecnología y capacitación'
                  : 'Illustration of hands balancing design, technology, and training'
              }
            >
              <path
                d="M326 42 C356 20, 396 50, 380 86 L340 134 C324 128, 304 114, 294 98 Z"
                fill="#343A46"
                stroke="#111318"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              <path
                d="M294 102 C272 114, 250 138, 250 162 C250 174, 266 176, 274 164 L286 144 C282 162, 278 184, 290 186 C302 188, 310 170, 314 152 C318 164, 326 172, 336 164 C346 154, 344 134, 334 118 Z"
                fill="#F5F6FA"
                stroke="#111318"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              <polygon
                points="116,220 172,188 202,232 146,262"
                fill="#B7F000"
                stroke="#111318"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <polygon
                points="232,196 296,216 266,264 204,244"
                fill="#FFFFFF"
                stroke="#111318"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <ellipse
                cx="342"
                cy="252"
                rx="32"
                ry="44"
                transform="rotate(-18 342 252)"
                fill="#343A46"
                stroke="#111318"
                strokeWidth="4"
              />
              <circle cx="176" cy="284" r="24" fill="#B7F000" stroke="#111318" strokeWidth="4" />
              <polygon
                points="196,268 296,306 206,312"
                fill="#343A46"
                stroke="#111318"
                strokeWidth="4"
                strokeLinejoin="round"
              />

              <g transform="rotate(-14 256 196)">
                <rect x="192" y="178" width="132" height="34" rx="17" fill="#111318" />
                <text
                  x="258"
                  y="200"
                  textAnchor="middle"
                  fill="#B7F000"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                >
                  {lang === 'es' ? 'capacitación' : 'training'}
                </text>
              </g>
              <g transform="rotate(-2 152 246)">
                <rect x="104" y="230" width="96" height="32" rx="16" fill="#111318" />
                <text
                  x="152"
                  y="251"
                  textAnchor="middle"
                  fill="#F5F6FA"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                >
                  {lang === 'es' ? 'soluciones' : 'solutions'}
                </text>
              </g>
              <g transform="rotate(-22 276 268)">
                <rect x="218" y="252" width="118" height="32" rx="16" fill="#111318" />
                <text
                  x="277"
                  y="273"
                  textAnchor="middle"
                  fill="#F5F6FA"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                >
                  {lang === 'es' ? 'autonomía' : 'autonomy'}
                </text>
              </g>

              <rect
                x="130"
                y="310"
                width="228"
                height="12"
                rx="6"
                fill="#F5F6FA"
                stroke="#111318"
                strokeWidth="4"
              />
              <path
                d="M78 418 L118 344 L154 358 L124 426 Z"
                fill="#343A46"
                stroke="#111318"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              <path
                d="M118 346 C138 326, 184 318, 212 324 C216 338, 198 352, 174 356 L152 362 Z"
                fill="#F5F6FA"
                stroke="#111318"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              <path
                d="M418 416 L396 364 L444 352 L462 404 Z"
                fill="#111318"
                stroke="#111318"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M366 292 C394 276, 434 294, 436 332 C438 356, 424 374, 394 374 C366 374, 344 354, 354 328 C360 314, 378 314, 384 326 C390 338, 404 334, 402 320 C398 308, 378 302, 366 292 Z"
                fill="#F5F6FA"
                stroke="#111318"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-5 bg-[#FFFFFF]/95 border border-[#DCE0E7] shadow-editorial p-7 sm:p-10 rounded-3xl"
          >
            <div className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#343A46]">
              <span className="witt-kicker-bar" />
              <span>{lang === 'es' ? 'CONCEPTO DE MARCA' : 'BRAND PURPOSE'}</span>
            </div>
            <h2 className="font-display-witt text-3xl sm:text-5xl font-extrabold text-[#111318] leading-[1.05]">
              {lang === 'es'
                ? 'La tecnología tiene sentido cuando hace que las cosas sucedan.'
                : 'Technology makes sense when it makes real work happen.'}
            </h2>
            <p className="text-[#343A46]/85 text-base sm:text-lg leading-[1.65]">
              {lang === 'es' ? (
                <>
                  <strong>witt (Whatever It Takes)</strong> nace para convertir el diseño, la web,
                  las aplicaciones a medida y la automatización en herramientas prácticas y
                  accesibles para negocios y emprendedores. Además de desarrollar e implementar
                  cada solución, acompañamos a tu equipo con capacitación para que la aproveche
                  todos los días.
                </>
              ) : (
                <>
                  <strong>witt (Whatever It Takes)</strong> turns design, web engineering, custom
                  business systems, and automation into practical tools teams use every day—backed
                  by direct training so your staff manages them comfortably.
                </>
              )}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {values.map((val) => (
                <span
                  key={val}
                  className="px-3 py-1 rounded-md bg-[#F5F6FA] border border-[#DCE0E7] text-xs font-semibold text-[#343A46]"
                >
                  {val}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* STORY 02 + 3 WORK DIMENSIONS (DESARROLLAR · IMPLEMENTAR · CAPACITAR) */}
        <div id="soluciones" className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 space-y-5 bg-[#FFFFFF]/95 border border-[#DCE0E7] shadow-editorial p-7 sm:p-10 rounded-3xl order-2 lg:order-1"
            >
              <div className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#343A46]">
                <span className="witt-kicker-bar" />
                <span>{lang === 'es' ? 'ENFOQUE DE TRABAJO' : 'HOW WE WORK'}</span>
              </div>
              <h2 className="font-display-witt text-3xl sm:text-5xl font-extrabold text-[#111318] leading-[1.05]">
                {lang === 'es'
                  ? 'La relación no termina el día que se publica.'
                  : 'Our job does not end on launch day.'}
              </h2>
              <p className="text-[#343A46]/85 text-base sm:text-lg leading-[1.65]">
                {lang === 'es'
                  ? 'Unimos cercanía y compromiso en cuatro pasos claros: desarrollamos la solución correcta, la implementamos en tu operación, capacitamos a tu equipo para gestionarla y respaldamos la herramienta con soporte y mantenimiento.'
                  : 'We stay close—four founders working directly with your business to build the right tool, implement it into daily workflows, train your team, and keep it running reliably.'}
              </p>
            </motion.div>

            <motion.div
              style={{ y: illuRightY }}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-6 flex justify-center order-1 lg:order-2"
            >
              {/* Illustration: 4 Studio Chairs in Graphite, Acid Green & Off White */}
              <svg
                viewBox="0 0 580 430"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full max-w-[520px] h-auto"
                role="img"
                aria-label={
                  lang === 'es'
                    ? 'Cuatro sillas de estudio representando a los cuatro fundadores de witt'
                    : 'Four studio chairs representing the four witt founders'
                }
              >
                <path
                  d="M112 372 L248 296 L464 318 L528 380 C538 396, 514 414, 482 406 L444 374 L218 390 L132 394 Z"
                  fill="#111318"
                />
                <rect
                  x="266"
                  y="54"
                  width="126"
                  height="118"
                  rx="46"
                  fill="#FFFFFF"
                  stroke="#111318"
                  strokeWidth="5"
                />
                <ellipse cx="322" cy="212" rx="68" ry="30" fill="#FFFFFF" stroke="#111318" strokeWidth="5" />
                <line x1="322" y1="242" x2="322" y2="296" stroke="#111318" strokeWidth="7" />

                <path
                  d="M398 154 L478 138 C494 136, 504 150, 502 170 L492 252 L416 268 L398 154 Z"
                  fill="#B7F000"
                  stroke="#111318"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <path
                  d="M342 268 L442 252 L478 290 L380 310 Z"
                  fill="#FFFFFF"
                  stroke="#111318"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <path
                  d="M412 308 L412 346 M412 346 L362 374 M412 346 L466 374 M412 346 L420 392"
                  stroke="#111318"
                  strokeWidth="7"
                  strokeLinecap="round"
                />

                <path
                  d="M84 114 C82 94, 102 82, 184 74 C202 72, 212 86, 216 112 L236 226 L128 242 C108 244, 94 230, 92 210 Z"
                  fill="#343A46"
                  stroke="#111318"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <rect
                  x="114"
                  y="108"
                  width="74"
                  height="28"
                  rx="10"
                  transform="rotate(-5 114 108)"
                  fill="#B7F000"
                  stroke="#111318"
                  strokeWidth="4.5"
                />
                <path
                  d="M126 244 C156 220, 232 216, 294 242 C314 252, 312 278, 286 288 C236 308, 160 304, 126 276 Z"
                  fill="#343A46"
                  stroke="#111318"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <rect
                  x="134"
                  y="222"
                  width="82"
                  height="24"
                  rx="12"
                  transform="rotate(8 134 222)"
                  fill="#FFFFFF"
                  stroke="#111318"
                  strokeWidth="4.5"
                />
                <path
                  d="M214 300 L214 342 M214 342 L134 382 M214 342 L288 378 M214 342 L202 396"
                  stroke="#111318"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
                <path
                  d="M214 342 L134 382 M214 342 L288 378 M214 342 L202 396"
                  stroke="#B7F000"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />

                <ellipse cx="326" cy="316" rx="44" ry="18" fill="#343A46" stroke="#111318" strokeWidth="4.5" />
                <line x1="306" y1="332" x2="294" y2="386" stroke="#111318" strokeWidth="6" strokeLinecap="round" />
                <line x1="346" y1="332" x2="358" y2="386" stroke="#111318" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </motion.div>
          </div>

          {/* 3 Work Dimension Cards: Desarrollar · Implementar · Capacitar y Soportar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dimensions.map((dim, idx) => (
              <motion.article
                key={dim.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`rounded-2xl p-7 border flex flex-col justify-between gap-6 ${
                  idx === 2
                    ? 'bg-[#111318] text-[#F5F6FA] border-[#111318] shadow-editorial-dark'
                    : 'bg-[#FFFFFF] text-[#343A46] border-[#DCE0E7] shadow-editorial'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase">
                      <span className="witt-kicker-bar" />
                      <span>{dim.index}</span>
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded text-[11px] font-bold uppercase ${
                        idx === 2
                          ? 'bg-[#B7F000] text-[#111318]'
                          : 'bg-[#F5F6FA] text-[#343A46] border border-[#DCE0E7]'
                      }`}
                    >
                      {dim.title}
                    </span>
                  </div>
                  <h3
                    className={`font-display-witt text-2xl font-extrabold ${
                      idx === 2 ? 'text-[#F5F6FA]' : 'text-[#111318]'
                    }`}
                  >
                    {dim.subtitle}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      idx === 2 ? 'text-[#C9CDD5]' : 'text-[#525866]'
                    }`}
                  >
                    {dim.description}
                  </p>
                </div>
                <ul className="space-y-2 pt-3 border-t border-current/15">
                  {dim.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs font-semibold">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          idx === 2 ? 'text-[#B7F000]' : 'text-[#343A46]'
                        }`}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>

        {/* 7 OFFICIAL SECTORS + B2B/SAAS INTERACTIVE SELECTOR */}
        <div
          id="sectores"
          className="rounded-3xl bg-[#FFFFFF] border border-[#DCE0E7] p-6 sm:p-10 shadow-editorial space-y-7"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#343A46]">
                <span className="witt-kicker-bar" />
                <span>{lang === 'es' ? 'SECTORES DE IMPACTO' : 'TARGET SECTORS'}</span>
              </div>
              <h3 className="font-display-witt text-2xl sm:text-4xl font-extrabold text-[#111318]">
                {lang === 'es'
                  ? 'Soluciones adaptadas a la operación real de cada rubro'
                  : 'Digital solutions tailored to how each industry operates'}
              </h3>
            </div>
            <span className="text-xs font-semibold text-[#69707E]">
              {lang === 'es'
                ? 'Selecciona un sector para ver sus herramientas'
                : 'Select a sector to inspect tools'}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {sectors.map((sector) => {
              const active = sector.id === activeSector.id;
              return (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => setSelectedSectorId(sector.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                    active
                      ? 'bg-[#343A46] text-[#F5F6FA] border-[#343A46]'
                      : 'bg-[#F5F6FA] text-[#343A46] border-[#DCE0E7] hover:border-[#343A46]'
                  }`}
                >
                  {sector.name}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSector.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl bg-[#F5F6FA] border border-[#DCE0E7] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-8 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#69707E]">
                  {activeSector.examples}
                </div>
                <div className="font-display-witt text-2xl font-extrabold text-[#111318]">
                  {activeSector.name}
                </div>
                <p className="text-sm sm:text-base text-[#343A46] leading-relaxed">
                  {activeSector.needsSolved}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {activeSector.recommendedTools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 rounded-md bg-[#B7F000] text-[#111318] text-xs font-bold"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() =>
                    onOpenTalkWithContext(
                      lang === 'es'
                        ? `Sector de interés: ${activeSector.name} (${activeSector.examples}).`
                        : `Target sector: ${activeSector.name} (${activeSector.examples}).`
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#111318] text-[#F5F6FA] text-xs font-bold uppercase tracking-wider hover:bg-[#343A46] transition-colors"
                >
                  <span>
                    {lang === 'es'
                      ? `Consultar para ${activeSector.name}`
                      : `Scope for ${activeSector.name}`}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#B7F000]" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
