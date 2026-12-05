import { useEffect, useRef, useState } from 'react';
import type { Lang } from '../types/wittBrand';

type CursorMode = 'default' | 'pointer' | 'view' | 'next' | 'hidden';
type CursorSurface = 'light' | 'dark';

interface DynamicWittCursorProps {
  lang: Lang;
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

/**
 * GPU-accelerated custom desktop cursor rendering WItt's official independent "W" isotipo
 * + subtle lagging Acid Green (#B7F000) dot. Zero React re-renders per mouse pixel.
 */
export function DynamicWittCursor({ lang }: DynamicWittCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [surface, setSurface] = useState<CursorSurface>('light');
  const [badgeLabel, setBadgeLabel] = useState<string>('');

  const wWrapRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  const visibleRef = useRef(false);
  const modeRef = useRef<CursorMode>('default');
  const surfaceRef = useRef<CursorSurface>('light');
  const labelRef = useRef('');

  const pointer = useRef({
    targetX: -120,
    targetY: -120,
    curX: -120,
    curY: -120,
    dotX: -120,
    dotY: -120,
    vx: 0,
    vy: 0,
    tilt: 0,
    scale: 1,
    pressed: false,
    initialized: false,
  });

  useEffect(() => {
    const fineMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncDevice = () => {
      const ok = fineMq.matches;
      setEnabled(ok);
      document.documentElement.classList.toggle('witt-custom-cursor-active', ok);
    };

    const syncReduced = () => {
      setReducedMotion(reduceMq.matches);
    };

    syncDevice();
    syncReduced();

    fineMq.addEventListener('change', syncDevice);
    reduceMq.addEventListener('change', syncReduced);

    return () => {
      document.documentElement.classList.remove('witt-custom-cursor-active');
      fineMq.removeEventListener('change', syncDevice);
      reduceMq.removeEventListener('change', syncReduced);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      const p = pointer.current;
      const dx = e.clientX - p.targetX;
      const dy = e.clientY - p.targetY;

      if (!p.initialized) {
        p.curX = e.clientX;
        p.curY = e.clientY;
        p.dotX = e.clientX;
        p.dotY = e.clientY;
        p.initialized = true;
      } else {
        p.vx = p.vx * 0.45 + dx * 0.55;
        p.vy = p.vy * 0.45 + dy * 0.55;
      }

      p.targetX = e.clientX;
      p.targetY = e.clientY;

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      inspectTargetAt(e.clientX, e.clientY);
    };

    const inspectTargetAt = (clientX: number, clientY: number) => {
      const el = document.elementFromPoint(clientX, clientY);
      let nextMode: CursorMode = 'default';
      let nextLabel = '';

      if (el) {
        const themeEl = el.closest('[data-cursor-theme]');
        const nextSurface: CursorSurface =
          themeEl?.getAttribute('data-cursor-theme') === 'dark' ? 'dark' : 'light';
        if (nextSurface !== surfaceRef.current) {
          surfaceRef.current = nextSurface;
          setSurface(nextSurface);
        }

        if (el.closest('input, textarea, select, [contenteditable="true"]')) {
          nextMode = 'hidden';
        } else {
          const nextTarget = el.closest<HTMLElement>('[data-cursor="next"]');
          const viewTarget = el.closest<HTMLElement>('[data-cursor="view"]');
          if (nextTarget) {
            nextMode = 'next';
            nextLabel = nextTarget.getAttribute('data-cursor-label') || 'Next';
          } else if (viewTarget) {
            nextMode = 'view';
            nextLabel =
              viewTarget.getAttribute('data-cursor-label') || (lang === 'es' ? 'Ver ↗' : 'View ↗');
          } else if (el.closest('a, button, [role="button"], [data-cursor="pointer"]')) {
            nextMode = 'pointer';
          }
        }
      }

      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
      if (nextLabel !== labelRef.current) {
        labelRef.current = nextLabel;
        setBadgeLabel(nextLabel);
      }
    };

    const handleScrollRefresh = () => {
      const p = pointer.current;
      if (!p.initialized || !visibleRef.current) return;
      inspectTargetAt(p.targetX, p.targetY);
    };

    const handlePointerDown = () => {
      pointer.current.pressed = true;
    };

    const handlePointerUp = () => {
      pointer.current.pressed = false;
    };

    const handlePointerLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScrollRefresh, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    const tick = () => {
      const p = pointer.current;

      if (reducedMotion) {
        p.curX = p.targetX;
        p.curY = p.targetY;
        p.dotX = p.targetX;
        p.dotY = p.targetY;
        p.tilt = 0;
        p.scale = p.pressed ? 0.88 : 1;
      } else {
        p.curX += (p.targetX - p.curX) * 0.28;
        p.curY += (p.targetY - p.curY) * 0.28;
        p.dotX += (p.targetX - p.dotX) * 0.14;
        p.dotY += (p.targetY - p.dotY) * 0.14;

        p.vx *= 0.82;
        p.vy *= 0.82;

        const targetTilt = clamp(p.vx * 0.45, -14, 14);
        p.tilt += (targetTilt - p.tilt) * 0.22;

        const speed = Math.hypot(p.vx, p.vy);
        const speedBoost = clamp(speed * 0.004, 0, 0.16);
        const modeScale =
          modeRef.current === 'pointer' ? 1.25 : modeRef.current === 'default' ? 1 : 1.04;
        const targetScale = modeScale * (p.pressed ? 0.84 : 1 + speedBoost);
        p.scale += (targetScale - p.scale) * 0.24;
      }

      if (wWrapRef.current) {
        wWrapRef.current.style.transform = `translate3d(${p.curX}px, ${p.curY}px, 0) translate(-50%, -50%) rotate(${p.tilt.toFixed(2)}deg) scale(${p.scale.toFixed(3)})`;
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${p.dotX}px, ${p.dotY}px, 0) translate(10px, 10px)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScrollRefresh);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, [enabled, reducedMotion, lang]);

  if (!enabled) return null;

  const isExpanded = mode === 'view' || mode === 'next';
  const isPointer = mode === 'pointer';
  const isHidden = !visible || mode === 'hidden';

  const wFill =
    surface === 'dark'
      ? isPointer
        ? '#B7F000'
        : '#F5F6FA'
      : '#343A46';

  const wStroke = surface === 'dark' ? '#111318' : '#F5F6FA';

  return (
    <div
      data-witt-cursor="active"
      data-cursor-mode={mode}
      data-cursor-surface={surface}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999]"
    >
      {/* Lagging Acid Green i-dot echo */}
      {!reducedMotion && (
        <div
          ref={dotRef}
          className="fixed left-0 top-0 pointer-events-none transition-opacity duration-200 will-change-transform"
          style={{
            opacity: isHidden || isExpanded ? 0 : 0.95,
          }}
        >
          <span className="block w-[7px] h-[7px] rounded-full bg-[#B7F000] border border-[#111318]/45 shadow-sm" />
        </div>
      )}

      {/* Main Dynamic W Isotipo Cursor */}
      <div
        ref={wWrapRef}
        className="fixed left-0 top-0 pointer-events-none transition-opacity duration-150 will-change-transform flex items-center justify-center"
        style={{
          opacity: isHidden ? 0 : 1,
        }}
      >
        {isExpanded ? (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#B7F000] text-[#111318] border-[1.5px] border-[#111318] shadow-[3px_3px_0px_#111318] whitespace-nowrap">
            <svg width="16" height="16" viewBox="0 0 116 116" fill="none" className="shrink-0">
              <path
                d="M14 34H32L44 76L56 34H69L81 76L93 34H110L90 88H75L62.5 50L50 88H35L14 34Z"
                fill="#111318"
              />
            </svg>
            <span className="text-[11px] font-extrabold uppercase tracking-wider leading-none">
              {badgeLabel || (mode === 'next' ? 'Next ↻' : 'Ver ↗')}
            </span>
          </div>
        ) : (
          <div className="relative flex items-center justify-center">
            {/* Acid Green accent ring on interactive pointer hover */}
            <span
              className={`absolute rounded-full border-2 border-[#B7F000] transition-all duration-200 ${
                isPointer ? 'w-10 h-10 opacity-100 scale-100' : 'w-6 h-6 opacity-0 scale-75'
              }`}
              style={{
                backgroundColor:
                  isPointer && surface === 'light'
                    ? 'rgba(183, 240, 0, 0.2)'
                    : isPointer && surface === 'dark'
                      ? 'rgba(183, 240, 0, 0.14)'
                      : 'transparent',
              }}
            />

            <svg
              width="26"
              height="26"
              viewBox="0 0 116 116"
              fill="none"
              className="relative drop-shadow-[0_2px_6px_rgba(17,19,24,0.22)]"
            >
              <path
                d="M14 34H32L44 76L56 34H69L81 76L93 34H110L90 88H75L62.5 50L50 88H35L14 34Z"
                fill={wFill}
                stroke={wStroke}
                strokeWidth="5"
                strokeLinejoin="round"
                style={{ paintOrder: 'stroke fill' }}
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
