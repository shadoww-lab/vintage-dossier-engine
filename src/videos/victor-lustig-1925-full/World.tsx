// THE MAN WHO SOLD THE EIFFEL TOWER · PARIS 1925 - full documentary (121.0 s).
// THEME: bloodLeather · MAIN MAP STYLE: pin-board Europe chart · OPENER: sealed government envelope + invitation card.
// 6 LIVING ILLUSTRATIONS (Illustrations.tsx): scrap day, Crillon dusk, tower in fog, night steamer, stage illusion, Paris dawn.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BurnFlash, clamp, FilmLayer, StringLine, useSec } from "../../styles/dossier/kit";
import {
  Blinds, Cam3D, camAt, CK, DepthOfField, DustBeam, EZ, EaseName, Fade, INK, LampPools, PaperCard, ProDesk,
} from "../../styles/dossier/pro";
import { ForeLayer, FG, SectionGrade, rackFocus, Wisps } from "../../styles/dossier/anim";
import { THEMES, ThemeGrade } from "../../styles/dossier/variety";
import TL from "./timeline.json";
import { R } from "./layout";
import { E, MONO, RED, SERIF } from "./common";
import { LivingIllustrations, L1P, L2P, L3P, L4P, L5P, L6P } from "./Illustrations";
import { Opener, Letterhead, Cert, News, Year1925, CaseFile, Forged, Factor, Balance, Force1, Force2, Force3, Chess } from "./CardsA";
import { Cost, Dossier, Poisson, Ladder, TwoCards, Contract, Payment, Edito, Plainte, Plainte2, Pride, CoverUp } from "./CardsB";
import { MapBoard, Failed, Strike, Gazette, Fanned, Ambition, Offer } from "./CardsC";

const TH = THEMES.bloodLeather;

// ---------------------------------------------------------------- camera
type CS = { T: number; N: number; x: number; y: number; z0: number; z1: number; z2: number; a0: number; a1: number; a2: number; roll: number; dy?: number; e0?: EaseName };
/** 4 keys per section: whip-in arrival (T+0.15), settle (T+0.72), mid push, end push (N-0.13) */
const card = (c: CS): CK[] => {
  const a = c.T + 0.15, s1 = c.T + 0.72, e = c.N - 0.13, p = s1 + (e - s1) * 0.5, dy = c.dy ?? 0;
  return [
    { t: a, x: c.x, y: c.y, z: c.z0, tilt: c.a0, roll: c.roll, e: c.e0 ?? "io" },
    { t: s1, x: c.x, y: c.y + dy * 0.4, z: c.z1, tilt: c.a1, roll: 0, e: "out" },
    { t: p, x: c.x + 6, y: c.y + dy * 0.75, z: (c.z1 + c.z2) / 2, tilt: (c.a1 + c.a2) / 2, roll: 0, e: "soft" },
    { t: e, x: c.x + 10, y: c.y + dy, z: c.z2, tilt: c.a2, roll: 0, e: "soft" },
  ];
};
const ILL = (T: number, N: number, P: { x: number; y: number }, z2: number, dy: number, roll = -0.8): CK[] =>
  card({ T, N, x: P.x, y: P.y, z0: 1.04, z1: 1.1, z2, a0: 13, a1: 8, a2: 6, roll, dy });

