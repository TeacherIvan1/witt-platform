import { useCallback, useEffect, useMemo, useRef } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { MANIFESTO_TOKENS_BY_LANG } from '../data/wittBrandData';
import type { Lang } from '../types/wittBrand';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Sticky Scroll-Locked Manifesto (00:17–00:28).
 * Pins reading viewport until all words finish illuminating (0.00 -> 0.85),
 * then holds cleanly at 100% (0.85 -> 1.00) before releasing into the next section.
 * Evaluates word & badge transforms deterministically in a single zero-rerender scroll handler.
 */
export function ManifestoScrubSection({ lang }: { lang: Lang }) {
  const containerRef = useRef<HTMLElement>(null);
  const pctLabelRef = useRef<HTMLSpanElement>(null);
  const wordTextRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const wordBgRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const badgeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const barScaleX = useTransform(scrollYProgress, [0, 0.85], [0, 1], { clamp: true });

  const phrases = MANIFESTO_TOKENS_BY_LANG[lang];

  const items = useMemo(() => {
    type TokenItem =
      | { kind: 'word'; word: string; key: string; wordIndex: number; itemIndex: number }
      | {
          kind: 'badge';
          label: string;
          tone: 'acid' | 'graphite' | 'white';
          rotate: number;
          key: string;
          wordIndex: number;
          badgeIndex: number;
        };

    const result: TokenItem[] = [];
    let wordCounter = 0;
    let badgeCounter = 0;
    phrases.forEach((phrase, pIdx) => {
      const words = phrase.text.split(' ');
      words.forEach((w, wIdx) => {
        result.push({
          kind: 'word',
          word: w,
          key: `w-${pIdx}-${wIdx}`,
          wordIndex: wordCounter,
          itemIndex: wordCounter,
        });
        wordCounter++;
      });
      if (phrase.badgeAfter) {
        result.push({
          kind: 'badge',
          label: phrase.badgeAfter.label,
          tone: phrase.badgeAfter.tone,
          rotate: phrase.badgeAfter.rotate,
          key: `b-${pIdx}`,
          wordIndex: wordCounter,
          badgeIndex: badgeCounter++,
        });
      }
    });
    return { list: result, totalWords: Math.max(wordCounter, 1) };
  }, [phrases]);

  const applyProgress = useCallback(
    (progressValue: number) => {
      const p = clamp01(progressValue);
      const readPct = Math.round(clamp01(p / 0.85) * 100);

      if (pctLabelRef.current) {
        pctLabelRef.current.textContent = `${readPct}%`;
      }
      if (containerRef.current) {
        containerRef.current.setAttribute('data-manifesto-progress', String(readPct));
      }

      items.list.forEach((item) => {
        const start = 0.02 + (item.wordIndex / items.totalWords) * 0.78;
        const end = Math.min(0.85, start + 1 / items.totalWords + 0.045);

        if (item.kind === 'word') {
          const t = clamp01((p - start) / Math.max(0.001, end - start));
          const textEl = wordTextRefs.current[item.itemIndex];
          const bgEl = wordBgRefs.current[item.itemIndex];
          if (textEl) {
            textEl.style.opacity = (0.22 + t * 0.78).toFixed(3);
          }
          if (bgEl) {
            // Triangle highlight flash sweeping across the active reading edge
            const flash = t <= 0 || t >= 1 ? 0 : (1 - Math.abs(t * 2 - 1)) * 0.92;
            bgEl.style.opacity = flash.toFixed(3);
          }
        } else {
          const bStart = Math.max(0.01, end - 0.05);
          const bt = clamp01((p - bStart) / Math.max(0.001, end - bStart));
          const badgeEl = badgeRefs.current[item.badgeIndex];
          if (badgeEl) {
            const scale = 0.72 + bt * 0.28;
            const rot = item.rotate * 1.9 + (item.rotate - item.rotate * 1.9) * bt;
            badgeEl.style.opacity = bt.toFixed(3);
            badgeEl.style.transform = `scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
          }
        }
      });
    },
    [items]
  );

  useEffect(() => {
    if (!reduced) {
      applyProgress(scrollYProgress.get());
    }
  }, [applyProgress, reduced, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!reduced) {
      applyProgress(latest);
    }
  });

  if (reduced) {
    return (
      <section
        data-cursor-theme="light"
        data-manifesto-progress="100"
        className="py-12 sm:py-24 bg-[#F5F6FA]"
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="witt-kicker-bar" />
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-[#343A46]">
              {lang === 'es' ? 'FILOSOFÍA WHATEVER IT TAKES' : 'WHATEVER IT TAKES MANIFESTO'}
            </span>
          </div>
          <p className="font-display-witt font-extrabold text-[1.32rem] sm:text-[36px] lg:text-[48px] leading-[1.35] sm:leading-[1.22] tracking-[-0.025em] text-[#343A46]">
            {items.list.map((item) => {
              if (item.kind === 'word') {
                return (
                  <span key={item.key} className="inline-block mr-[0.26em]">
                    {item.word}
                  </span>
                );
              }
              const toneClass =
                item.tone === 'acid'
                  ? 'bg-[#B7F000] text-[#111318] border-[#111318]'
                  : item.tone === 'graphite'
                    ? 'bg-[#343A46] text-[#F5F6FA] border-[#111318]'
                    : 'bg-[#FFFFFF] text-[#343A46] border-[#DCE0E7]';
              return (
                <span
                  key={item.key}
                  style={{ transform: `rotate(${item.rotate}deg)` }}
                  className={`inline-flex items-center align-middle mx-1 my-0.5 px-3 py-0.5 rounded-full border text-xs sm:text-sm font-extrabold uppercase tracking-wider ${toneClass}`}
                >
                  {item.label}
                </span>
              );
            })}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      data-cursor-theme="light"
      data-manifesto-progress="0"
      className="relative h-[195vh] md:h-[240vh] bg-[#F5F6FA]"
    >
      <div className="sticky top-0 min-h-[100svh] flex items-center py-16 sm:py-20">
        <div className="max-w-[1260px] w-full mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5 sm:mb-8">
            <div className="flex items-center gap-3">
              <span className="witt-kicker-bar" />
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-[#343A46]">
                {lang === 'es' ? 'FILOSOFÍA WHATEVER IT TAKES' : 'WHATEVER IT TAKES MANIFESTO'}
              </span>
            </div>

            {/* Subtle Scroll-Read Progress Indicator */}
            <div className="flex items-center gap-2.5">
              <div className="h-1.5 w-28 sm:w-40 rounded-full bg-[#DCE0E7] overflow-hidden">
                <motion.div
                  style={{ scaleX: barScaleX }}
                  className="h-full bg-[#B7F000] origin-left"
                />
              </div>
              <span
                ref={pctLabelRef}
                className="text-[11px] font-extrabold text-[#343A46] tabular-nums w-9 text-right"
              >
                0%
              </span>
            </div>
          </div>

          <p className="font-display-witt font-extrabold text-[1.32rem] sm:text-[36px] lg:text-[48px] leading-[1.36] sm:leading-[1.22] tracking-[-0.025em]">
            {items.list.map((item) => {
              if (item.kind === 'word') {
                return (
                  <span key={item.key} className="relative inline-block mr-[0.26em]">
                    <span
                      ref={(el) => {
                        wordBgRefs.current[item.itemIndex] = el;
                      }}
                      aria-hidden="true"
                      style={{ opacity: 0 }}
                      className="pointer-events-none absolute -inset-x-1 inset-y-0.5 rounded bg-[#B7F000] -z-0"
                    />
                    <span
                      ref={(el) => {
                        wordTextRefs.current[item.itemIndex] = el;
                      }}
                      style={{ opacity: 0.22 }}
                      className="relative z-10 text-[#343A46]"
                    >
                      {item.word}
                    </span>
                  </span>
                );
              }

              const toneClass =
                item.tone === 'acid'
                  ? 'bg-[#B7F000] text-[#111318] border-[#111318] shadow-ink'
                  : item.tone === 'graphite'
                    ? 'bg-[#343A46] text-[#F5F6FA] border-[#111318]'
                    : 'bg-[#FFFFFF] text-[#343A46] border-[#DCE0E7] shadow-sm';

              return (
                <span
                  key={item.key}
                  ref={(el) => {
                    badgeRefs.current[item.badgeIndex] = el;
                  }}
                  style={{ opacity: 0, transform: `scale(0.72) rotate(${item.rotate * 1.9}deg)` }}
                  className={`inline-flex items-center align-middle mx-1 my-0.5 px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full border text-[11px] sm:text-sm font-extrabold uppercase tracking-wider ${toneClass}`}
                >
                  {item.label}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
