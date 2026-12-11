/* Static desert-tactical backdrops: ballistics schematic, topo contours and a
   West Valley mesa ridge. All geometry is computed once at module load. */

const W = 1200;
const H = 600;

const MINOR = Array.from({ length: Math.floor(W / 30) + 1 }, (_, i) => i * 30);
const MINOR_Y = Array.from({ length: Math.floor(H / 30) + 1 }, (_, i) => i * 30);
const RANGES = [
  { x: 210, label: "25 YD" },
  { x: 390, label: "50 YD" },
  { x: 640, label: "100 YD" },
  { x: 900, label: "200 YD" },
  { x: 1110, label: "300 YD" },
];

export function BallisticsGrid({
  className = "",
  color = "#F59E0B",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <g stroke={color} strokeWidth="1">
        {MINOR.map((x) => (
          <line key={`x${x}`} x1={x} y1={0} x2={x} y2={H} opacity={x % 150 === 0 ? 0.12 : 0.045} />
        ))}
        {MINOR_Y.map((y) => (
          <line key={`y${y}`} x1={0} y1={y} x2={W} y2={y} opacity={y % 150 === 0 ? 0.12 : 0.045} />
        ))}
      </g>
      <path
        d="M40 430 Q 560 150 1110 360"
        fill="none"
        stroke={color}
        strokeWidth="1.6"
        strokeDasharray="7 7"
        opacity="0.5"
      />
      <path d="M40 430 L1110 430" stroke={color} strokeWidth="1" opacity="0.25" />
      {RANGES.map((r) => (
        <g key={r.label} opacity="0.55">
          <line x1={r.x} y1={420} x2={r.x} y2={440} stroke={color} strokeWidth="1.2" />
          <text
            x={r.x}
            y={462}
            fill={color}
            fontSize="13"
            fontFamily="ui-monospace, monospace"
            letterSpacing="2"
            textAnchor="middle"
          >
            {r.label}
          </text>
        </g>
      ))}
      <g transform="translate(1110 360)" stroke={color} fill="none" opacity="0.7">
        <circle r="30" strokeWidth="1.4" />
        <circle r="12" strokeWidth="1" />
        <line x1="-46" y1="0" x2="-16" y2="0" strokeWidth="1.2" />
        <line x1="16" y1="0" x2="46" y2="0" strokeWidth="1.2" />
        <line x1="0" y1="-46" x2="0" y2="-16" strokeWidth="1.2" />
        <line x1="0" y1="16" x2="0" y2="46" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

function contour(i: number): string {
  const base = 40 + i * 52;
  const pts: [number, number][] = [];
  for (let x = -40; x <= W + 40; x += 60) {
    const t = x / W;
    const y =
      base +
      22 * Math.sin(t * Math.PI * 2 * 1.2 + i * 0.7) +
      11 * Math.sin(t * Math.PI * 2 * 3.1 + i * 1.9);
    pts.push([x, Math.round(y * 10) / 10]);
  }
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let k = 1; k < pts.length - 1; k += 1) {
    const [x, y] = pts[k];
    const [nx, ny] = pts[k + 1];
    d += ` Q${x} ${y} ${(x + nx) / 2} ${(y + ny) / 2}`;
  }
  const last = pts[pts.length - 1];
  d += ` T${last[0]} ${last[1]}`;
  return d;
}

const CONTOURS = Array.from({ length: 12 }, (_, i) => contour(i));

export function TopoLines({
  className = "",
  color = "#F59E0B",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      {CONTOURS.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={i % 4 === 0 ? 1.3 : 0.8}
          opacity={i % 4 === 0 ? 0.22 : 0.11}
        />
      ))}
    </svg>
  );
}

export const RIDGE_PATH =
  "M0 140 L60 140 L84 104 L170 104 L188 128 L260 128 L300 86 L420 86 L446 118 L540 118 L560 100 L640 100 L668 132 L760 132 L800 92 L900 92 L930 124 L1020 124 L1050 108 L1120 108 L1140 136 L1200 136 V180 H0 Z";

export function Ridge({ className = "", fill = "#14110E" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 1200 180" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d={RIDGE_PATH} fill={fill} />
      <path
        d="M0 140 L60 140 L84 104 L170 104 L188 128 L260 128 L300 86 L420 86 L446 118 L540 118 L560 100 L640 100 L668 132 L760 132 L800 92 L900 92 L930 124 L1020 124 L1050 108 L1120 108 L1140 136 L1200 136"
        fill="none"
        stroke="rgba(245,158,11,0.35)"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