const CAM: CK[] = [
  // 1 · opener (rack focus)
  { t: 0, x: -900, y: 0, z: 1.56, tilt: 28, roll: -2.4 },
  { t: 0.22, x: -900, y: 2, z: 1.58, tilt: 27, roll: -2.2, e: "soft" },
  { t: 1.15, x: -892, y: 8, z: 1.66, tilt: 22, roll: -1.2, e: "out" },
  { t: 2.3, x: -886, y: 14, z: 1.72, tilt: 19, roll: -0.6, e: "soft" },
  { t: 3.99, x: -876, y: 20, z: 1.74, tilt: 17, roll: -0.3, e: "soft" },
  // 2 · letterhead
  ...card({ T: 4.12, N: 6.15, x: R.LHEAD.x, y: R.LHEAD.y, z0: 1.34, z1: 1.44, z2: 1.5, a0: 16, a1: 11, a2: 10, roll: 1.6, dy: 20 }),
  // 3 · L1 scrap day (crane reveal)
  ...ILL(6.15, 12.78, L1P, 1.2, 60, -0.6),
  // 4 · certificate
  ...card({ T: 12.78, N: 15.2, x: R.CERT.x, y: R.CERT.y, z0: 1.24, z1: 1.36, z2: 1.44, a0: 15, a1: 10, a2: 8, roll: 1.4, dy: 16 }),
  // 5 · newspaper
  ...card({ T: 15.2, N: 16.85, x: R.NEWS.x, y: R.NEWS.y, z0: 1.02, z1: 1.06, z2: 1.09, a0: 16, a1: 10, a2: 8, roll: -1.6, dy: 10 }),
  // 6 · 1925
  ...card({ T: 16.85, N: 18.62, x: R.Y1925.x, y: R.Y1925.y, z0: 1.3, z1: 1.4, z2: 1.5, a0: 15, a1: 10, a2: 8, roll: 1.8, dy: 12 }),
  // 7 · Lustig case file
  ...card({ T: 18.62, N: 22.95, x: R.CASE.x, y: R.CASE.y, z0: 1.24, z1: 1.34, z2: 1.42, a0: 15, a1: 9, a2: 7, roll: -1.4, dy: 20 }),
  // 8 · forged letter
  ...card({ T: 22.95, N: 25.78, x: R.FORGED.x, y: R.FORGED.y, z0: 1.24, z1: 1.34, z2: 1.42, a0: 15, a1: 9, a2: 7, roll: 1.6, dy: 20 }),
  // 9 · the human factor
  ...card({ T: 25.78, N: 28.45, x: R.FACTOR.x, y: R.FACTOR.y, z0: 1.3, z1: 1.4, z2: 1.5, a0: 15, a1: 9, a2: 7, roll: -1.4, dy: 16 }),
  // 10 · balance scale
  ...card({ T: 28.45, N: 31.95, x: R.BALANCE.x, y: R.BALANCE.y, z0: 1.24, z1: 1.32, z2: 1.38, a0: 15, a1: 9, a2: 7, roll: 1.2, dy: 20 }),
  // 11 · three forces (pan 1 -> 2 -> 3, then pull back to show all three)
  { t: 32.1, x: R.F1.x, y: R.F1.y, z: 1.42, tilt: 12, roll: -1.2, e: "io" },
  { t: 32.72, x: R.F1.x, y: R.F1.y + 6, z: 1.5, tilt: 9, roll: 0, e: "out" },
  { t: 32.9, x: R.F1.x, y: R.F1.y + 8, z: 1.52, tilt: 8, roll: 0, e: "soft" },
  { t: 33.15, x: R.F2.x, y: R.F2.y, z: 1.42, tilt: 12, roll: 1.0, e: "io" },
  { t: 33.78, x: R.F2.x, y: R.F2.y + 6, z: 1.5, tilt: 9, roll: 0, e: "out" },
  { t: 34.25, x: R.F2.x, y: R.F2.y + 8, z: 1.52, tilt: 8, roll: 0, e: "soft" },
  { t: 34.55, x: R.F3.x, y: R.F3.y, z: 1.42, tilt: 12, roll: -1.0, e: "io" },
  { t: 35.25, x: R.F3.x, y: R.F3.y + 6, z: 1.5, tilt: 9, roll: 0, e: "out" },
  { t: 35.45, x: R.F3.x, y: R.F3.y + 8, z: 1.52, tilt: 8, roll: 0, e: "soft" },
  { t: 35.98, x: 5600, y: 2300, z: 0.58, tilt: 15, roll: 0, e: "io" },
  { t: 36.55, x: 5600, y: 2302, z: 0.57, tilt: 13, roll: 0, e: "soft" },
  { t: 36.9, x: 5600, y: 2304, z: 0.57, tilt: 12, roll: 0, e: "soft" },
  // 12 · chessboard
  ...card({ T: 37.1, N: 39.9, x: R.CHESS.x, y: R.CHESS.y, z0: 1.16, z1: 1.24, z2: 1.3, a0: 15, a1: 9, a2: 7, roll: 1.2, dy: 20 }),
  // 13 · L2 Crillon dusk
  ...ILL(39.9, 44.9, L2P, 1.2, 60, -0.8),
  // 14 · cost chart
  ...card({ T: 44.9, N: 50.3, x: R.COST.x, y: R.COST.y, z0: 1.18, z1: 1.24, z2: 1.3, a0: 15, a1: 9, a2: 7, roll: 1.4, dy: 20 }),
  // 15 · L3 tower in fog
  ...ILL(50.3, 54.1, L3P, 1.18, 40, -0.6),
  // 16 · secrecy dossier + gauge
  ...card({ T: 54.1, N: 57.8, x: R.DOSSIER.x, y: R.DOSSIER.y, z0: 1.18, z1: 1.26, z2: 1.34, a0: 15, a1: 9, a2: 7, roll: 1.2, dy: 16 }),
  // 17 · Poisson case file
  ...card({ T: 57.8, N: 61.9, x: R.POISSON.x, y: R.POISSON.y, z0: 1.24, z1: 1.34, z2: 1.42, a0: 15, a1: 9, a2: 7, roll: -1.4, dy: 20 }),
  // 18 · social ladder
  ...card({ T: 61.9, N: 66.0, x: R.LADDER.x, y: R.LADDER.y, z0: 1.16, z1: 1.24, z2: 1.32, a0: 15, a1: 9, a2: 7, roll: 1.2, dy: 20 }),
  // 19 · two linked dossiers
  ...card({ T: 66.0, N: 68.88, x: R.TWOC.x, y: R.TWOC.y, z0: 1.22, z1: 1.32, z2: 1.42, a0: 15, a1: 9, a2: 7, roll: -1.2, dy: 16 }),
  // 20 · contract clause
  ...card({ T: 68.88, N: 72.5, x: R.CONTRACT.x, y: R.CONTRACT.y, z0: 1.2, z1: 1.3, z2: 1.38, a0: 15, a1: 9, a2: 7, roll: 1.2, dy: 20 }),
  // 21 · payment (crash-in)
  ...card({ T: 72.5, N: 74.0, x: R.PAYMENT.x, y: R.PAYMENT.y, z0: 1.5, z1: 1.62, z2: 1.7, a0: 16, a1: 10, a2: 8, roll: -1.6, dy: 8, e0: "crash" }),
  // 22 · L4 night steamer
  ...ILL(74.0, 76.25, L4P, 1.18, 40, -0.8),
  // 23 · editorial
  ...card({ T: 76.25, N: 79.0, x: R.EDITO.x, y: R.EDITO.y, z0: 1.24, z1: 1.34, z2: 1.46, a0: 15, a1: 9, a2: 7, roll: 1.4, dy: 20 }),
  // 24 · plainte (not filed)
  ...card({ T: 79.0, N: 82.45, x: R.PLAINTE.x, y: R.PLAINTE.y, z0: 1.14, z1: 1.2, z2: 1.26, a0: 15, a1: 9, a2: 7, roll: -1.2, dy: 20 }),
  // 25 · plainte (silence)
  ...card({ T: 82.45, N: 85.35, x: R.PLAINTE2.x, y: R.PLAINTE2.y, z0: 1.2, z1: 1.28, z2: 1.36, a0: 15, a1: 9, a2: 7, roll: 1.2, dy: 20 }),
  // 26 · pride
  ...card({ T: 85.35, N: 87.9, x: R.PRIDE.x, y: R.PRIDE.y, z0: 1.3, z1: 1.4, z2: 1.5, a0: 15, a1: 9, a2: 7, roll: -1.2, dy: 16 }),
  // 27 · cover-up folder
  ...card({ T: 87.9, N: 91.05, x: R.COVERUP.x, y: R.COVERUP.y, z0: 1.24, z1: 1.34, z2: 1.42, a0: 15, a1: 9, a2: 7, roll: 1.2, dy: 20 }),
  // 28 · pin-board Europe map (crane tilt, then zoom to Paris-Vienne)
  { t: 91.2, x: R.MAP.x, y: R.MAP.y, z: 0.86, tilt: 14, roll: -0.8, e: "io" },
  { t: 91.75, x: R.MAP.x, y: R.MAP.y - 6, z: 0.9, tilt: 10, roll: 0, e: "out" },
  { t: 92.35, x: R.MAP.x + 5, y: R.MAP.y - 15, z: 0.94, tilt: 9, roll: 0, e: "soft" },
  { t: 92.75, x: 8910, y: 7975, z: 1.28, tilt: 10, roll: 0, e: "io" },
  { t: 93.5, x: 8912, y: 7966, z: 1.36, tilt: 8, roll: 0, e: "soft" },
  { t: 94.37, x: 8915, y: 7960, z: 1.42, tilt: 7, roll: 0, e: "soft" },
  // 29 · failed (crash-in)
  ...card({ T: 94.5, N: 96.45, x: R.FAILED.x, y: R.FAILED.y, z0: 1.5, z1: 1.6, z2: 1.66, a0: 16, a1: 10, a2: 8, roll: 1.6, dy: 8, e0: "crash" }),
  // 30 · strike-out list
  ...card({ T: 96.45, N: 100.2, x: R.STRIKE.x, y: R.STRIKE.y, z0: 1.24, z1: 1.34, z2: 1.46, a0: 15, a1: 9, a2: 7, roll: -1.2, dy: 20 }),
  // 31 · official gazette
  ...card({ T: 100.2, N: 104.0, x: R.GAZETTE.x, y: R.GAZETTE.y, z0: 1.1, z1: 1.16, z2: 1.2, a0: 15, a1: 9, a2: 7, roll: 1.2, dy: 20 }),
  // 32 · L5 stage illusion
  ...ILL(104.0, 107.6, L5P, 1.18, 40, -0.8),
  // 33 · fanned forged documents
  ...card({ T: 107.6, N: 110.05, x: R.FANNED.x, y: R.FANNED.y, z0: 1.06, z1: 1.12, z2: 1.16, a0: 15, a1: 9, a2: 7, roll: 1.4, dy: 16 }),
  // 34 · human ambition key card
  ...card({ T: 110.05, N: 113.45, x: R.AMBITION.x, y: R.AMBITION.y, z0: 1.16, z1: 1.24, z2: 1.3, a0: 15, a1: 9, a2: 7, roll: -1.2, dy: 20 }),
  // 35 · offer tag / mirror card
  ...card({ T: 113.45, N: 116.7, x: R.OFFER.x, y: R.OFFER.y, z0: 1.08, z1: 1.14, z2: 1.18, a0: 15, a1: 9, a2: 7, roll: 1.2, dy: 20 }),
  // 36 · L6 Paris dawn (whip in, slow push, pull-back ending)
  { t: 116.85, x: L6P.x, y: L6P.y, z: 1.02, tilt: 13, roll: -0.8, e: "io" },
  { t: 117.45, x: L6P.x, y: L6P.y + 10, z: 1.08, tilt: 9, roll: 0, e: "out" },
  { t: 118.6, x: L6P.x + 5, y: L6P.y + 22, z: 1.11, tilt: 8, roll: 0, e: "soft" },
  { t: 119.7, x: L6P.x + 5, y: L6P.y + 24, z: 1.13, tilt: 8, roll: 0, e: "soft" },
  { t: 120.35, x: L6P.x + 5, y: L6P.y + 24, z: 1.13, tilt: 8, roll: 0, e: "soft" },
  { t: 121.0, x: L6P.x, y: L6P.y, z: 0.78, tilt: 10, roll: 0, e: "io" },
];

