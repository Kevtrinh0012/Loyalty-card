import { useCurrentFrame } from "remotion";
import { COLORS, FONTS } from "../../theme";

const DRINKS = {
  latte: ["#6B4226", "#B88A62", "#EDE3D1"],
  matcha: ["#4F7A36", "#94B86E", "#EEF2E0"],
} as const;

/** Flat vector iced drink in a clear cup with a Matcha & Crumb sleeve. */
export const IcedCup: React.FC<{ drink?: keyof typeof DRINKS; size?: number }> = ({ drink = "latte", size = 1 }) => {
  const frame = useCurrentFrame();
  const [top, mid, bottom] = DRINKS[drink];
  const bob = Math.sin(frame / 22) * 4; // very slow, gentle float
  const id = `cup-${drink}`;

  return (
    <svg width={360 * size} height={540 * size} viewBox="0 0 360 540" style={{ transform: `translateY(${bob}px)`, overflow: "visible" }}>
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d="M52 140 H308 L278 508 Q276 520 264 520 H96 Q84 520 82 508 Z" />
        </clipPath>
        <linearGradient id={`${id}-drink`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="0.45" stopColor={mid} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      {/* shadow */}
      <ellipse cx="180" cy="532" rx="120" ry="12" fill="rgba(0,0,0,0.35)" />
      {/* straw */}
      <rect x="196" y="20" width="16" height="300" rx="8" fill={COLORS.forest} transform="rotate(12 204 170)" />
      {/* drink + ice */}
      <g clipPath={`url(#${id}-clip)`}>
        <rect x="40" y="176" width="280" height="360" fill={`url(#${id}-drink)`} />
        {[
          [92, 196, 14],
          [172, 186, -10],
          [236, 206, 18],
          [120, 262, -6],
          [210, 270, 8],
        ].map(([x, y, r], i) => (
          <rect key={i} x={x} y={y} width="58" height="54" rx="12" fill="rgba(255,255,255,0.32)" stroke="rgba(255,255,255,0.5)" strokeWidth="2" transform={`rotate(${r} ${x + 29} ${y + 27})`} />
        ))}
      </g>
      {/* cup outline */}
      <path d="M52 140 H308 L278 508 Q276 520 264 520 H96 Q84 520 82 508 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(248,250,252,0.55)" strokeWidth="3" />
      {/* lid */}
      <path d="M40 140 Q40 92 180 88 Q320 92 320 140 Z" fill="rgba(255,255,255,0.10)" stroke="rgba(248,250,252,0.55)" strokeWidth="3" />
      <rect x="34" y="132" width="292" height="18" rx="9" fill="rgba(248,250,252,0.85)" />
      {/* sleeve */}
      <path d="M66 320 H294 L284 430 H76 Z" fill={COLORS.forest} />
      <text x="180" y="372" textAnchor="middle" fontFamily={FONTS.serif} fontSize="34" fill={COLORS.gold}>
        Matcha &amp; Crumb
      </text>
      <text x="180" y="404" textAnchor="middle" fontFamily={FONTS.sans} fontWeight={600} fontSize="13" letterSpacing="3" fill="rgba(248,250,252,0.7)">
        {drink === "latte" ? "ICED OAT LATTE" : "ICED MATCHA"}
      </text>
    </svg>
  );
};
