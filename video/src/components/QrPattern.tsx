import { useMemo } from "react";

/** A decorative QR-style grid (not a real code) with the three finder squares. */
export const QrPattern: React.FC<{ size: number; color: string; seed?: number }> = ({
  size,
  color,
  seed = 7,
}) => {
  const N = 25;
  const cells = useMemo(() => {
    let s = seed;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    const out: Array<[number, number]> = [];
    const inFinder = (x: number, y: number) =>
      (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8);
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        if (!inFinder(x, y) && rand() > 0.52) out.push([x, y]);
      }
    }
    return out;
  }, [seed]);

  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={7} height={7} rx={1.6} fill={color} />
      <rect x={x + 1} y={y + 1} width={5} height={5} rx={1} fill="#fff" />
      <rect x={x + 2} y={y + 2} width={3} height={3} rx={0.7} fill={color} />
    </g>
  );

  return (
    <svg width={size} height={size} viewBox={`0 0 ${N} ${N}`} shapeRendering="geometricPrecision">
      <rect width={N} height={N} fill="#fff" />
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x + 0.08} y={y + 0.08} width={0.84} height={0.84} rx={0.22} fill={color} />
      ))}
      {finder(0, 0)}
      {finder(N - 7, 0)}
      {finder(0, N - 7)}
    </svg>
  );
};