const SHAKES = [
  { t: 1.0, amp: 8, dur: 0.3 }, { t: 14.6, amp: 10, dur: 0.35 }, { t: 24.82, amp: 8, dur: 0.3 }, { t: 30.85, amp: 10, dur: 0.35 },
  { t: 39.2, amp: 18, dur: 0.5 }, { t: 60.95, amp: 10, dur: 0.35 }, { t: 68.05, amp: 10, dur: 0.35 }, { t: 73.5, amp: 16, dur: 0.45 },
  { t: 78.3, amp: 8, dur: 0.3 }, { t: 81.1, amp: 10, dur: 0.35 }, { t: 84.3, amp: 14, dur: 0.45 }, { t: 86.95, amp: 18, dur: 0.5 },
  { t: 87.35, amp: 10, dur: 0.35 }, { t: 90.55, amp: 12, dur: 0.4 }, { t: 95.05, amp: 22, dur: 0.55 }, { t: 103.3, amp: 14, dur: 0.4 },
  { t: 113.05, amp: 12, dur: 0.4 }, { t: 115.45, amp: 10, dur: 0.35 },
];

const FLASH = [4.27, 6.3, 12.93, 15.35, 17.0, 18.77, 23.1, 25.93, 28.6, 32.1, 37.25, 40.05, 45.05, 50.45, 54.25, 57.95, 62.05, 66.15, 69.03,
  72.65, 74.15, 76.4, 79.15, 82.6, 85.5, 88.05, 91.2, 94.65, 96.6, 100.35, 104.15, 107.75, 110.2, 113.6, 116.85];

