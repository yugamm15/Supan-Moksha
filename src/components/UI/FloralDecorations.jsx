import { useMemo } from 'react';

/* ─────────────────────────────────────────────────────────────────────────────
   Decorative illustration kit. One consistent hand: fine gold line-work for
   the royal layer, soft filled blooms for the romantic layer.
   All decoration is aria-hidden.
   ───────────────────────────────────────────────────────────────────────────── */

/** Gold rule with a lotus-diamond centre. */
export function OrnamentDivider({ className = '', tone = 'gold', width = 220 }) {
  return (
    <svg
      className={`ornament-divider ornament-divider--${tone} ${className}`}
      width={width}
      height="24"
      viewBox="0 0 220 24"
      fill="none"
      aria-hidden="true"
    >
      <path className="draw" d="M0 12 H86" stroke="currentColor" strokeWidth="0.8" />
      <path className="draw" d="M134 12 H220" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="80" cy="12" r="1.6" fill="currentColor" />
      <circle cx="140" cy="12" r="1.6" fill="currentColor" />
      <path d="M110 2 L118 12 L110 22 L102 12 Z" stroke="currentColor" strokeWidth="0.9" />
      <path d="M110 7 L114 12 L110 17 L106 12 Z" fill="currentColor" />
      <path d="M94 12 C98 6 102 6 104 12 C102 18 98 18 94 12 Z" stroke="currentColor" strokeWidth="0.7" />
      <path d="M126 12 C122 6 118 6 116 12 C118 18 122 18 126 12 Z" stroke="currentColor" strokeWidth="0.7" />
    </svg>
  );
}

/** Corner flourish (paisley + vine), rotated per corner via CSS. */
export function CornerOrnament({ position = 'tl', className = '' }) {
  return (
    <svg className={`corner-ornament corner-ornament--${position} ${className}`} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <path className="draw" d="M4 116 V30 C4 14 14 4 30 4 H116" stroke="currentColor" strokeWidth="1" />
      <path className="draw" d="M12 116 V36 C12 22 22 12 36 12 H116" stroke="currentColor" strokeWidth="0.5" />
      <path
        d="M30 30 C44 18 62 24 60 40 C58 52 44 54 40 46 C37 40 44 34 49 39"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path d="M60 40 C70 44 78 40 84 32" stroke="currentColor" strokeWidth="0.7" />
      <path d="M40 46 C42 58 38 70 30 78" stroke="currentColor" strokeWidth="0.7" />
      <path d="M84 32 C86 26 92 24 96 26 C92 30 88 32 84 32 Z" fill="currentColor" opacity="0.7" />
      <path d="M30 78 C24 80 22 86 24 90 C28 86 30 82 30 78 Z" fill="currentColor" opacity="0.7" />
      <circle cx="22" cy="22" r="2.2" fill="currentColor" />
    </svg>
  );
}

/** Radial mandala built from petal rings — used large and very faint. */
export function Mandala({ className = '', rings = 'full' }) {
  const outer = useMemo(() => Array.from({ length: 24 }, (_, i) => i * 15), []);
  const mid = useMemo(() => Array.from({ length: 16 }, (_, i) => i * 22.5), []);
  const inner = useMemo(() => Array.from({ length: 8 }, (_, i) => i * 45), []);
  return (
    <svg className={`mandala ${className}`} viewBox="-100 -100 200 200" fill="none" aria-hidden="true">
      <circle r="96" stroke="currentColor" strokeWidth="0.35" />
      <circle r="92" stroke="currentColor" strokeWidth="0.25" strokeDasharray="0.6 2.4" />
      {rings === 'full' &&
        outer.map((a) => (
          <path key={`o${a}`} transform={`rotate(${a})`} d="M0 -62 C7 -70 7 -82 0 -90 C-7 -82 -7 -70 0 -62 Z" stroke="currentColor" strokeWidth="0.4" />
        ))}
      <circle r="60" stroke="currentColor" strokeWidth="0.35" />
      {mid.map((a) => (
        <g key={`m${a}`} transform={`rotate(${a})`}>
          <path d="M0 -30 C10 -38 10 -50 0 -58 C-10 -50 -10 -38 0 -30 Z" stroke="currentColor" strokeWidth="0.45" />
          <path d="M0 -36 C4 -40 4 -46 0 -50 C-4 -46 -4 -40 0 -36 Z" fill="currentColor" opacity="0.35" />
        </g>
      ))}
      <circle r="28" stroke="currentColor" strokeWidth="0.4" />
      {inner.map((a) => (
        <path key={`i${a}`} transform={`rotate(${a})`} d="M0 -8 C6 -14 6 -20 0 -26 C-6 -20 -6 -14 0 -8 Z" stroke="currentColor" strokeWidth="0.5" />
      ))}
      <circle r="6" stroke="currentColor" strokeWidth="0.5" />
      <circle r="2" fill="currentColor" />
    </svg>
  );
}

