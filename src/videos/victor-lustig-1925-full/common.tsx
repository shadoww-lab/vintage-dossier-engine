// Shared helpers for THE MAN WHO SOLD THE EIFFEL TOWER (victor-lustig-1925-full).
import React from "react";
import { random, spring, staticFile } from "remotion";
import { T } from "../../styles/dossier/tokens";
import { useSec } from "../../styles/dossier/kit";
import { INK } from "../../styles/dossier/pro";
import TL from "./timeline.json";

export type Ev = { kind: string; t: number; cps: number; text: string };
export const E = (TL as any).ev as Record<string, Ev>;
export const RED = T.color.red;
export const BRASS = "#c9a35a";
export const INK_SOFT = "rgba(42,33,24,0.72)";
export const MONO = T.font.mono;
export const SERIF = T.font.serif;

/** diagonal hatch pattern (put inside <defs>) */
export const Hatch: React.FC<{ id: string; color?: string; gap?: number; w?: number; rot?: number }> = ({ id, color = "rgba(42,33,24,0.30)", gap = 10, w = 1.6, rot = 45 }) => (
  <pattern id={id} width={gap} height={gap} patternUnits="userSpaceOnUse" patternTransform={`rotate(${rot})`}>
    <line x1={0} y1={0} x2={0} y2={gap} stroke={color} strokeWidth={w} />
  </pattern>
);

/** paper fibre overlay + double print border for living illustrations (use inside the card svg) */
export const FrameOverlay: React.FC<{ w: number; h: number; id: string; op?: number }> = ({ w, h, id, op = 0.42 }) => <>
  <defs>
    <pattern id={`pap${id}`} width={1400} height={1400} patternUnits="userSpaceOnUse">
      <image href={staticFile("paper_fiber.jpg")} width={1400} height={1400} />
    </pattern>
  </defs>
  <rect width={w} height={h} fill={`url(#pap${id})`} opacity={op} style={{ mixBlendMode: "multiply" }} />
  <rect x={16} y={16} width={w - 32} height={h - 32} fill="none" stroke={INK} strokeWidth={3} />
  <rect x={26} y={26} width={w - 52} height={h - 52} fill="none" stroke={INK} strokeWidth={1.2} />
</>;

/** man in a fedora - silhouette only, no face */
export const SilHat: React.FC<{ x: number; y: number; sc?: number; tone?: string; tone2?: string }> = ({ x, y, sc = 1, tone = "#2b221b", tone2 = "#3a2e25" }) => (
  <g transform={`translate(${x},${y}) scale(${sc})`}>
    <path d="M-152,230 Q-150,126 -72,96 L-48,78 L-46,42 Q-72,14 -64,-28 Q-72,-86 0,-88 Q72,-86 64,-28 Q72,14 46,42 L46,78 L72,96 Q150,126 152,230 Z" fill={tone} />
    <path d="M-56,78 L0,150 L56,78" fill="none" stroke="#e9dfc8" strokeWidth={7} opacity={0.85} />
    <path d="M0,150 L0,230" stroke="#e9dfc8" strokeWidth={5} opacity={0.55} />
    <path d="M-94,-44 Q-90,-96 -52,-110 L-50,-138 Q0,-150 50,-138 L52,-110 Q90,-96 94,-44 Z" fill={tone2} />
    <ellipse cx={0} cy={-46} rx={116} ry={20} fill={tone} />
    <path d="M-50,-112 Q0,-122 50,-112" fill="none" stroke="#e9dfc8" strokeWidth={5} opacity={0.35} />
  </g>
);

/** man in a suit - silhouette only, no face */
export const SilSuit: React.FC<{ x: number; y: number; sc?: number; tone?: string; tone2?: string }> = ({ x, y, sc = 1, tone = "#2b221b", tone2 = "#3a2e25" }) => (
  <g transform={`translate(${x},${y}) scale(${sc})`}>
    <path d="M-150,230 Q-148,132 -70,100 L-44,84 L-42,46 Q-66,16 -58,-26 Q-64,-86 0,-88 Q64,-86 58,-26 Q66,16 42,46 L44,84 L70,100 Q148,132 150,230 Z" fill={tone} />
    <path d="M-42,84 L0,170 L42,84 L22,80 L0,126 L-22,80 Z" fill="#e9dfc8" opacity={0.9} />
    <path d="M0,126 L0,230" stroke="#e9dfc8" strokeWidth={5} opacity={0.55} />
    <path d="M-8,128 L0,170 L8,128 L4,230 L-4,230 Z" fill={tone2} />
  </g>
);

/** push-pin (svg) that pops in with a spring */
export const PinDot: React.FC<{ x: number; y: number; t: number; color?: string; size?: number }> = ({ x, y, t, color = RED, size = 13 }) => {
  const { f, fr, fps } = useSec();
  if (f < fr(t)) return null;
  const p = spring({ frame: f - fr(t), fps, config: { damping: 9, stiffness: 320, mass: 0.5 } });
  return <g transform={`translate(${x},${y})`}>
    <ellipse cx={size * 0.55} cy={size * 0.85} rx={size * 1.15} ry={size * 0.6} fill="rgba(0,0,0,0.32)" />
    <g transform={`scale(${p})`}>
      <circle r={size} fill={color} stroke="#3a0d0c" strokeWidth={2.5} />
      <circle cx={-size * 0.3} cy={-size * 0.32} r={size * 0.3} fill="rgba(255,240,220,0.55)" />
    </g>
  </g>;
};