const POOLS = [
  { x: R.OPN.x, y: R.OPN.y, r: 980 }, { x: R.LHEAD.x, y: R.LHEAD.y, r: 960 }, { x: L1P.x, y: L1P.y, r: 1450 },
  { x: R.CERT.x, y: R.CERT.y, r: 960 }, { x: R.NEWS.x, y: R.NEWS.y, r: 960 }, { x: R.Y1925.x, y: R.Y1925.y, r: 940 },
  { x: R.CASE.x, y: R.CASE.y, r: 980 }, { x: R.FORGED.x, y: R.FORGED.y, r: 980 }, { x: R.FACTOR.x, y: R.FACTOR.y, r: 960 },
  { x: R.BALANCE.x, y: R.BALANCE.y, r: 980 }, { x: 5600, y: 2300, r: 1700 }, { x: R.CHESS.x, y: R.CHESS.y, r: 1000 },
  { x: L2P.x, y: L2P.y, r: 1450 }, { x: R.COST.x, y: R.COST.y, r: 980 }, { x: L3P.x, y: L3P.y, r: 1450 },
  { x: R.DOSSIER.x, y: R.DOSSIER.y, r: 980 }, { x: R.POISSON.x, y: R.POISSON.y, r: 980 }, { x: R.LADDER.x, y: R.LADDER.y, r: 980 },
  { x: R.TWOC.x, y: R.TWOC.y, r: 1020 }, { x: R.CONTRACT.x, y: R.CONTRACT.y, r: 1020 }, { x: R.PAYMENT.x, y: R.PAYMENT.y, r: 940 },
  { x: L4P.x, y: L4P.y, r: 1450 }, { x: R.EDITO.x, y: R.EDITO.y, r: 980 }, { x: R.PLAINTE.x, y: R.PLAINTE.y, r: 960 },
  { x: R.PLAINTE2.x, y: R.PLAINTE2.y, r: 960 }, { x: R.PRIDE.x, y: R.PRIDE.y, r: 960 }, { x: R.COVERUP.x, y: R.COVERUP.y, r: 980 },
  { x: R.MAP.x, y: R.MAP.y, r: 1750 }, { x: R.FAILED.x, y: R.FAILED.y, r: 940 }, { x: R.STRIKE.x, y: R.STRIKE.y, r: 1000 },
  { x: R.GAZETTE.x, y: R.GAZETTE.y, r: 1000 }, { x: L5P.x, y: L5P.y, r: 1450 }, { x: R.FANNED.x, y: R.FANNED.y, r: 1000 },
  { x: R.AMBITION.x, y: R.AMBITION.y, r: 980 }, { x: R.OFFER.x, y: R.OFFER.y, r: 980 }, { x: L6P.x, y: L6P.y, r: 1450 },
];

