import { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { MANIFESTO_TOKENS_BY_LANG } from '../data/wittBrandData';
import type { Lang } from '../types/wittBrand';

interface ScrubWordProps {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}

function ScrubWord({ word, range, progress }: ScrubWordProps) {
  const mid = (range[0] + range[1]) / 2;
  const color = useTransform(
    progress,
    [range[0], mid, range[1]],
    ['#A7ADB8', '#111318', '#343A46']
  );
  const bgOpacity = useTransform(progress, [range[0], mid, range[1]], [0, 0.92, 0]);
  const textOpacity = useTransform(progress, [range[0], range[1]], [0.42, 1]);

  return (
    <span className="relative inline-block mr-[0.26em]">
      <motion.span
        aria-hidden="true"
        style={{ opacity: bgOpacity }}
        className="pointer-events-none absolute -inset-x-1 inset-y-0.5 rounded bg-[#B7F000] -z-0"
      />
      <motion.span style={{ color, opacity: textOpacity }} className="relative z-10">
        {word}
      </motion.span>
    </span>
  );
}

interface PoppingBadgeProps {
  label: string;
  tone: 'acid' | 'graphite' | 'white';
  rotate: number;
  threshold: number;
  progress: MotionValue<number>;
}

function PoppingBadge({ label, tone, rotate, threshold, progress }: PoppingBadgeProps) {
  const start = Math.max(0, threshold - 0.06);
  const scale = useTransform(progress, [start, threshold], [0.7, 1]);
  const opacity = useTransform(progress, [start, threshold], [0, 1]);
  const rot = useTransform(progress, [start, threshold], [rotate * 2, rotate]);

  const toneClass =
    tone === 'acid'
      ? 'bg-[#B7F000] text-[#111318] border-[#111318] shadow-ink'
      : tone === 'graphite'
        ? 'bg-[#343A46] text-[#F5F6FA] border-[#111318]'
        : 'bg-[#FFFFFF] text-[#343A46] border-[#DCE0E7] shadow-sm';

  return (
    <motion.span
      style={{ scale, opacity, rotate: rot }}
      className={`inline-flex items-center align-middle mx-1.5 my-1 px-3.5 py-1 rounded-full border text-xs sm:text-sm font-extrabold uppercase tracking-wider ${toneClass}`}
    >
      {label}
    </motion.span>
  );
}

/**
 * Animation #5: Scroll-Scrubbed Word-by-Word Highlight Fill + Popping Badges (00:17–00:28).
 */
export function ManifestoScrubSection({ lang }: { lang: Lang }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.42'],
  });

  const phrases = MANIFESTO_TOKENS_BY_LANG[lang];

  const items = useMemo(() => {
    type TokenItem =
      | { kind: 'word'; word: string; key: string; wordIndex: number }
      | {
          kind: 'badge';
          label: string;
          tone: 'acid' | 'graphite' | 'white';
          rotate: number;
          key: string;
          wordIndex: number;
        };

    const result: TokenItem[] = [];
    let wordCounter = 0;
    phrases.forEach((phrase, pIdx) => {
      const words = phrase.text.split(' ');
      words.forEach((w, wIdx) => {
        result.push({
          kind: 'word',
          word: w,
          key: `w-${pIdx}-${wIdx}`,
          wordIndex: wordCounter++,
        });
      });
      if (phrase.badgeAfter) {
        result.push({
          kind: 'badge',
          label: phrase.badgeAfter.label,
          tone: phrase.badgeAfter.tone,
          rotate: phrase.badgeAfter.rotate,
          key: `b-${pIdx}`,
          wordIndex: wordCounter,
        });
      }
    });
    return { list: result, totalWords: Math.max(wordCounter, 1) };
  }, [phrases]);

  return (
    <section
      ref={sectionRef}
      data-cursor-theme="light"
      className="py-20 sm:py-28 lg:py-32 bg-[#F5F6FA]"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex items-center gap-3 mb-8 sm:mb-10">
          <span className="witt-kicker-bar" />
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-[#343A46]">
            {lang === 'es' ? 'FILOSOFÍA WHATEVER IT TAKES' : 'WHATEVER IT TAKES MANIFESTO'}
          </span>
        </div>

        <p className="font-display-witt font-extrabold text-[28px] sm:text-[40px] lg:text-[52px] leading-[1.2] tracking-[-0.025em] text-[#A7ADB8]">
          {items.list.map((item) => {
            const start = (item.wordIndex / items.totalWords) * 0.88;
            const end = Math.min(1, start + 1 / items.totalWords + 0.08);
            if (item.kind === 'word') {
              return (
                <ScrubWord
                  key={item.key}
                  word={item.word}
                  range={[start, end]}
                  progress={scrollYProgress}
                />
              );
            }
            return (
              <PoppingBadge
                key={item.key}
                label={item.label}
                tone={item.tone}
                rotate={item.rotate}
                threshold={end}
                progress={scrollYProgress}
              />
            );
          })}
        </p>
      </div>
    </section>
  );
}
