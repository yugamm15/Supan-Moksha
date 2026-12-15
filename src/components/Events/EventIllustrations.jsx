/* Event-specific illustrations — same fine-line hand, different motifs. */

function MehndiArt() {
  const leaves = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg viewBox="-100 -100 200 200" fill="none" aria-hidden="true">
      <circle r="88" stroke="currentColor" strokeWidth="0.6" strokeDasharray="1 3" />
      {leaves.map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path className="draw" d="M0 -30 C14 -44 14 -62 0 -78 C-14 -62 -14 -44 0 -30 Z" stroke="currentColor" strokeWidth="0.9" />
          <path d="M0 -36 V-72" stroke="currentColor" strokeWidth="0.5" />
          {[-44, -52, -60].map((y) => (
            <path key={y} d={`M0 ${y} l6 -5 M0 ${y} l-6 -5`} stroke="currentColor" strokeWidth="0.45" />
          ))}
          <circle cy="-84" r="1.8" fill="currentColor" />
        </g>
      ))}
      <circle r="26" stroke="currentColor" strokeWidth="0.9" />
      <circle r="18" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={i} transform={`rotate(${i * 45})`} cy="-12" r="3" stroke="currentColor" strokeWidth="0.6" />
      ))}
      <circle r="4" fill="currentColor" />
    </svg>
  );
}

function EngagementArt() {
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <circle className="draw" cx="82" cy="118" r="42" stroke="currentColor" strokeWidth="3" />
      <circle cx="82" cy="118" r="36" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
      <circle className="draw" cx="122" cy="110" r="42" stroke="currentColor" strokeWidth="3" />
      <circle cx="122" cy="110" r="36" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
      {/* solitaire */}
      <path d="M110 58 L122 46 L134 58 L122 72 Z" stroke="currentColor" strokeWidth="1.2" fill="var(--engage-mist)" />
      <path d="M110 58 H134 M116 58 L122 72 L128 58 M116 58 L122 46 L128 58" stroke="currentColor" strokeWidth="0.6" />
      <path d="M118 72 L122 68 L126 72" stroke="currentColor" strokeWidth="1" />
      {[
        [40, 50, 1],
        [160, 40, 0.8],
        [168, 150, 1.1],
        [30, 160, 0.7],
        [150, 80, 0.6],
      ].map(([x, y, s], i) => (
        <path
          key={i}
          className="sparkle"
          style={{ '--i': i }}
          transform={`translate(${x} ${y}) scale(${s})`}
          d="M0 -9 C1 -2 2 -1 9 0 C2 1 1 2 0 9 C-1 2 -2 1 -9 0 C-2 -1 -1 -2 0 -9 Z"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

function Marigold({ x, y, r, rot = 0 }) {
  const ring = (n, rr, len, color) =>
    Array.from({ length: n }, (_, i) => (
      <ellipse key={`${rr}-${i}`} cx="0" cy={-rr} rx={len * 0.42} ry={len * 0.62} transform={`rotate(${(360 / n) * i})`} fill={color} />
    ));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {ring(16, r * 0.72, r * 0.5, '#e8941a')}
      {ring(12, r * 0.48, r * 0.44, '#f0b43c')}
      {ring(8, r * 0.24, r * 0.36, '#f6c453')}
      <circle r={r * 0.16} fill="#c98a12" />
    </g>
  );
}

function HaldiArt() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      {/* brass urli bowl */}
      <path d="M40 132 Q100 186 160 132 Z" fill="#d8a640" />
      <path d="M34 130 H166" stroke="#c79a45" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="100" cy="131" rx="58" ry="6" fill="#f6c453" opacity="0.9" />
      <path d="M86 166 H114 L118 176 H82 Z" fill="#c99a3a" />
      <Marigold x={64} y={112} r={26} />
      <Marigold x={104} y={98} r={32} rot={12} />
      <Marigold x={142} y={114} r={24} rot={-10} />
      {[
        [34, 52],
        [172, 64],
        [56, 30],
        [150, 30],
        [100, 40],
      ].map(([x, y], i) => (
        <ellipse key={i} className="haldi-petal" style={{ '--i': i }} cx={x} cy={y} rx="4" ry="7" fill="#f0b43c" transform={`rotate(${i * 40} ${x} ${y})`} />
      ))}
    </svg>
  );
}

function WeddingArt() {
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true">
      {/* mandap dome & arch */}
      <path className="draw" d="M40 186 V92 C40 52 70 30 100 22 C130 30 160 52 160 92 V186" stroke="currentColor" strokeWidth="1.4" />
      <path className="draw" d="M56 186 V98 C56 70 76 52 100 44 C124 52 144 70 144 98 V186" stroke="currentColor" strokeWidth="0.8" />
      <path d="M100 22 V8 M96 12 H104" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="100" cy="6" r="2.4" fill="currentColor" />
      {/* pillars */}
      {[40, 160].map((x) => (
        <g key={x}>
          <rect x={x - 6} y="178" width="12" height="8" stroke="currentColor" strokeWidth="0.8" />
          <path d={`M${x - 4} 120 h8 M${x - 4} 150 h8`} stroke="currentColor" strokeWidth="0.8" />
        </g>
      ))}
      {/* garlands / torans */}
      <path d="M56 98 Q78 118 100 98 Q122 118 144 98" stroke="currentColor" strokeWidth="0.8" />
      {[67, 89, 111, 133].map((x) => (
        <g key={x}>
          <path d={`M${x} 106 V${x % 2 ? 122 : 116}`} stroke="currentColor" strokeWidth="0.5" />
          <circle cx={x} cy={x % 2 ? 125 : 119} r="2.2" fill="currentColor" />
        </g>
      ))}
      {/* sacred fire (agni kund) */}
      <path d="M80 186 H120 L114 172 H86 Z" stroke="currentColor" strokeWidth="1" />
      <path className="flame" d="M100 170 C90 160 96 150 100 140 C104 150 110 160 100 170 Z" fill="var(--haldi-bright)" />
      <path className="flame flame--inner" d="M100 168 C95 162 98 156 100 150 C102 156 105 162 100 168 Z" fill="#e8941a" />
      {/* kalash on either side */}
      {[70, 130].map((x) => (
        <g key={x} transform={`translate(${x} 166)`}>
          <path d="M-8 20 C-12 10 -10 2 -5 0 H5 C10 2 12 10 8 20 Z" stroke="currentColor" strokeWidth="0.8" />
          <path d="M-6 0 C-6 -6 6 -6 6 0" stroke="currentColor" strokeWidth="0.8" />
          <path d="M-5 -5 C-10 -12 -4 -14 0 -10 C4 -14 10 -12 5 -5" fill="var(--mehndi)" opacity="0.6" />
        </g>
      ))}
    </svg>
  );
}