// ---------------------------------------------------------------- desk props (world space, in the gaps between cards)
const Props: React.FC = () => <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
  {/* ink bottle + nib pen */}
  <g transform="translate(2500,3900)">
    <ellipse cx={22} cy={72} rx={92} ry={22} fill="rgba(0,0,0,0.45)" />
    <path d="M-54,62 L-48,-6 Q0,-20 48,-6 L54,62 Q0,80 -54,62 Z" fill="#2a1a14" stroke="#0d0806" strokeWidth={5} />
    <rect x={-30} y={-40} width={60} height={36} rx={6} fill="#3a2a1c" stroke="#0d0806" strokeWidth={5} />
    <rect x={-30} y={-28} width={60} height={14} fill="#c9a35a" opacity={0.8} />
    <ellipse cx={-20} cy={16} rx={9} ry={22} fill="rgba(255,230,200,0.2)" transform="rotate(18 -20 16)" />
    <g transform="translate(104,42) rotate(-24)">
      <rect x={0} y={-9} width={230} height={18} rx={8} fill="#5a1f1a" stroke="#1a0a08" strokeWidth={4} />
      <polygon points="230,-9 276,0 230,9" fill="#c9a35a" stroke="#1a0a08" strokeWidth={3} />
      <line x1={252} y1={-2} x2={276} y2={0} stroke="#1a0a08" strokeWidth={3} />
    </g>
  </g>
  {/* coffee cup */}
  <g transform="translate(6100,4020)">
    <circle r={92} fill="rgba(0,0,0,0.45)" transform="translate(18,26)" />
    <circle r={86} fill="#d9cdb2" stroke="#8d7f66" strokeWidth={6} />
    <circle r={64} fill="#e6dbc0" stroke="rgba(42,33,24,0.35)" strokeWidth={3} />
    <circle r={48} fill="#2c1a12" />
    <ellipse cx={-16} cy={-16} rx={20} ry={9} fill="rgba(255,236,206,0.22)" transform="rotate(-28 -16 -16)" />
    <path d="M82,-14 Q136,-18 136,12 Q136,40 82,34" fill="none" stroke="#d9cdb2" strokeWidth={18} />
    <Wisps x={0} y={-20} n={3} height={260} width={10} drift={64} seed="vlCup" color="236,226,206" />
  </g>
  {/* wax seal stick + brass seal stamp */}
  <g transform="translate(9700,3900)">
    <rect x={-160} y={-22} width={250} height={44} rx={10} fill="#8c241e" stroke="#2a0a08" strokeWidth={5} transform="rotate(-14)" />
    <rect x={-140} y={-14} width={70} height={14} rx={6} fill="rgba(255,220,200,0.22)" transform="rotate(-14)" />
    <g transform="translate(110,10) rotate(16)">
      <rect x={-18} y={-96} width={36} height={120} rx={14} fill="#3a2a1c" stroke="#120b07" strokeWidth={4} />
      <rect x={-34} y={-116} width={68} height={34} rx={14} fill="#c9a35a" stroke="#3d2b10" strokeWidth={4} />
      <rect x={-46} y={22} width={92} height={30} rx={6} fill="#b8893f" stroke="#3d2b10" strokeWidth={4} />
    </g>
    <circle cx={-186} cy={70} r={30} fill="#8c241e" stroke="#2a0a08" strokeWidth={4} />
    <circle cx={-186} cy={70} r={17} fill="none" stroke="rgba(255,220,200,0.3)" strokeWidth={4} />
  </g>
  {/* magnifying glass */}
  <g transform="translate(-1420,3450) rotate(28)">
    <circle r={92} fill="rgba(0,0,0,0.4)" transform="translate(18,24)" />
    <circle r={88} fill="rgba(210,224,228,0.16)" stroke="#3a2a1c" strokeWidth={12} />
    <circle r={76} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth={3} />
    <rect x={-15} y={86} width={30} height={170} rx={13} fill="#5a3a20" stroke="#1a0f08" strokeWidth={4} />
  </g>
  {/* fountain pen */}
  <g transform="translate(-1500,8850) rotate(-18)">
    <rect x={-150} y={-14} width={300} height={28} rx={12} fill="#1c1410" stroke="#080605" strokeWidth={4} />
    <rect x={-150} y={-14} width={86} height={28} rx={12} fill="#c9a35a" />
    <polygon points="150,-14 210,0 150,14" fill="#d8c29a" stroke="#080605" strokeWidth={3} />
  </g>
  {/* brass key + paper clips */}
  <g transform="translate(4600,9450) rotate(-14)">
    <circle cx={0} cy={0} r={54} fill="none" stroke="#c9a35a" strokeWidth={18} />
    <circle cx={0} cy={0} r={54} fill="none" stroke="#3d2b10" strokeWidth={4} opacity={0.6} />
    <rect x={54} y={-9} width={190} height={18} rx={5} fill="#c9a35a" stroke="#3d2b10" strokeWidth={3} />
    <rect x={176} y={6} width={20} height={42} rx={4} fill="#c9a35a" stroke="#3d2b10" strokeWidth={3} />
    <rect x={212} y={6} width={16} height={30} rx={4} fill="#c9a35a" stroke="#3d2b10" strokeWidth={3} />
  </g>
  <g transform="translate(4900,9560) rotate(30)" fill="none" stroke="#b8b4a8" strokeWidth={5}>
    <path d="M0,0 L0,86 Q0,104 19,104 Q38,104 38,86 L38,20 Q38,6 27,6 Q16,6 16,20 L16,78" />
  </g>
  {/* bundle of banknotes tied with string */}
  <g transform="translate(8300,9480) rotate(-8)">
    <rect x={-170} y={-70} width={340} height={150} rx={8} fill="rgba(0,0,0,0.4)" transform="translate(18,24)" />
    <rect x={-170} y={-80} width={340} height={150} rx={8} fill="#d8c79c" stroke="#3a2c1c" strokeWidth={5} />
    <rect x={-158} y={-68} width={316} height={126} rx={4} fill="none" stroke="rgba(42,33,24,0.5)" strokeWidth={2.5} />
    <ellipse cx={-96} cy={-4} rx={44} ry={54} fill="none" stroke="#3a2c1c" strokeWidth={4} />
    <text x={64} y={16} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={44} fill="#3a2c1c">100</text>
    <rect x={-22} y={-84} width={44} height={158} fill="#a8321e" stroke="#3a0d0c" strokeWidth={4} />
  </g>
  {/* stamp pad */}
  <g transform="translate(8900,10620) rotate(6)">
    <rect x={-150} y={-100} width={300} height={200} rx={14} fill="rgba(0,0,0,0.4)" transform="translate(16,22)" />
    <rect x={-150} y={-100} width={300} height={200} rx={14} fill="#3a2a1c" stroke="#120b07" strokeWidth={5} />
    <rect x={-124} y={-74} width={248} height={148} rx={8} fill="#7c1f1a" stroke="#120b07" strokeWidth={4} />
    <rect x={-110} y={-60} width={220} height={120} rx={6} fill="none" stroke="rgba(255,200,180,0.18)" strokeWidth={4} />
  </g>
  {/* spectacles */}
  <g transform="translate(12650,9420) rotate(10)" fill="none" stroke="#c9a35a" strokeWidth={9}>
    <circle cx={-86} cy={0} r={58} /><circle cx={86} cy={0} r={58} />
    <path d="M-28,-10 Q0,-32 28,-10" /><path d="M-144,-10 L-226,-42" /><path d="M144,-10 L226,-42" />
    <circle cx={-86} cy={0} r={58} stroke="rgba(255,255,255,0.14)" strokeWidth={3} /><circle cx={86} cy={0} r={58} stroke="rgba(255,255,255,0.14)" strokeWidth={3} />
  </g>
  {/* second cup, right edge */}
  <g transform="translate(14350,9850)">
    <circle r={92} fill="rgba(0,0,0,0.45)" transform="translate(18,26)" />
    <circle r={86} fill="#d9cdb2" stroke="#8d7f66" strokeWidth={6} />
    <circle r={64} fill="#e6dbc0" stroke="rgba(42,33,24,0.35)" strokeWidth={3} />
    <circle r={48} fill="#2c1a12" />
    <path d="M82,-14 Q136,-18 136,12 Q136,40 82,34" fill="none" stroke="#d9cdb2" strokeWidth={18} />
    <Wisps x={0} y={-20} n={2} height={220} width={9} drift={54} seed="vlCup2" color="236,226,206" />
  </g>
