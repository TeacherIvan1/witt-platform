import { useRef, useState } from 'react';
import {
  useAnimationFrame,
  useReducedMotion,
  useScroll,
  useVelocity,
} from 'framer-motion';
import { SHOWCASE_PROJECTS_BY_LANG, wittAsset } from '../data/wittBrandData';
import type { Lang, PageRoute } from '../types/wittBrand';

interface PortfolioMarqueeStripProps {
  lang: Lang;
  onNavigate: (next: PageRoute) => void;
}

/**
 * Animation #6: Continuous Horizontal Portfolio Showcase Strip (00:30–00:37).
 * Infinite rounded showcase tiles with scroll-velocity modulation and smooth hover slow/scale.
 */
export function PortfolioMarqueeStrip({ lang, onNavigate }: PortfolioMarqueeStripProps) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const xPercentRef = useRef(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  const baseProjects = SHOWCASE_PROJECTS_BY_LANG[lang];
  const extraTile = {
    id: 'proj-tote-showcase',
    title: lang === 'es' ? 'Identidad Aplicada witt' : 'witt Brand Merchandise',
    category: lang === 'es' ? 'Sistema Visual' : 'Visual System',
    image: wittAsset('images/witt/editorial/brand-tote.webp'),
  };

  const tiles = [
    ...baseProjects.map((p) => ({
      id: p.id,
      title: p.title,
      category: p.category,
      image: p.primaryImage,
    })),
    extraTile,
  ];

  const doubled = [...tiles, ...tiles];

  useAnimationFrame((_, delta) => {
    if (reduced || paused || !trackRef.current) return;
    const velocityFactor = Math.min(Math.abs(scrollVelocity.get()) * 0.0014, 0.14);
    xPercentRef.current -= (0.022 + velocityFactor) * (delta / 16.67);
    if (xPercentRef.current <= -50) {
      xPercentRef.current += 50;
    }
    trackRef.current.style.transform = `translate3d(${xPercentRef.current.toFixed(3)}%, 0, 0)`;
  });

  return (
    <section
      data-cursor-theme="light"
      aria-label={lang === 'es' ? 'Muestra continua de soluciones' : 'Continuous work showcase'}
      className="py-10 sm:py-14 bg-[#F5F6FA] overflow-hidden border-y border-[#DCE0E7]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        className={`flex gap-4 sm:gap-6 w-max px-4 will-change-transform ${
          reduced ? 'overflow-x-auto max-w-full' : ''
        }`}
      >
        {doubled.map((tile, idx) => (
          <button
            key={`${tile.id}-${idx}`}
            type="button"
            onClick={() => onNavigate('work')}
            data-cursor="view"
            data-cursor-label={lang === 'es' ? 'Ver ↗' : 'View ↗'}
            className="group relative shrink-0 w-[250px] sm:w-[320px] lg:w-[360px] aspect-[4/3] rounded-[22px] overflow-hidden bg-[#FFFFFF] border border-[#DCE0E7] shadow-editorial text-left transition-transform duration-300 hover:scale-[1.03] hover:border-[#111318]"
          >
            <img
              src={tile.image}
              alt={tile.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-3 bottom-3 rounded-xl bg-[#111318]/95 backdrop-blur-md border border-[#B7F000]/45 px-3.5 py-2.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#B7F000] truncate">
                  {tile.category}
                </div>
                <div className="font-display-witt text-sm font-extrabold text-[#FFFFFF] truncate">
                  {tile.title}
                </div>
              </div>
              <span className="w-7 h-7 rounded-full bg-[#B7F000] text-[#111318] flex items-center justify-center text-xs font-extrabold shrink-0">
                ↗
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