/** Ganesh Sthapana — a mangal kalash with coconut, mango leaves and a swastik, flanked by diyas. */
function GaneshArt() {
  const leaves = [-62, -32, 0, 32, 62];
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <circle cx="100" cy="112" r="88" stroke="currentColor" strokeWidth="0.6" strokeDasharray="1 3" />
      {/* mango leaves */}
      {leaves.map((a) => (
        <g key={a} transform={`rotate(${a} 100 98)`}>
          <path className="draw" d="M100 98 C88 84 88 64 100 46 C112 64 112 84 100 98 Z" fill="var(--mehndi)" fillOpacity="0.28" stroke="currentColor" strokeWidth="0.9" />
          <path d="M100 94 V52" stroke="currentColor" strokeWidth="0.45" />
        </g>
      ))}
      {/* coconut */}
      <ellipse cx="100" cy="80" rx="15" ry="19" fill="#c98a12" fillOpacity="0.45" stroke="currentColor" strokeWidth="1" />
      <path d="M92 66 C96 74 96 86 92 94 M100 62 V98 M108 66 C104 74 104 86 108 94" stroke="currentColor" strokeWidth="0.45" />
      {/* kalash */}
      <path d="M84 98 H116 L112 108 H88 Z" stroke="currentColor" strokeWidth="1" fill="#f0b43c" fillOpacity="0.35" />
      <path className="draw" d="M88 108 C58 114 50 150 66 170 C76 182 124 182 134 170 C150 150 142 114 112 108 Z" stroke="currentColor" strokeWidth="1.3" fill="#f6c453" fillOpacity="0.28" />
      <path d="M62 132 H138" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 2" />
      {/* swastik */}
      <g transform="translate(100 150)" stroke="#a8321f" strokeWidth="2.2" strokeLinecap="round">
        <path d="M0 -12 V12 M-12 0 H12 M0 -12 H9 M12 0 V9 M0 12 H-9 M-12 0 V-9" />
      </g>
      {[[-6, -6], [6, -6], [-6, 6], [6, 6]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={100 + x} cy={150 + y} r="1.4" fill="#a8321f" />
      ))}
      {/* diyas */}
      {[38, 162].map((x) => (
        <g key={x} transform={`translate(${x} 176)`}>
          <path d="M-14 0 C-10 10 10 10 14 0 Z" stroke="currentColor" strokeWidth="1" fill="#d8a640" fillOpacity="0.5" />
          <path className="flame" d="M0 -2 C-5 -8 -2 -14 0 -20 C2 -14 5 -8 0 -2 Z" fill="var(--haldi-bright)" />
        </g>
      ))}
    </svg>
  );
}