</svg>;

// ---------------------------------------------------------------- foreground parallax (out-of-focus discs near the lens)
const FORE: FG[] = [
  { x: L1P.x + 470, y: L1P.y + 330, r: 62, f: 1.7, kind: "disc", op: 0.82 },
  { x: R.CERT.x - 450, y: R.CERT.y - 300, r: 58, f: 1.72, kind: "disc", op: 0.86 },
  { x: R.CASE.x + 450, y: R.CASE.y + 320, r: 62, f: 1.7, kind: "disc", op: 0.84 },
  { x: R.FORGED.x - 440, y: R.FORGED.y + 230, r: 60, f: 1.7, kind: "disc", op: 0.84 },
  { x: 6420, y: 2690, r: 60, f: 1.7, kind: "disc", op: 0.82 },
  { x: 4780, y: 1830, r: 54, f: 1.7, kind: "ring", op: 0.8 },
  { x: R.CHESS.x + 440, y: R.CHESS.y + 240, r: 60, f: 1.7, kind: "disc", op: 0.84 },
  { x: L2P.x + 480, y: L2P.y + 300, r: 64, f: 1.7, kind: "disc", op: 0.82 },
  { x: R.COST.x - 440, y: R.COST.y - 230, r: 56, f: 1.72, kind: "ring", op: 0.8 },
  { x: L3P.x + 480, y: L3P.y + 300, r: 64, f: 1.7, kind: "disc", op: 0.84 },
  { x: R.DOSSIER.x + 440, y: R.DOSSIER.y + 230, r: 58, f: 1.7, kind: "disc", op: 0.84 },
  { x: R.POISSON.x - 440, y: R.POISSON.y + 230, r: 58, f: 1.7, kind: "disc", op: 0.84 },
  { x: R.LADDER.x + 440, y: R.LADDER.y + 240, r: 58, f: 1.7, kind: "disc", op: 0.84 },
  { x: R.TWOC.x + 450, y: R.TWOC.y + 230, r: 58, f: 1.7, kind: "disc", op: 0.84 },
  { x: R.CONTRACT.x - 440, y: R.CONTRACT.y - 230, r: 56, f: 1.72, kind: "ring", op: 0.8 },
  { x: L4P.x + 480, y: L4P.y + 300, r: 64, f: 1.7, kind: "disc", op: 0.82 },
  { x: R.EDITO.x - 440, y: R.EDITO.y - 230, r: 56, f: 1.7, kind: "ring", op: 0.8 },
  { x: R.PLAINTE.x + 440, y: R.PLAINTE.y + 230, r: 58, f: 1.7, kind: "disc", op: 0.84 },
  { x: R.PRIDE.x - 440, y: R.PRIDE.y - 230, r: 56, f: 1.72, kind: "disc", op: 0.84 },
  { x: R.COVERUP.x + 440, y: R.COVERUP.y + 230, r: 58, f: 1.7, kind: "disc", op: 0.84 },
  { x: R.MAP.x + 560, y: R.MAP.y + 360, r: 64, f: 1.7, kind: "disc", op: 0.84 },
  { x: R.MAP.x - 560, y: R.MAP.y - 360, r: 56, f: 1.7, kind: "ring", op: 0.8 },
  { x: R.STRIKE.x - 440, y: R.STRIKE.y + 230, r: 58, f: 1.7, kind: "disc", op: 0.84 },
  { x: R.GAZETTE.x + 440, y: R.GAZETTE.y + 230, r: 58, f: 1.7, kind: "disc", op: 0.84 },
  { x: L5P.x + 480, y: L5P.y + 300, r: 64, f: 1.7, kind: "disc", op: 0.84 },
  { x: R.FANNED.x - 440, y: R.FANNED.y - 230, r: 56, f: 1.72, kind: "disc", op: 0.84 },
  { x: R.AMBITION.x + 440, y: R.AMBITION.y + 230, r: 58, f: 1.7, kind: "disc", op: 0.84 },
  { x: R.OFFER.x + 440, y: R.OFFER.y + 230, r: 58, f: 1.7, kind: "disc", op: 0.84 },
  { x: L6P.x + 560, y: L6P.y + 360, r: 66, f: 1.7, kind: "disc", op: 0.84 },
  { x: L6P.x - 560, y: L6P.y - 360, r: 56, f: 1.7, kind: "ring", op: 0.8 },
];

