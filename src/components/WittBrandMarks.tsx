interface WordmarkProps {
  variant?: 'chalk' | 'dark' | 'cobalt';
  className?: string;
}

/**
 * Official Option 2 "witt" lowercase geometric wordmark:
 * - Square accent dot on the "i"
 * - Unified double-"tt" crossbar terminating in an upward-right arrow wedge
 */
export function WittWordmark({ variant = 'chalk', className = 'h-7 w-auto' }: WordmarkProps) {
  const fg = variant === 'chalk' ? '#141413' : '#F6F4EE';
  const accent = variant === 'chalk' ? '#1A4BFF' : '#C8F53B';

  return (
    <svg
      viewBox="0 0 530 185"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="witt"
    >
      {/* w */}
      <path
        d="M16 52H46L66 120L88 52H114L136 120L156 52H186L150 156H122L101 94L80 156H52L16 52Z"
        fill={fg}
      />
      {/* i stem */}
      <rect x="208" y="52" width="30" height="104" rx="4" fill={fg} />
      {/* i square spark dot */}
      <rect x="208" y="14" width="30" height="28" rx="4" fill={accent} />
      {/* first t */}
      <path
        d="M272 22H302V124C302 132 307 136 316 136H332V156H306C284 156 272 144 272 122V22Z"
        fill={fg}
      />
      {/* second t */}
      <path
        d="M362 22H392V124C392 132 397 136 406 136H426V156H396C374 156 362 144 362 122V22Z"
        fill={fg}
      />
      {/* fused crossbar */}
      <path d="M254 52H464L488 32L484 74L460 72H254V52Z" fill={fg} />
      {/* upward-right wedge */}
      <polygon points="458,36 508,26 486,74" fill={accent} />
    </svg>
  );
}

/**
 * Official Option 2 "Spark-Knot" standalone emblem
 */
export function SparkKnotEmblem({
  size = 36,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 116 116"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Emblema Spark-Knot de witt"
    >
      <rect
        x="4"
        y="4"
        width="108"
        height="108"
        rx="22"
        fill="#141413"
        stroke="#C8F53B"
        strokeWidth="5"
      />
      <path
        d="M22 40H36L45 72L55 40H67L77 72L86 40H100L84 90H71L61 58L51 90H38L22 40Z"
        fill="#F6F4EE"
      />
      <polygon points="80,20 104,16 94,40" fill="#C8F53B" />
    </svg>
  );
}
