import { motion } from 'framer-motion';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/wittBrandData';
import { trackEvent } from '../lib/analytics';
import type { Lang } from '../types/wittBrand';

interface WittHeroProps {
  lang: Lang;
  onOpenTalk: () => void;
}

export function WittHero({ lang, onOpenTalk }: WittHeroProps) {
  const waUrl = buildWhatsAppUrl(
    lang === 'es'
      ? 'Hola witt, quiero conversar sobre una solución digital para mi negocio.'
      : 'Hi witt, I would like to discuss a digital solution for our business.'
  );

  return (
    <section
      id="inicio"
      data-cursor-theme="light"
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-20 overflow-hidden bg-[#F5F6FA]"
    >
      {/* Dynamic Digital diagonal architectural accent & sweeping Graphite ribbon echoing two26 rhythm */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -right-24 -top-12 w-72 h-[540px] bg-[#343A46]/[0.05] rotate-[35deg]"
      />
      <svg
        viewBox="0 0 420 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="hidden xl:block pointer-events-none absolute -right-28 top-[370px] w-[300px] opacity-90 z-0"
      >
        <motion.path
          d="M360 30 C160 10, 40 160, 110 310 C170 435, 340 420, 395 290 C435 195, 345 125, 250 185 C175 235, 195 360, 365 495"
          stroke="#343A46"
          strokeWidth="24"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M395 290 C435 195, 345 125, 250 185"
          stroke="#B7F000"
          strokeWidth="12"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0.55 }}
        />
      </svg>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        {/* Monumental Two-Line Manrope Headline preserving two26.studio/about scale */}
        <div className="relative pt-3 sm:pt-5">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-start lg:justify-end relative"
          >
            <h1 className="font-display-witt font-extrabold uppercase text-[#343A46] text-[10.4vw] sm:text-[8.8vw] lg:text-[7.1vw] leading-[1.0] tracking-[-0.035em] select-none max-w-full">
              {lang === 'es' ? 'WHATEVER IT TAKES.' : 'WHATEVER IT TAKES.'}
            </h1>

            {/* Floating tilted Acid Green badge with Black text (strictly accessible AAA contrast) */}
            <motion.span
              initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 3 }}
              transition={{ delay: 0.2, duration: 0.35 }}
              className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full bg-[#B7F000] text-[#111318] border border-[#111318] text-xs lg:text-sm font-bold tracking-tight absolute right-[2%] lg:right-[6%] -top-7 z-30 shadow-sm"
            >
              {lang === 'es' ? 'diseño · tecnología · capacitación' : 'design · tech · training'}
            </motion.span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-3 sm:mt-4"
          >
            <div className="font-display-witt font-extrabold uppercase text-[#111318] text-[10.4vw] sm:text-[8.8vw] lg:text-[7.1vw] leading-[1.04] tracking-[-0.035em] select-none max-w-full">
              {lang === 'es' ? (
                <>
                  TECNOLOGÍA QUE{' '}
                  <span className="inline-block bg-[#B7F000] text-[#111318] px-3 sm:px-5 py-0.5 rounded-xl mt-1 sm:mt-2">
                    SÍ FUNCIONA
                  </span>
                </>
              ) : (
                <>
                  TECH BUILT FOR{' '}
                  <span className="inline-block bg-[#B7F000] text-[#111318] px-3 sm:px-5 py-0.5 rounded-xl mt-1 sm:mt-2">
                    REAL WORK
                  </span>
                </>
              )}
            </div>

            <motion.span
              initial={{ opacity: 0, scale: 0.9, rotate: 4 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              transition={{ delay: 0.35, duration: 0.35 }}
              className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#343A46] text-[#F5F6FA] text-xs sm:text-sm font-semibold tracking-tight mt-4 sm:mt-0 sm:absolute sm:left-[2%] sm:-bottom-5 z-20 shadow-sm"
            >
              {lang === 'es'
                ? 'Desarrollar · Implementar · Capacitar'
                : 'Develop · Implement · Train'}
            </motion.span>
          </motion.div>
        </div>

        {/* Lower Split: Official Graphite + Acid Green Editorial Illustration & WItt Positioning Copy */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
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
              className="w-full max-w-[580px] h-auto"
              role="img"
              aria-label={
                lang === 'es'
                  ? 'Ilustración editorial del equipo witt desarrollando soluciones digitales'
                  : 'Editorial illustration of the witt team building digital solutions'
              }
            >
              {/* Dynamic Digital Acid Green geometric spark shapes */}
              <polygon points="35,148 96,174 52,196" fill="#B7F000" stroke="#111318" strokeWidth="3.5" />
              <polygon points="22,216 86,216 32,248" fill="#343A46" />
              <polygon points="154,68 198,118 228,82 220,145 148,132" fill="#343A46" />

              {/* Builder Character 1 */}
              <path
                d="M92 128 C78 90, 108 42, 152 54 C172 34, 214 44, 224 76 C268 78, 294 114, 286 158 C272 152, 250 156, 236 168 L228 118 C206 106, 174 112, 150 132 C130 144, 108 144, 92 128 Z"
                fill="#FFFFFF"
                stroke="#111318"
                strokeWidth="6"
                strokeLinejoin="round"
              />
              <path
                d="M196 86 C238 82, 276 104, 280 150 C256 146, 238 152, 226 164 L218 118 C208 106, 198 96, 196 86 Z"
                fill="#B7F000"
              />
              <path
                d="M104 140 L104 282 C104 334, 146 364, 196 364 C244 364, 276 328, 282 268 L294 252 C310 238, 310 212, 290 206 C282 204, 276 208, 272 214 L272 154"
                fill="#F5F6FA"
                stroke="#111318"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M84 176 L246 184 L296 208 L292 222 L244 202 C240 238, 216 258, 186 254 C162 250, 150 230, 146 208 L138 208 C134 236, 114 252, 92 248 C74 244, 68 220, 74 188 Z"
                fill="#111318"
              />
              <path d="M148 258 C138 274, 140 286, 156 286" stroke="#111318" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M126 306 C146 322, 180 322, 196 308" stroke="#111318" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M286 226 C280 232, 280 242, 288 244" stroke="#111318" strokeWidth="4.5" strokeLinecap="round" />

              {/* Builder Character 2 */}
              <path
                d="M276 372 C292 292, 314 210, 356 164 C324 128, 354 78, 412 88 C438 56, 514 58, 536 106 C560 134, 548 188, 520 218 L554 372 Z"
                fill="#343A46"
              />
              <path
                d="M498 86 C512 70, 542 74, 546 96 C550 112, 566 106, 578 118 C590 132, 576 154, 558 148 C544 142, 538 124, 522 126 C504 128, 488 102, 498 86 Z"
                fill="#B7F000"
                stroke="#111318"
                strokeWidth="4"
              />
              <path
                d="M404 186 C422 184, 466 176, 492 148 C504 176, 512 206, 526 232 C536 248, 524 256, 512 260 C516 274, 506 286, 498 292 C504 316, 488 340, 456 346 L420 356 L392 316 C374 302, 366 268, 384 242 C394 226, 404 206, 404 186 Z"
                fill="#F5F6FA"
                stroke="#111318"
                strokeWidth="6"
                strokeLinejoin="round"
              />
              <circle cx="482" cy="222" r="6.5" fill="#111318" />
              <path d="M472 204 C484 198, 496 202, 502 210" stroke="#111318" strokeWidth="5" strokeLinecap="round" />
              <path d="M476 284 C490 288, 500 284, 508 278" stroke="#111318" strokeWidth="5" strokeLinecap="round" />
              <path
                d="M474 372 C480 330, 516 312, 552 328 C576 340, 586 358, 588 372 Z"
                fill="#B7F000"
                stroke="#111318"
                strokeWidth="5"
              />
              <path d="M358 84 L366 64 L374 84 L394 92 L374 100 L366 120 L358 100 L338 92 Z" fill="#B7F000" stroke="#111318" strokeWidth="2.5" />
            </svg>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="lg:col-span-6 space-y-6 pb-4 relative z-20 bg-[#F5F6FA]/95 backdrop-blur-[2px] rounded-2xl p-2"
          >
            <p className="text-[#343A46] text-xl sm:text-2xl lg:text-[25px] font-medium leading-[1.38] tracking-[-0.015em]">
              {lang === 'es' ? (
                <>
                  <strong className="font-extrabold text-[#111318]">
                    Hacemos que la tecnología trabaje para tu negocio.
                  </strong>{' '}
                  Desarrollamos sitios web, catálogos, sistemas de reservas, automatizaciones y
                  software SaaS, y capacitamos a tu equipo para aprovechar cada herramienta en su
                  operación diaria.
                </>
              ) : (
                <>
                  <strong className="font-extrabold text-[#111318]">
                    We make technology work for your business.
                  </strong>{' '}
                  We build websites, digital catalogs, booking systems, workflow automations, and
                  B2B SaaS tools—and train your team so they run them with real confidence.
                </>
              )}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', {
                    contact: 'Majo Iriarte',
                    source: 'about_hero',
                  })
                }
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B7F000] text-[#111318] text-sm font-bold border border-[#111318] shadow-ink hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
              >
                <MessageCircle className="w-4 h-4 stroke-[2.2]" />
                <span>{lang === 'es' ? 'Conversar por WhatsApp' : 'Chat on WhatsApp'}</span>
              </a>

              <button
                type="button"
                onClick={onOpenTalk}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#343A46] text-[#F5F6FA] text-sm font-semibold hover:bg-[#111318] transition-colors"
              >
                <span>{lang === 'es' ? 'Solicitar diagnóstico' : 'Request Consultation'}</span>
                <ArrowDownRight className="w-4 h-4 text-[#B7F000]" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
