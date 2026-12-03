import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function StorySections() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const ribbonShift = useTransform(scrollYProgress, [0, 1], [-40, 60]);

  return (
    <section
      ref={containerRef}
      className="relative py-16 sm:py-24 lg:py-32 bg-[#F6F4EE] overflow-hidden"
    >
      {/* Continuous thick Electric Cobalt serpentine ribbon curving across both story sections */}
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
          stroke="#1A4BFF"
          strokeWidth="86"
          strokeLinecap="round"
          className="hidden md:block"
        />
      </motion.svg>

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-24 sm:space-y-36">
        {/* BLOCK 1: CÓMO EMPEZAMOS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex justify-center"
          >
            {/* Editorial illustration: Hands balancing SaaS, Crecimiento & Escala blocks */}
            <svg
              viewBox="0 0 540 440"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full max-w-[490px] h-auto"
              role="img"
              aria-label="Ilustración de manos equilibrando bloques de software SaaS, crecimiento y escala"
            >
              {/* Top descending hand */}
              <path
                d="M326 42 C356 20, 396 50, 380 86 L340 134 C324 128, 304 114, 294 98 Z"
                fill="#1A4BFF"
                stroke="#141413"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              <path
                d="M294 102 C272 114, 250 138, 250 162 C250 174, 266 176, 274 164 L286 144 C282 162, 278 184, 290 186 C302 188, 310 170, 314 152 C318 164, 326 172, 336 164 C346 154, 344 134, 334 118 Z"
                fill="#F6F4EE"
                stroke="#141413"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />

              {/* Geometric shapes piled on tray */}
              <polygon
                points="116,220 172,188 202,232 146,262"
                fill="#C8F53B"
                stroke="#141413"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <polygon
                points="232,196 296,216 266,264 204,244"
                fill="#FFFFFF"
                stroke="#141413"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <ellipse
                cx="342"
                cy="252"
                rx="32"
                ry="44"
                transform="rotate(-18 342 252)"
                fill="#1A4BFF"
                stroke="#141413"
                strokeWidth="4"
              />
              <circle cx="176" cy="284" r="24" fill="#C8F53B" stroke="#141413" strokeWidth="4" />
              <polygon
                points="196,268 296,306 206,312"
                fill="#1A4BFF"
                stroke="#141413"
                strokeWidth="4"
                strokeLinejoin="round"
              />

              {/* Floating Tilted Ink & Lime Pills in neutral Spanish */}
              <g transform="rotate(-14 256 196)">
                <rect x="198" y="178" width="124" height="34" rx="17" fill="#141413" />
                <text
                  x="260"
                  y="200"
                  textAnchor="middle"
                  fill="#C8F53B"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="Space Mono, monospace"
                >
                  crecimiento
                </text>
              </g>
              <g transform="rotate(-2 152 246)">
                <rect x="108" y="230" width="90" height="32" rx="16" fill="#141413" />
                <text
                  x="153"
                  y="251"
                  textAnchor="middle"
                  fill="#F6F4EE"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="Space Mono, monospace"
                >
                  saas
                </text>
              </g>
              <g transform="rotate(-22 276 268)">
                <rect x="224" y="252" width="104" height="32" rx="16" fill="#141413" />
                <text
                  x="276"
                  y="273"
                  textAnchor="middle"
                  fill="#F6F4EE"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="Space Mono, monospace"
                >
                  escala
                </text>
              </g>

              {/* Horizontal Balance Tray */}
              <rect
                x="130"
                y="310"
                width="228"
                height="12"
                rx="6"
                fill="#F6F4EE"
                stroke="#141413"
                strokeWidth="4"
              />

              {/* Bottom Left Supporting Hand */}
              <path
                d="M78 418 L118 344 L154 358 L124 426 Z"
                fill="#1A4BFF"
                stroke="#141413"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              <path
                d="M118 346 C138 326, 184 318, 212 324 C216 338, 198 352, 174 356 L152 362 Z"
                fill="#EAE6DC"
                stroke="#141413"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />

              {/* Bottom Right Steady Hand */}
              <path
                d="M418 416 L396 364 L444 352 L462 404 Z"
                fill="#141413"
                stroke="#141413"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M366 292 C394 276, 434 294, 436 332 C438 356, 424 374, 394 374 C366 374, 344 354, 354 328 C360 314, 378 314, 384 326 C390 338, 404 334, 402 320 C398 308, 378 302, 366 292 Z"
                fill="#EAE6DC"
                stroke="#141413"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 space-y-5 bg-[#F6F4EE]/95 border-2 border-[#141413] shadow-ink-lg p-6 sm:p-9 rounded-3xl"
          >
            <div className="inline-block px-3 py-1 rounded-full bg-[#C8F53B] border border-[#141413] font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#141413]">
              CÓMO EMPEZAMOS
            </div>
            <h2 className="font-display-witt text-3xl sm:text-5xl font-extrabold text-[#141413] leading-[1.04]">
              Cuatro constructores cansados del software a medias.
            </h2>
            <p className="text-[#4B4A45] text-lg sm:text-xl leading-[1.55] font-medium">
              Después de ver demasiadas empresas estancadas entre fábricas de código lentas,
              agencias desconectadas del negocio y campañas sin medición confiable, nos unimos bajo
              una sola regla: <strong className="text-[#1A4BFF] font-bold">lo que haga falta</strong>.
              No vendemos humo: unimos ingeniería SaaS, rediseño de marca, indexación en Google y
              crecimiento medible bajo un mismo equipo.
            </p>
          </motion.div>
        </div>

        {/* BLOCK 2: DÓNDE ESTAMOS HOY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 space-y-5 bg-[#F6F4EE]/95 border-2 border-[#141413] shadow-ink-lg p-6 sm:p-9 rounded-3xl order-2 lg:order-1"
          >
            <div className="inline-block px-3 py-1 rounded-full bg-[#1A4BFF] text-[#F6F4EE] border border-[#141413] font-mono text-xs font-bold uppercase tracking-[0.14em]">
              DÓNDE ESTAMOS HOY
            </div>
            <h2 className="font-display-witt text-3xl sm:text-5xl font-extrabold text-[#141413] leading-[1.04]">
              Menos burocracia, mucho más alcance
            </h2>
            <p className="text-[#4B4A45] text-lg sm:text-xl leading-[1.55] font-medium">
              Elegimos mantenernos compactos: sin capas de intermediarios ni teléfonos descompuestos.{' '}
              <strong className="text-[#141413] font-bold">witt</strong> es un equipo núcleo de
              cuatro fundadores que desarrolla productos SaaS B2B mientras opera gestión de
              servicios web, automatización, rediseño de marca, indexación en Google, medición de
              métricas y campañas publicitarias. Tomamos retos reales junto a equipos que exigen
              resultados.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex justify-center order-1 lg:order-2"
          >
            {/* Editorial illustration: 4 Studio Chairs Cluster in Electric Cobalt, Acid Lime & Ink */}
            <svg
              viewBox="0 0 580 430"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full max-w-[530px] h-auto"
              role="img"
              aria-label="Ilustración de cuatro sillas de taller representando a los cuatro fundadores de witt"
            >
              {/* Solid Carbon Ink ground shadow */}
              <path
                d="M112 372 L248 296 L464 318 L528 380 C538 396, 514 414, 482 406 L444 374 L218 390 L132 394 Z"
                fill="#141413"
              />

              {/* Back Chair 1 (Warm Chalk) */}
              <rect
                x="266"
                y="54"
                width="126"
                height="118"
                rx="46"
                fill="#FFFFFF"
                stroke="#141413"
                strokeWidth="5"
              />
              <ellipse cx="322" cy="212" rx="68" ry="30" fill="#FFFFFF" stroke="#141413" strokeWidth="5" />
              <line x1="322" y1="242" x2="322" y2="296" stroke="#141413" strokeWidth="7" />

              {/* Back-Right Chair 2 (Acid Lime Accent) */}
              <path
                d="M398 154 L478 138 C494 136, 504 150, 502 170 L492 252 L416 268 L398 154 Z"
                fill="#C8F53B"
                stroke="#141413"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <path
                d="M342 268 L442 252 L478 290 L380 310 Z"
                fill="#FFFFFF"
                stroke="#141413"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <path
                d="M412 308 L412 346 M412 346 L362 374 M412 346 L466 374 M412 346 L420 392"
                stroke="#141413"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M412 346 L362 374 M412 346 L466 374 M412 346 L420 392"
                stroke="#F6F4EE"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Front-Left Hero Chair 3 (Electric Cobalt) */}
              <path
                d="M84 114 C82 94, 102 82, 184 74 C202 72, 212 86, 216 112 L236 226 L128 242 C108 244, 94 230, 92 210 Z"
                fill="#1A4BFF"
                stroke="#141413"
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
                fill="#C8F53B"
                stroke="#141413"
                strokeWidth="4.5"
              />
              <path
                d="M126 244 C156 220, 232 216, 294 242 C314 252, 312 278, 286 288 C236 308, 160 304, 126 276 Z"
                fill="#1A4BFF"
                stroke="#141413"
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
                stroke="#141413"
                strokeWidth="4.5"
              />
              <path
                d="M214 300 L214 342 M214 342 L134 382 M214 342 L288 378 M214 342 L202 396"
                stroke="#141413"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <path
                d="M214 342 L134 382 M214 342 L288 378 M214 342 L202 396"
                stroke="#C8F53B"
                strokeWidth="3.2"
                strokeLinecap="round"
              />

              {/* Small 4th Stool */}
              <ellipse cx="326" cy="316" rx="44" ry="18" fill="#1A4BFF" stroke="#141413" strokeWidth="4.5" />
              <line x1="306" y1="332" x2="294" y2="386" stroke="#141413" strokeWidth="6" strokeLinecap="round" />
              <line x1="346" y1="332" x2="358" y2="386" stroke="#141413" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