// ---------------------------------------------------------------- world-space red wool linking the three pinned force cards
const F1_PIN: [number, number] = [R.F1.x, R.F1.y - R.F1.h / 2 + 42];
const F2_PIN: [number, number] = [R.F2.x, R.F2.y - R.F2.h / 2 + 42];
const F3_PIN: [number, number] = [R.F3.x, R.F3.y - R.F3.h / 2 + 42];
const ForceStrings: React.FC = () => <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
  <StringLine a={F1_PIN} b={F2_PIN} t={35.45} dur={0.4} sag={62} />
  <StringLine a={F2_PIN} b={F3_PIN} t={35.9} dur={0.4} sag={62} />
</svg>;

// ---------------------------------------------------------------- composition
export const VictorLustig1925Full: React.FC = () => {
  const { s } = useSec();
  const c = camAt(CAM, s);
  return <AbsoluteFill style={{ background: "#0c0706" }}>
    <Cam3D keys={CAM} shakes={SHAKES} hand={1} focus={rackFocus(s, 0.05, 0.9, 10)}>
      <ProDesk x0={-2600} y0={-2400} w={17600} h={15200} />
      <LampPools pools={POOLS} />
      <Props />
      {/* row 0 */}
      <Opener />
      <Letterhead />
      <Cert />
      <News />
      <Year1925 />
      <CaseFile />
      {/* row 1 */}
      <Forged />
      <Factor />
      <Balance />
      <Force1 />
      <Force2 />
      <Force3 />
      <ForceStrings />
      <Chess />
      {/* row 2 */}
      <Cost />
      <Dossier />
      <Poisson />
      <Ladder />
      <TwoCards />
      <Contract />
      <Payment />
      {/* row 3 */}
      <Edito />
      <Plainte />
      <Plainte2 />
      <Pride />
      <CoverUp />
      <MapBoard />
      <Failed />
      <Strike />
      <Gazette />
      {/* row 4 */}
      <Fanned />
      <Ambition />
      <Offer />
      {/* living illustrations */}
      <LivingIllustrations />
      <Blinds x0={-2600} y0={-2400} w={17600} h={15200} op={0.17} />
    </Cam3D>
    <ForeLayer cam={CAM} items={FORE} />
    <DepthOfField amt={Math.max(0, c.tilt - 4) / 4.5} />
    <ThemeGrade theme={TH} />
    <SectionGrade a={116.2} b={121.0} sat={0.74} bright={0.94} />
    <Fade a={120.25} b={120.98} from={0} to={0.92} />
    <DustBeam />
    {FLASH.map((t) => <BurnFlash key={t} t={t} dur={0.3} />)}
    <FilmLayer vignette={0.4} />
    <Fade a={0} b={0.35} from={1} to={0} />
  </AbsoluteFill>;
};
export const DURATION = Math.round((TL as any).duration * 30);