/** A five-petal bloom. */
function Bloom({ x, y, r = 10, fill = 'var(--blush)', center = 'var(--gold-soft)', rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy={-r * 0.62} rx={r * 0.46} ry={r * 0.66} transform={`rotate(${a})`} fill={fill} />
      ))}
      <circle r={r * 0.26} fill={center} />
    </g>
  );
}

/** Romantic floral sprig — blush blooms on a fine gold-green stem. */
export function FloralSprig({ className = '', flip = false, palette = 'blush' }) {
  const tones = {
    blush: ['var(--blush)', 'var(--peach)', '#f0a9b8'],
    marigold: ['#f6c453', 'var(--haldi-bright)', '#e89b1c'],
    mehndi: ['#e9eedd', 'var(--mehndi-soft)', '#cdd7b6'],
  }[palette];
  return (
    <svg
      className={`floral-sprig ${className}`}
      viewBox="0 0 160 220"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <path className="draw" d="M30 215 C40 160 60 120 110 70 C125 55 132 40 135 20" stroke="#9aa27a" strokeWidth="1.2" fill="none" />
      <path className="draw" d="M70 128 C55 110 48 92 52 70" stroke="#9aa27a" strokeWidth="1" fill="none" />
      {[
        [48, 170, -30],
        [62, 140, 35],
        [92, 95, -40],
        [118, 62, 30],
        [60, 100, -60],
      ].map(([x, y, r], i) => (
        <path
          key={i}
          d="M0 0 C6 -6 16 -6 22 0 C16 6 6 6 0 0 Z"
          transform={`translate(${x} ${y}) rotate(${r})`}
          fill="#b9c29a"
          opacity="0.75"
        />
      ))}
      <Bloom x={135} y={20} r={14} fill={tones[0]} />
      <Bloom x={52} y={66} r={11} fill={tones[1]} rotate={20} />
      <Bloom x={102} y={84} r={8} fill={tones[2]} rotate={40} />
      <circle cx="80" cy="118" r="3" fill={tones[1]} />
      <circle cx="40" cy="190" r="2.5" fill={tones[0]} />
    </svg>
  );
}

/** Floating petals & gold dust — CSS-animated (transform/opacity only). */
export function FloatingPetals({ count = 14, variant = 'blush', className = '' }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        // deterministic pseudo-random so SSR/hydration & re-renders are stable
        const r = (n) => {
          const x = Math.sin((i + 1) * 9301 + n * 49297) * 233280;
          return x - Math.floor(x);
        };
        return {
          left: `${r(1) * 100}%`,
          size: 8 + r(2) * 12,
          dur: 14 + r(3) * 14,
          delay: -r(4) * 28,
          drift: (r(5) - 0.5) * 160,
          spin: 180 + r(6) * 360,
          kind: i % 3 === 0 ? 'dust' : 'petal',
        };
      }),
    [count]
  );
  return (
    <div className={`petals petals--${variant} ${className}`} aria-hidden="true">
      {items.map((p, i) => (
        <span
          key={i}
          className={`petal petal--${p.kind}`}
          style={{
            left: p.left,
            '--size': `${p.kind === 'dust' ? p.size * 0.35 : p.size}px`,
            '--dur': `${p.dur}s`,
            '--delay': `${p.delay}s`,
            '--drift': `${p.drift}px`,
            '--spin': `${p.spin}deg`,
          }}
        />
      ))}
    </div>
  );
}

/** Small decorative paisley (buta). */
export function Paisley({ className = '' }) {
  return (
    <svg className={`paisley ${className}`} viewBox="0 0 60 90" fill="none" aria-hidden="true">
      <path d="M30 86 C8 80 2 56 12 38 C22 20 44 16 50 4 C58 24 56 50 46 68 C42 76 36 84 30 86 Z" stroke="currentColor" strokeWidth="1" />
      <path d="M30 76 C16 70 14 54 20 44 C26 34 40 30 44 20 C48 36 46 52 40 62 C37 68 34 72 30 76 Z" stroke="currentColor" strokeWidth="0.6" />
      <circle cx="30" cy="56" r="5" stroke="currentColor" strokeWidth="0.7" />
      <circle cx="30" cy="56" r="1.6" fill="currentColor" />
    </svg>
  );
}
