import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

interface HeroSectionProps {
  onOpenTalk: () => void;
}

export function HeroSection({ onOpenTalk }: HeroSectionProps) {
  return (
    <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-12 sm:pb-20 overflow-hidden bg-[#F6F4EE]">
      {/* Right-side sweeping Electric Cobalt accent curve */}
      <svg
        viewBox="0 0 420 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="hidden xl:block pointer-events-none absolute -right-28 top-[390px] w-[300px] opacity-90 z-0"
      >
        <motion.path
          d="M360 30 C160 10, 40 160, 110 310 C170 435, 340 420, 395 290 C435 195, 345 125, 250 185 C175 235, 195 360, 365 495"
          stroke="#1A4BFF"
          strokeWidth="26"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        {/* Oversized Expressive Bricolage Grotesque Hero — Option 2 witt Style */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-start lg:justify-end relative"
          >
            <h1 className="font-display-witt font-extrabold uppercase text-[#141413] text-[10.8vw] sm:text-[9.2vw] lg:text-[7.7vw] leading-[0.9] tracking-[-0.035em] select-none max-w-full">
              LO QUE HAGA FALTA,
            </h1>

            {/* Floating tilted Acid Lime + Ink sticker badge tucked neatly above-right */}
            <motion.span
              initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 3 }}
              transition={{ delay: 0.2, duration: 0.35 }}
              className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full bg-[#C8F53B] text-[#141413] border-2 border-[#141413] text-xs lg:text-sm font-mono font-bold tracking-tight absolute right-[2%] lg:right-[6%] -top-7 z-30 shadow-ink"
            >
              estudio SaaS y crecimiento
            </motion.span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-2"
          >
            <div className="font-display-witt font-extrabold uppercase text-[#1A4BFF] text-[10.8vw] sm:text-[9.2vw] lg:text-[7.7vw] leading-[0.9] tracking-[-0.035em] select-none max-w-full">
              SOFTWARE REAL Y{' '}
              <span className="inline-block bg-[#C8F53B] text-[#141413] px-3 sm:px-4 rounded-xl border-2 border-[#141413] shadow-ink">
                ESCALA
              </span>
            </div>

            {/* Floating tilted Carbon Ink pill badge overlapping bottom-left */}
            <motion.span
              initial={{ opacity: 0, scale: 0.85, rotate: 4 }}
              animate={{ opacity: 1, scale: 1, rotate: -4 }}
              transition={{ delay: 0.42, duration: 0.4 }}
              className="inline-flex items-center px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#141413] text-[#F6F4EE] text-xs sm:text-sm lg:text-base font-mono font-bold tracking-tight mt-4 sm:mt-0 sm:absolute sm:left-[2%] sm:-bottom-5 z-20 shadow-md"
            >
              4 fundadores · sin excusas
            </motion.span>
          </motion.div>
        </div>

        {/* Lower Split: Expressive Editorial Illustration (Option 2 Palette) + Spanish Positioning Copy */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left: Bold ink + Electric Cobalt + Acid Lime editorial illustration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-6 relative z-10"
          >
            <svg
              viewBox="0 0 640 380"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full max-w-[590px] h-auto"
              role="img"
              aria-label="Ilustración editorial de los fundadores de witt creando software y estrategias de crecimiento"
            >
              {/* Dynamic Acid Lime & Electric Cobalt energy bursts */}
              <polygon points="35,148 96,174 52,196" fill="#C8F53B" stroke="#141413" strokeWidth="3.5" />
              <polygon points="22,216 86,216 32,248" fill="#1A4BFF" />
              <polygon points="154,68 198,118 228,82 220,145 148,132" fill="#1A4BFF" />

              {/* Left Builder Character */}
              <path
                d="M92 128 C78 90, 108 42, 152 54 C172 34, 214 44, 224 76 C268 78, 294 114, 286 158 C272 152, 250 156, 236 168 L228 118 C206 106, 174 112, 150 132 C130 144, 108 144, 92 128 Z"
                fill="#FFFFFF"
                stroke="#141413"
                strokeWidth="6"
                strokeLinejoin="round"
              />
              {/* Electric Cobalt hair highlight */}
              <path
                d="M196 86 C238 82, 276 104, 280 150 C256 146, 238 152, 226 164 L218 118 C208 106, 198 96, 196 86 Z"
                fill="#1A4BFF"
              />
              {/* Face */}
              <path
                d="M104 140 L104 282 C104 334, 146 364, 196 364 C244 364, 276 328, 282 268 L294 252 C310 238, 310 212, 290 206 C282 204, 276 208, 272 214 L272 154"
                fill="#F6F4EE"
                stroke="#141413"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Bold Carbon Ink sunglasses */}
              <path
                d="M84 176 L246 184 L296 208 L292 222 L244 202 C240 238, 216 258, 186 254 C162 250, 150 230, 146 208 L138 208 C134 236, 114 252, 92 248 C74 244, 68 220, 74 188 Z"
                fill="#141413"
              />
              {/* Nose & smile */}
              <path d="M148 258 C138 274, 140 286, 156 286" stroke="#141413" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M126 306 C146 322, 180 322, 196 308" stroke="#141413" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M286 226 C280 232, 280 242, 288 244" stroke="#141413" strokeWidth="4.5" strokeLinecap="round" />

              {/* Right Strategist Character */}
              <path
                d="M276 372 C292 292, 314 210, 356 164 C324 128, 354 78, 412 88 C438 56, 514 58, 536 106 C560 134, 548 188, 520 218 L554 372 Z"
                fill="#141413"
              />
              {/* Floating Acid Lime creative spark blob */}
              <path
                d="M498 86 C512 70, 542 74, 546 96 C550 112, 566 106, 578 118 C590 132, 576 154, 558 148 C544 142, 538 124, 522 126 C504 128, 488 102, 498 86 Z"
                fill="#C8F53B"
                stroke="#141413"
                strokeWidth="4"
              />
              {/* Profile face */}
              <path
                d="M404 186 C422 184, 466 176, 492 148 C504 176, 512 206, 526 232 C536 248, 524 256, 512 260 C516 274, 506 286, 498 292 C504 316, 488 340, 456 346 L420 356 L392 316 C374 302, 366 268, 384 242 C394 226, 404 206, 404 186 Z"
                fill="#F6F4EE"
                stroke="#141413"
                strokeWidth="6"
                strokeLinejoin="round"
              />
              <circle cx="482" cy="222" r="6.5" fill="#141413" />
              <path d="M472 204 C484 198, 496 202, 502 210" stroke="#141413" strokeWidth="5" strokeLinecap="round" />
              <path d="M476 284 C490 288, 500 284, 508 278" stroke="#141413" strokeWidth="5" strokeLinecap="round" />
              {/* Electric Cobalt collar pop */}
              <path
                d="M474 372 C480 330, 516 312, 552 328 C576 340, 586 358, 588 372 Z"
                fill="#1A4BFF"
                stroke="#141413"
                strokeWidth="5"
              />
              {/* Cobalt starburst sparkle */}
              <path d="M358 84 L366 64 L374 84 L394 92 L374 100 L366 120 L358 100 L338 92 Z" fill="#1A4BFF" />
            </svg>
          </motion.div>

          {/* Right: Crisp positioning block in neutral Spanish */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="lg:col-span-5 lg:col-start-7 xl:col-start-7 space-y-6 pb-4 relative z-20 bg-[#F6F4EE]/92 backdrop-blur-[2px] rounded-2xl p-2"
          >
            <p className="text-[#141413] text-xl sm:text-2xl lg:text-[25px] font-medium leading-[1.35] tracking-[-0.015em]">
              Fundado por Laura, Majo, Ricardo e Ivan,{' '}
              <strong className="font-extrabold text-[#1A4BFF]">witt</strong>{' '}
              (<em>Whatever It Takes</em> — «lo que haga falta») desarrolla software SaaS B2B y
              opera todo el motor que lo hace crecer: gestión web, automatización, rediseño de
              marca, indexación en Google, métricas y campañas publicitarias.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenTalk}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#1A4BFF] text-[#F6F4EE] text-sm font-bold border-2 border-[#141413] shadow-ink hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
              >
                <span>Trae tu problema → Sprint 0</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>
              <a
                href="#el-equipo"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-[#C8F53B] border-2 border-[#141413] text-[#141413] text-sm font-bold hover:bg-[#141413] hover:text-[#F6F4EE] transition-colors"
              >
                Conoce a los 4 fundadores
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