/** official / wax seal (svg) */
export const Seal: React.FC<{ x: number; y: number; r?: number; rot?: number; t?: number; text?: string; color?: string; bg?: string }> = ({ x, y, r = 70, rot = -8, t = -1, text = "RF", color = RED, bg }) => {
  const { f, fr, fps, s } = useSec();
  if (f < fr(t)) return null;
  const p = t < 0 ? 1 : spring({ frame: f - fr(t), fps, config: { damping: 12, stiffness: 240, mass: 0.6 } });
  const ring = t < 0 ? 1 : Math.min(1, Math.max(0, (s - t) / 0.45));
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${p})`} opacity={Math.min(1, p * 2)}>
    {bg ? <circle r={r} fill={bg} /> : null}
    <circle r={r} fill="none" stroke={color} strokeWidth={r * 0.09} />
    <circle r={r * 0.8} fill="none" stroke={color} strokeWidth={r * 0.035} strokeDasharray={`${r * 0.22} ${r * 0.1}`} opacity={ring} />
    <circle r={r * 0.58} fill="none" stroke={color} strokeWidth={r * 0.03} opacity={ring} />
    <text y={r * 0.14} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={r * 0.62} fill={color} opacity={ring}>{text}</text>
  </g>;
};

/** small brass corner ornament for certificates */
export const Corner: React.FC<{ x: number; y: number; sx?: number; sy?: number; color?: string; s?: number }> = ({ x, y, sx = 1, sy = 1, color = INK, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${sx * s},${sy * s})`} fill="none" stroke={color} strokeWidth={3}>
    <path d="M0,46 L0,0 L46,0" /><path d="M10,38 L10,10 L38,10" strokeWidth={1.5} /><circle cx={22} cy={22} r={5} fill={color} stroke="none" />
  </g>
);

/** chess knight silhouette (stylised horse head) */
export const KNIGHT_D = "M-16,26 L16,26 L16,10 Q24,-2 16,-14 Q10,-24 0,-26 L-6,-34 L-14,-34 L-11,-24 Q-24,-14 -24,0 L-14,0 Q-9,-8 -2,-9 Q4,-9 6,-3 L-6,7 Q-16,12 -16,26 Z";
export const Knight: React.FC<{ x: number; y: number; sc?: number; fill?: string; stroke?: string }> = ({ x, y, sc = 1, fill = "#efe3c6", stroke = INK }) => (
  <g transform={`translate(${x},${y}) scale(${sc})`}>
    <path d={KNIGHT_D} fill={fill} stroke={stroke} strokeWidth={4 / sc} strokeLinejoin="round" />
    <circle cx={-1} cy={-13} r={2.4} fill={stroke} />
    <rect x={-24} y={20} width={50} height={9} rx={3} fill={fill} stroke={stroke} strokeWidth={4 / sc} />
  </g>
);
/** chess pawn silhouette */
export const Pawn: React.FC<{ x: number; y: number; sc?: number; fill?: string; stroke?: string }> = ({ x, y, sc = 1, fill = "#3a2e24", stroke = INK }) => (
  <g transform={`translate(${x},${y}) scale(${sc})`}>
    <circle cx={0} cy={-26} r={11} fill={fill} stroke={stroke} strokeWidth={3 / sc} />
    <path d="M-15,20 Q-9,-4 0,-12 Q9,-4 15,20 Z" fill={fill} stroke={stroke} strokeWidth={3 / sc} />
    <rect x={-21} y={17} width={42} height={10} rx={3} fill={fill} stroke={stroke} strokeWidth={3 / sc} />
  </g>
);

/** newspaper-style grey text bars (svg) */
export const Bars: React.FC<{ x: number; y: number; cols: number; rows: number; cw: number; gapX?: number; gapY?: number; seed: string; color?: string; op?: number }> = ({ x, y, cols, rows, cw, gapX = 26, gapY = 30, seed, color = "rgba(42,33,24,0.42)", op = 0.8 }) => (
  <g opacity={op}>{Array.from({ length: cols * rows }, (_, i) => { const c = i % cols, r = Math.floor(i / cols); const w = cw * (r === rows - 1 ? 0.45 + random(`${seed}w${i}`) * 0.35 : 0.78 + random(`${seed}v${i}`) * 0.22); return <rect key={i} x={x + c * (cw + gapX)} y={y + r * gapY} width={w} height={9} rx={2} fill={color} />; })}</g>
);

/** spring pop helper value 0..1 (and overshoot) for a time t */
export const usePop = (t: number, cfg = { damping: 12, stiffness: 220, mass: 0.6 }) => {
  const { f, fr, fps } = useSec();
  if (f < fr(t)) return 0;
  return spring({ frame: f - fr(t), fps, config: cfg });
};
