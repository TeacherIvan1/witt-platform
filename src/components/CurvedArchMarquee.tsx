import { useRef } from 'react';
import {
  useAnimationFrame,
  useReducedMotion,
  useScroll,
  useVelocity,
} from 'framer-motion';
import type { Lang } from '../types/wittBrand';

/**
 * Animation #4: Curved Arch Marquee Ribbon (00:15–00:17).
 * Sweeping Graphite arch banner with SVG <textPath> smoothly animated & scroll-accelerated.
 */
export function CurvedArchMarquee({ lang }: { lang: Lang }) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const textPathRef = useRef<SVGTextPathElement>(null);
  const offsetRef = useRef(0);

  const statement =
    lang === 'es'
      ? 'MÁS VISIBILIDAD  ✦  AHORRO DE TIEMPO  ✦  WHATEVER IT TAKES  ✦  MENOS TAREAS MANUALES  ✦  AUTONOMÍA DIGITAL  ✦  MEJOR ORGANIZACIÓN  ✦  NUEVAS OPORTUNIDADES  ✦  '
      : 'MORE VISIBILITY  ✦  TIME SAVINGS  ✦  WHATEVER IT TAKES  ✦  FEWER MANUAL TASKS  ✦  DIGITAL AUTONOMY  ✦  BETTER ORGANIZATION  ✦  NEW OPPORTUNITIES  ✦  ';

  const repeatedText = `${statement}${statement}${statement}`;

  useAnimationFrame((_, delta) => {
    if (reduced || !textPathRef.current) return;
    const vBoost = Math.min(Math.abs(scrollVelocity.get()) * 0.0028, 0.25);
    offsetRef.current -= (0.018 + vBoost) * (delta / 16.67);
    if (offsetRef.current <= -33.333) {
      offsetRef.current += 33.333;
    }
    textPathRef.current.setAttribute('startOffset', `${offsetRef.current.toFixed(3)}%`);
  });

  return (
    <div
      data-cursor-theme="light"
      aria-label={
        lang === 'es'
          ? 'Principios de ejecución witt Whatever It Takes'
          : 'witt Whatever It Takes capabilities banner'
      }
      className="relative w-full bg-[#F5F6FA] py-1.5 sm:py-5 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1440 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-[64px] sm:h-[135px] lg:h-[168px] block overflow-visible"
        preserveAspectRatio="none"
      >
        <defs>
          <path id="witt-arch-text-curve" d="M -90 162 Q 720 14 1530 162" />
        </defs>

        {/* Bold Graphite Arched Track */}
        <path
          d="M -90 162 Q 720 14 1530 162"
          stroke="#343A46"
          strokeWidth="62"
          strokeLinecap="round"
        />

        {/* Dynamic Digital Acid Green crisp top & bottom border accent */}
        <path
          d="M -90 132 Q 720 -16 1530 132"
          stroke="#B7F000"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M -90 192 Q 720 44 1530 192"
          stroke="#111318"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <text
          fill="#F5F6FA"
          fontSize="19"
          fontWeight="800"
          fontFamily="Manrope, system-ui, sans-serif"
          letterSpacing="2.4"
          dominantBaseline="central"
        >
          <textPath ref={textPathRef} href="#witt-arch-text-curve" startOffset="0%">
            {repeatedText}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
