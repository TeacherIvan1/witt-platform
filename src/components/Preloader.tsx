import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WittWordmark } from './WittLogo';
import { WITT_CURTAIN_EASE, WITT_EASE, WITT_SPRING } from '../lib/motion';
import type { Lang } from '../types/wittBrand';

interface PreloaderProps {
  visible: boolean;
  lang: Lang;
  onComplete: () => void;
}

/**
 * Animation #1: Stroke-to-Wordmark Preloader (00:02–00:07).
 * Draws the geometric W stroke, morphs smoothly into the official witt. wordmark
 * with the Acid Green #B7F000 dot popping in, then exits with an upward curtain reveal.
 */
export function Preloader({ visible, lang, onComplete }: PreloaderProps) {
  const [stage, setStage] = useState<'stroke' | 'wordmark'>('stroke');

  useEffect(() => {
    if (!visible) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const fast = window.setTimeout(onComplete, 120);
      return () => window.clearTimeout(fast);
    }

    const morphTimer = window.setTimeout(() => setStage('wordmark'), 720);
    const doneTimer = window.setTimeout(() => {
      try {
        sessionStorage.setItem('witt_preloader_done', '1');
      } catch {}
      onComplete();
    }, 1780);

    return () => {
      window.clearTimeout(morphTimer);
      window.clearTimeout(doneTimer);
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="witt-official-preloader"
          data-cursor-theme="dark"
          initial={{ y: '0%', opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: WITT_CURTAIN_EASE },
          }}
          onClick={() => {
            try {
              sessionStorage.setItem('witt_preloader_done', '1');
            } catch {}
            onComplete();
          }}
          role="status"
          aria-label={lang === 'es' ? 'Cargando witt' : 'Loading witt'}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#111318] text-[#F5F6FA] cursor-pointer overflow-hidden"
        >
          {/* Dynamic Digital 25-degree Graphite + Acid Green diagonal sweep */}
          <motion.div
            initial={{ x: '45%', skewX: -25, opacity: 0 }}
            animate={{ x: '0%', skewX: -25, opacity: 0.85 }}
            transition={{ duration: 0.8, ease: WITT_EASE }}
            className="pointer-events-none absolute right-[-24%] top-0 w-[55%] h-full bg-[#343A46]"
          />
          <motion.div
            initial={{ scaleX: 0, skewX: -35, x: -12 }}
            animate={{ scaleX: 1, skewX: -35, x: -12 }}
            transition={{ duration: 0.85, delay: 0.15, ease: WITT_EASE }}
            className="pointer-events-none absolute bottom-0 left-0 w-[44%] h-4 bg-[#B7F000] origin-left"
          />

          <div className="relative z-10 flex flex-col items-center justify-center min-h-[160px]">
            <AnimatePresence mode="wait">
              {stage === 'stroke' ? (
                <motion.div
                  key="stroke-stage"
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.86, y: -6 }}
                  transition={{ duration: 0.3, ease: WITT_EASE }}
                  className="relative flex items-center justify-center"
                >
                  <svg
                    width="112"
                    height="96"
                    viewBox="0 0 120 100"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <motion.path
                      d="M16 20 L38 80 L60 32 L82 80 L104 20"
                      stroke="#F5F6FA"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.58, ease: WITT_EASE }}
                    />
                    <motion.circle
                      cx="108"
                      cy="76"
                      r="7"
                      fill="#B7F000"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.42, ...WITT_SPRING }}
                    />
                  </svg>
                </motion.div>
              ) : (
                <motion.div
                  key="wordmark-stage"
                  initial={{ opacity: 0, y: 12, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.42, ease: WITT_EASE }}
                  className="flex flex-col items-center gap-3"
                >
                  <div className="relative flex items-center">
                    <WittWordmark variant="dark" className="h-12 sm:h-14 w-auto" />
                    {/* Accent spark pop echoing i-dot / period pop */}
                    <motion.span
                      initial={{ scale: 0, y: -12 }}
                      animate={{ scale: [0, 1.35, 1], y: [ -12, 0, 0] }}
                      transition={{ delay: 0.14, ...WITT_SPRING }}
                      className="w-2.5 h-2.5 rounded-full bg-[#B7F000] ml-1.5 -mt-6 shadow-[0_0_16px_rgba(183,240,0,0.85)]"
                    />
                  </div>
                  <motion.span
                    initial={{ opacity: 0, letterSpacing: '0.12em' }}
                    animate={{ opacity: 1, letterSpacing: '0.24em' }}
                    transition={{ delay: 0.18, duration: 0.45, ease: WITT_EASE }}
                    className="text-[11px] font-bold uppercase text-[#C9CDD5]"
                  >
                    Whatever It Takes
                  </motion.span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