/** Mameru — gifts from the maternal family: folded sarees on a decorated patara (gift chest). */
function MameruArt() {
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <circle cx="100" cy="108" r="88" stroke="currentColor" strokeWidth="0.6" strokeDasharray="1 3" />
      {/* folded sarees */}
      <rect className="draw" x="62" y="66" width="76" height="18" rx="5" stroke="currentColor" strokeWidth="1" fill="#e9a0b4" fillOpacity="0.45" />
      <path d="M62 78 H138" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 2" />
      <rect className="draw" x="56" y="84" width="88" height="20" rx="5" stroke="currentColor" strokeWidth="1" fill="var(--mehndi)" fillOpacity="0.3" />
      <path d="M56 97 H144" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 2" />
      {/* bow */}
      <path d="M100 66 C88 52 76 56 84 64 C88 68 96 66 100 66 C104 66 112 68 116 64 C124 56 112 52 100 66 Z" stroke="currentColor" strokeWidth="1" fill="#e9a0b4" fillOpacity="0.5" />
      <circle cx="100" cy="65" r="3" fill="currentColor" />
      {/* patara chest */}
      <path className="draw" d="M44 104 H156 V170 C156 176 152 180 146 180 H54 C48 180 44 176 44 170 Z" stroke="currentColor" strokeWidth="1.3" fill="#d8a640" fillOpacity="0.22" />
      <path d="M44 116 H156" stroke="currentColor" strokeWidth="0.9" />
      {[64, 100, 136].map((x) => (
        <path key={x} d={`M${x} 130 L${x + 10} 146 L${x} 162 L${x - 10} 146 Z`} stroke="currentColor" strokeWidth="0.8" />
      ))}
      {[64, 100, 136].map((x) => (
        <circle key={`d${x}`} cx={x} cy="146" r="2.4" fill="currentColor" />
      ))}
      <path d="M92 116 V126 H108 V116" stroke="currentColor" strokeWidth="0.9" />
      {/* sparkles */}
      {[[36, 70, 0.8], [166, 62, 1], [170, 150, 0.7]].map(([x, y, sc], i) => (
        <path key={i} className="sparkle" style={{ '--i': i }} transform={`translate(${x} ${y}) scale(${sc})`} d="M0 -9 C1 -2 2 -1 9 0 C2 1 1 2 0 9 C-1 2 -2 1 -9 0 C-2 -1 -1 -2 0 -9 Z" fill="currentColor" />
      ))}
    </svg>
  );
}

/** Jaan Prasthan — the baraat's royal chhatri (umbrella) with swaying tassels and a garland. */
function BaraatArt() {
  const scallops = Array.from({ length: 8 }, (_, i) => 36 + i * 16);
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <circle cx="100" cy="108" r="88" stroke="currentColor" strokeWidth="0.6" strokeDasharray="1 3" />
      {/* finial */}
      <path d="M100 30 V18" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="100" cy="15" r="3.4" fill="currentColor" />
      {/* canopy */}
      <path className="draw" d="M36 92 C40 56 70 32 100 30 C130 32 160 56 164 92 Z" stroke="currentColor" strokeWidth="1.3" fill="#a8321f" fillOpacity="0.22" />
      <path d="M58 90 C62 64 80 44 100 40 C120 44 138 64 142 90" stroke="currentColor" strokeWidth="0.6" />
      <path d="M100 30 V92" stroke="currentColor" strokeWidth="0.6" />
      {/* scalloped edge + tassels */}
      {scallops.map((x) => (
        <g key={x}>
          <path d={`M${x} 92 Q${x + 8} 104 ${x + 16} 92`} stroke="currentColor" strokeWidth="1" fill="#f0b43c" fillOpacity="0.35" />
          <path d={`M${x + 8} 99 V112`} stroke="currentColor" strokeWidth="0.5" />
          <circle cx={x + 8} cy="114" r="2.2" fill="currentColor" />
        </g>
      ))}
      {/* pole */}
      <path d="M100 92 V182" stroke="currentColor" strokeWidth="1.6" />
      <path d="M94 182 H106" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      {/* marigold garland on the pole */}
      {[128, 140, 152].map((y, i) => (
        <circle key={y} cx={100 + (i % 2 ? 5 : -5)} cy={y} r="4.2" fill="#e8941a" />
      ))}
      {/* shehnai notes */}
      {[[44, 140], [156, 132], [150, 162]].map(([x, y], i) => (
        <g key={i} className="haldi-petal" style={{ '--i': i }} transform={`translate(${x} ${y})`}>
          <ellipse cx="0" cy="6" rx="4" ry="3" fill="currentColor" />
          <path d="M4 6 V-8 L10 -5" stroke="currentColor" strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
}

export const EVENT_ART = {
  ganesh: GaneshArt,
  mameru: MameruArt,
  ring: EngagementArt,
  baraat: BaraatArt,
  mehndi: MehndiArt,
  engagement: EngagementArt,
  haldi: HaldiArt,
  wedding: WeddingArt,
};
