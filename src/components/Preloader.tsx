import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WittIsotipo, WittWordmark } from './WittLogo';
import type { Lang } from '../types/wittBrand';

interface PreloaderProps {
  visible: boolean;
  lang: Lang;
  onComplete: () => void;
}

export function Preloader({ visible, lang, onComplete }: PreloaderProps) {
  useEffect(() => {
    if (!visible) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => {
      onComplete();
    }, reduced ? 150 : 1450);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="witt-official-preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={onComplete}
          role="status"
          aria-label={lang === 'es' ? 'Cargando witt' : 'Loading witt'}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#111318] text-[#F5F6FA] cursor-pointer overflow-hidden"
        >
          {/* Dynamic Digital 25-degree Graphite + Acid Green diagonal sweep */}
          <motion.div
            initial={{ x: '45%', skewX: -25, opacity: 0 }}
            animate={{ x: '0%', skewX: -25, opacity: 0.85 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute right-[-24%] top-0 w-[55%] h-full bg-[#343A46]"
          />
          <motion.div
            initial={{ scaleX: 0, skewX: -35, x: -12 }}
            animate={{ scaleX: 1, skewX: -35, x: -12 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute bottom-0 left-0 w-[42%] h-4 bg-[#B7F000] origin-left"
          />

          <div className="relative z-10 flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center justify-center"
            >
              <WittIsotipo variant="framed-graphite" size={76} />
              <motion.span
                initial={{ x: 64, opacity: 0 }}
                animate={{ x: [64, 12, 0], opacity: [0, 1, 0] }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="w-3 h-3 rounded-full bg-[#B7F000] absolute -right-7"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.45 }}
              className="flex flex-col items-center gap-2"
            >
              <WittWordmark variant="dark" className="h-11 sm:h-12 w-auto" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9CDD5]">
                Whatever It Takes
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
