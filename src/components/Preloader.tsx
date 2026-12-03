import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SparkKnotEmblem, WittWordmark } from './WittBrandMarks';

interface PreloaderProps {
  visible: boolean;
  onComplete: () => void;
}

export function Preloader({ visible, onComplete }: PreloaderProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      onComplete();
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="witt-preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={onComplete}
          role="status"
          aria-label="Cargando estudio witt"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F6F4EE] cursor-pointer overflow-hidden"
        >
          {/* Animated Electric Cobalt stroke + Spark-Knot emblem + witt wordmark reveal */}
          <div className="relative flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.65, rotate: -12, opacity: 0 }}
              animate={{ scale: [0.65, 1.08, 1], rotate: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="rounded-[24px] shadow-ink-lg">
                <SparkKnotEmblem size={88} />
              </div>

              {/* Orbiting Acid Lime spark dot */}
              <motion.span
                initial={{ x: 76, opacity: 0, scale: 0.5 }}
                animate={{ x: [76, 14, 0], opacity: [0, 1, 0], scale: [0.6, 1.2, 0.4] }}
                transition={{ duration: 1.0, delay: 0.2, ease: 'easeInOut' }}
                className="w-3.5 h-3.5 rounded-full bg-[#1A4BFF] border border-[#141413] absolute -right-8 top-1/2 -translate-y-1/2"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center gap-2"
            >
              <WittWordmark variant="chalk" className="h-11 sm:h-12 w-auto" />
              <span className="px-3 py-1 rounded-full bg-[#C8F53B] border border-[#141413] font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#141413]">
                Lo que haga falta
              </span>
            </motion.div>
          </div>

          {/* Rising Electric Cobalt curve at bottom edge matching intro sweep */}
          <motion.div
            initial={{ y: 140, scale: 0.8 }}
            animate={{ y: 55, scale: 1.05 }}
            transition={{ delay: 0.95, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -bottom-24 w-44 h-44 rounded-full bg-[#1A4BFF] border-2 border-[#141413]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
