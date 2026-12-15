import { asset } from '../../data/weddingData';

/* ─────────────────────────────────────────────────────────────────────────────
   Royal palace gateway artwork using public/images/door.jpg (1672 × 941, 16:9).
   Doorway cavity sits at x 579–1093 (514 px), y 156–874 (718 px); seam at x 836.
   Outer arch, pillars, jharokhas, toran and diya bowls stay stationary while
   the two inner door leaves swing open in 3D. All decorative and aria-hidden.
   ───────────────────────────────────────────────────────────────────────────── */

export const DOOR_IMG = 'images/door.jpg'; // compressed copy of Door.png (3 MB → ~0.5 MB)

// Exact cusped Mughal arch doorway path in 1672 × 941 native coordinates
const ARCH_PATH_NATIVE =
  'M579 874 L579 310 ' +
  'C579 282 595 268 614 252 ' +
  'C626 234 648 222 672 206 ' +
  'C696 190 732 178 776 168 ' +
  'C804 162 822 158 836 156 ' +
  'C850 158 868 162 896 168 ' +
  'C940 178 976 190 1000 206 ' +
  'C1024 222 1046 234 1058 252 ' +
  'C1077 268 1093 282 1093 310 ' +
  'L1093 874 Z';

/** Masks and clips — defined once, shared by the outer gateway and swinging doors. */
export function PalaceDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {/* Cutout mask for the static outer gateway: white everywhere except the doorway */}
        <mask id="pd-arch-cutout" maskUnits="userSpaceOnUse" x="0" y="0" width="1672" height="941">
          <rect x="0" y="0" width="1672" height="941" fill="white" />
          <path d={ARCH_PATH_NATIVE} fill="black" />
        </mask>

        {/* Left & right door leaf clips in native 1672 × 941 coordinates */}
        <clipPath id="pd-leaf-left" clipPathUnits="userSpaceOnUse">
          <path
            d="M579 874 L579 310 C579 282 595 268 614 252 C626 234 648 222 672 206 C696 190 732 178 776 168 C804 162 822 158 836 156 L836 874 Z"
          />
        </clipPath>
        <clipPath id="pd-leaf-right" clipPathUnits="userSpaceOnUse">
          <path
            d="M836 874 L836 156 C850 158 868 162 896 168 C940 178 976 190 1000 206 C1024 222 1046 234 1058 252 C1077 268 1093 282 1093 310 L1093 874 Z"
          />
        </clipPath>

        {/* Normalized 0–1 doorway silhouette so the backlight stays inside the arch */}
        <clipPath id="pd-doorway" clipPathUnits="objectBoundingBox">
          <path
            d="M0 1 L0 0.2145 C0 0.1755 0.0311 0.1560 0.0681 0.1337 C0.0914 0.1086 0.1342 0.0919 0.1809 0.0696 C0.2276 0.0474 0.2977 0.0306 0.3833 0.0167 C0.4377 0.0084 0.4728 0.0028 0.5 0 C0.5272 0.0028 0.5623 0.0084 0.6167 0.0167 C0.7023 0.0306 0.7724 0.0474 0.8191 0.0696 C0.8658 0.0919 0.9086 0.1086 0.9319 0.1337 C0.9689 0.1560 1 0.1755 1 0.2145 L1 1 Z"
          />
        </clipPath>
      </defs>
    </svg>
  );
}

/** One half of the palace doors sliced cleanly from Door.png so it swings in 3D. */
export function DoorLeaf({ side = 'left' }) {
  const isLeft = side === 'left';
  return (
    <div className={`door door--${side}`}>
      <svg
        className="door__art"
        viewBox={isLeft ? '579 156 257 718' : '836 156 257 718'}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g clipPath={`url(#pd-leaf-${side})`}>
          <image href={asset(DOOR_IMG)} x="0" y="0" width="1672" height="941" />
        </g>
      </svg>
      <span className="door__shade" />
    </div>
  );
}

/** Static palace facade, cusped arch, pillars, jharokhas, marigold toran and floor. */
export function PalaceGateway() {
  return (
    <svg className="palace__arch" viewBox="0 0 1672 941" preserveAspectRatio="none" aria-hidden="true">
      <image href={asset(DOOR_IMG)} x="0" y="0" width="1672" height="941" mask="url(#pd-arch-cutout)" />
    </svg>
  );
}

/** Living flame & warm glow layered onto the painted brass diyas in Door.png. */
export function Diya({ side }) {
  return (
    <div className={`diya diya--${side}`} aria-hidden="true">
      <span className="diya__glow" />
      <span className="diya__flame" />
    </div>
  );
}
