import { wittAsset } from '../data/wittBrandData';

interface WittLogoProps {
  variant?: 'primary' | 'dark' | 'black' | 'white';
  className?: string;
}

/**
 * Official witt custom geometric wordmark (extracted from manual_marca_Witt.html).
 * Preserves aspect ratio strictly — never stretches, rotates, or replaces with commercial fonts.
 */
export function WittWordmark({ variant = 'primary', className = 'h-7 w-auto' }: WittLogoProps) {
  const src =
    variant === 'dark' || variant === 'white'
      ? wittAsset('images/witt/brand/witt-wordmark-light.svg')
      : wittAsset('images/witt/brand/witt-wordmark-graphite.svg');

  return (
    <img
      src={src}
      alt="witt"
      className={`object-contain select-none pointer-events-none ${className}`}
      draggable={false}
    />
  );
}

interface WittIsotipoProps {
  variant?: 'framed-graphite' | 'framed-light' | 'graphite' | 'light';
  size?: number;
  className?: string;
}

/**
 * Official independent "W" isotipo from Manual de Marca WItt (Vector clean SVG matching witt-isotipo-framed-graphite.webp).
 */
export function WittIsotipo({
  variant = 'framed-graphite',
  size = 32,
  className = '',
}: WittIsotipoProps) {
  if (variant === 'framed-graphite') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 116 116"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Isotipo oficial W de witt"
      >
        <rect
          x="4"
          y="4"
          width="108"
          height="108"
          rx="22"
          fill="#343A46"
          stroke="#B7F000"
          strokeWidth="6"
        />
        <path
          d="M24 38H39L48 73L58 38H69L79 73L88 38H102L86 84H73L63.5 52L54 84H41L24 38Z"
          fill="#F5F6FA"
        />
      </svg>
    );
  }

  if (variant === 'framed-light') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 116 116"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Isotipo oficial W de witt"
      >
        <rect
          x="4"
          y="4"
          width="108"
          height="108"
          rx="22"
          fill="#F5F6FA"
          stroke="#B7F000"
          strokeWidth="6"
        />
        <path
          d="M24 38H39L48 73L58 38H69L79 73L88 38H102L86 84H73L63.5 52L54 84H41L24 38Z"
          fill="#343A46"
        />
      </svg>
    );
  }

  const fill = variant === 'light' ? '#F5F6FA' : '#343A46';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 116 116"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label="Isotipo oficial W de witt"
    >
      <path
        d="M14 34H32L44 76L56 34H69L81 76L93 34H110L90 88H75L62.5 50L50 88H35L14 34Z"
        fill={fill}
      />
    </svg>
  );
}
