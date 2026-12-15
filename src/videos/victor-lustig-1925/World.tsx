// VICTOR LUSTIG · PARIS 1925 - a 20 s Vintage Dossier teaser.
// Theme noirSteel · MAIN MAP STYLE: hand-drawn Paris city plan (draws itself) · OPENER: typed dossier / telegram.
// LIVING ILLUSTRATION: 1920s Paris at night - Eiffel Tower, rain, a saloon car arriving at the Hotel Crillon.
import React from "react";
import { AbsoluteFill, interpolate, random, spring, staticFile } from "remotion";
import { T } from "../../styles/dossier/tokens";
import { BurnFlash, clamp, FilmLayer, PenPath, Roll, Stamp, useSec, wobblyEllipse } from "../../styles/dossier/kit";
import {
  Blinds, Cam3D, camAt, CK, DepthOfField, DustBeam, EZ, Fade, INK, LampPools, Leader, P2, PaperCard, ProDesk,
  PulsePro, SvgTape,
} from "../../styles/dossier/pro";
import { CloudPuff, ForeLayer, FG, SectionGrade, Wisps, rackFocus } from "../../styles/dossier/anim";
import { Moon, Rain, SkyEngraved, Skyline, StreetLamp, VintageCar } from "../../styles/dossier/env";
import { THEMES, ThemeGrade } from "../../styles/dossier/variety";
import TL from "./timeline.json";

const E = TL.ev as any;
const TH = THEMES.noirSteel;

// ---------------------------------------------------------------- layout (world px, card centres)
const OPN = { x: -350, y: -350, w: 880, h: 620 };
const CASE = { x: -350, y: 620, w: 900, h: 640 };
const PLAN = { x: 1450, y: 520, w: 1420, h: 1060 };
const LET = { x: 3250, y: -500, w: 1240, h: 880 };
const DIO = { x: 3300, y: 900, w: 1700, h: 940 };
const CASH = { x: 600, y: 1500, w: 1100, h: 700 };
const STMP = { x: 2200, y: 1600, w: 1050, h: 720 };

// ---------------------------------------------------------------- camera
const CAM: CK[] = [
  { t: 0, x: OPN.x, y: OPN.y, z: 1.75, tilt: 26, roll: -2.4 },
  { t: 1.7, x: OPN.x, y: OPN.y + 20, z: 1.9, tilt: 23, roll: -1.6, e: "soft" },
  { t: 2.1, x: CASE.x, y: CASE.y, z: 1.6, tilt: 18, roll: -1, e: "io" },
  { t: 3.9, x: CASE.x - 10, y: CASE.y + 20, z: 1.78, tilt: 16, roll: 0, e: "soft" },
  { t: 4.15, x: 1050, y: 250, z: 0.78, tilt: 30, roll: 1.6, e: "io" },
  { t: 5.0, x: PLAN.x - 40, y: PLAN.y, z: 1.05, tilt: 20, roll: 0.6, e: "out" },
  { t: 7.2, x: PLAN.x - 20, y: PLAN.y + 20, z: 1.15, tilt: 17, e: "soft" },
  { t: 7.45, x: LET.x - 100, y: LET.y - 20, z: 1.15, tilt: 14, roll: -1, e: "io" },
  { t: 9.1, x: LET.x, y: LET.y + 20, z: 1.28, tilt: 10, e: "soft" },
  { t: 9.35, x: DIO.x - 100, y: DIO.y, z: 1.0, tilt: 5, roll: 1.2, e: "io" },
  { t: 9.7, x: DIO.x, y: DIO.y, z: 1.1, tilt: 2, roll: 0, e: "out" },
  { t: 12.35, x: DIO.x + 20, y: DIO.y + 5, z: 1.18, tilt: 1, e: "soft" },
  { t: 12.6, x: CASH.x - 100, y: CASH.y - 50, z: 1.4, tilt: 22, roll: -1.5, e: "io" },
  { t: 13.4, x: CASH.x, y: CASH.y, z: 1.6, tilt: 14, roll: 0, e: "soft" },
  { t: 13.65, x: STMP.x - 50, y: STMP.y - 20, z: 1.35, tilt: 16, roll: 1, e: "io" },
  { t: 14.35, x: STMP.x, y: STMP.y, z: 1.55, tilt: 12, e: "soft" },
  { t: 15.0, x: 1660, y: 620, z: 0.43, tilt: 8, roll: 1.2, e: "io" },
  { t: 16.0, x: 1660, y: 650, z: 0.46, tilt: 8, e: "soft" },
  { t: 16.9, x: 1650, y: 520, z: 0.92, tilt: 18, e: "io" },
  { t: 17.6, x: PLAN.x + 60, y: PLAN.y + 20, z: 1.12, tilt: 14, e: "out" },
  { t: 20.0, x: PLAN.x + 70, y: PLAN.y + 30, z: 1.18, tilt: 12, e: "soft" },
];
const SHAKES = [{ t: 3.58, amp: 10, dur: 0.35 }, { t: 13.62, amp: 22, dur: 0.55 }, { t: 14.06, amp: 16, dur: 0.45 }];

// ---------------------------------------------------------------- small art helpers
const eiffelPath = (sc = 1) =>
  `M${-78 * sc},0 L${-52 * sc},0 L${-34 * sc},-98 * sc L${-44 * sc},-98 * sc L${-28 * sc},-205 * sc L${-36 * sc},-205 * sc L${-16 * sc},-292 * sc L${-7 * sc},-340 * sc L0,${-356 * sc} L${7 * sc},-340 * sc L${16 * sc},-292 * sc L${36 * sc},-205 * sc L${28 * sc},-205 * sc L${44 * sc},-98 * sc L${34 * sc},-98 * sc L${52 * sc},0 L${78 * sc},0 L${44 * sc},10 * sc L${-44 * sc},10 * sc Z`;
const ring = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx},${cy} A${rx},${ry} 0 1,0 ${cx + rx},${cy} A${rx},${ry} 0 1,0 ${cx - rx},${cy}`;

const Eiffel: React.FC<{ x: number; y: number; sc?: number; rise?: number; lights?: string }> = ({ x, y, sc = 0.7, rise = 1, lights = "#f2c66d" }) =>
  <g transform={`translate(${x},${y}) scale(1,${Math.max(0.03, rise)})`}>
    <path d={eiffelPath(sc)} fill={INK} opacity={0.92} />
    {[0.28, 0.55, 0.78].map((u, i) => <rect key={i} x={-34 * sc * (1 - u) - 14 * sc} y={-356 * sc * u} width={68 * sc * (1 - u) + 28 * sc} height={5 * sc} fill={`rgba(240,230,205,0.55)`} />)}
    <line x1={0} y1={-356 * sc} x2={0} y2={-392 * sc} stroke={INK} strokeWidth={3 * sc} />
    <circle cx={0} cy={-392 * sc} r={5 * sc} fill={lights} opacity={0.9} />
  </g>;

// ---------------------------------------------------------------- 1. OPENER - typed dossier card
const Opener: React.FC = () => {
  const { s } = useSec();
  const pop = spring({ frame: Math.max(0, Math.round((s - 0.3) * 30)), fps: 30, config: { damping: 14, stiffness: 120, mass: 0.9 } });
  return <PaperCard x={OPN.x} y={OPN.y} w={OPN.w} h={OPN.h} rot={-2.6} t0={0.02} from={[-40, -110, -8]}>
    <div style={{ position: "absolute", left: 54, top: 46, fontFamily: T.font.mono, fontWeight: 700, fontSize: 19, letterSpacing: "0.34em", color: INK, opacity: 0.65 }}>DOSSIER Nº 1925</div>
    <div style={{ position: "absolute", left: 48, top: 96, width: 760, fontFamily: T.font.serif, fontWeight: 700, fontSize: 178, lineHeight: 0.95, color: INK, opacity: Math.min(1, pop * 1.5), transform: `translateY(${(1 - pop) * 26}px)` }}>PARIS</div>
    <div style={{ position: "absolute", left: 56, top: 430, fontFamily: T.font.serif, fontStyle: "italic", fontSize: 40, color: INK, opacity: Math.min(1, pop) }}>the city that was almost sold</div>
    <svg width={OPN.w} height={OPN.h} style={{ position: "absolute" }}>
      <PenPath d="M56,378 Q380,402 742,368" t={0.5} dur={0.45} width={7} />
      <SvgTape x={58} y={520} text={E.L_year.text} t={E.L_year.t} cps={E.L_year.cps} size={52} red />
    </svg>
    <Stamp text="ARCHIVE" t={1.18} x={700} y={118} rot={-13} size={30} />
  </PaperCard>;
};

// ---------------------------------------------------------------- 2. CASE FILE - Victor Lustig
const CaseFile: React.FC = () => {
  const { s } = useSec();
  const circ = interpolate(s, [3.3, 3.36], [0, 1], clamp);
  return <PaperCard x={CASE.x} y={CASE.y} w={CASE.w} h={CASE.h} rot={1.8} t0={1.96} from={[60, -120, 7]}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 250, height: 300, background: "rgba(60,52,42,0.10)", border: `2px solid rgba(42,33,24,0.55)`, margin: 44, boxShadow: "inset 0 0 30px rgba(60,40,20,0.25)" }}>
      <svg width={250} height={300} style={{ position: "absolute" }}>
        <defs><pattern id="noph" width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1={0} y1={0} x2={0} y2={10} stroke="rgba(42,33,24,0.25)" strokeWidth={2} /></pattern></defs>
        <rect width={250} height={300} fill="url(#noph)" />
        <line x1={10} y1={10} x2={240} y2={290} stroke="rgba(42,33,24,0.35)" strokeWidth={2} />
        <line x1={240} y1={10} x2={10} y2={290} stroke="rgba(42,33,24,0.35)" strokeWidth={2} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 46, textAlign: "center", fontFamily: T.font.mono, fontWeight: 700, fontSize: 13, letterSpacing: "0.16em", color: "rgba(42,33,24,0.7)" }}>NO PHOTO ON FILE</div>
    </div>
    <svg width={CASE.w} height={CASE.h} style={{ position: "absolute" }}>
      <SvgTape x={330} y={64} text={E.L_case.text} t={E.L_case.t} cps={E.L_case.cps} size={24} />
      <SvgTape x={330} y={150} text={E.L_name.text} t={E.L_name.t} cps={E.L_name.cps} size={56} />
      <SvgTape x={330} y={228} text={E.L_role.text} t={E.L_role.t} cps={E.L_role.cps} size={25} />
      <PenPath d="M330,268 Q540,282 760,262" t={3.32} dur={0.35} width={6} />
      {circ > 0 ? <path d={wobblyEllipse(548, 170, 224, 64, 4)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - circ} fill="none" stroke={T.color.red} strokeWidth={5} strokeLinecap="round" opacity={0.9} /> : null}
      <text x={330} y={360} fontFamily={T.font.mono} fontWeight={700} fontSize={19} letterSpacing="0.14em" fill="rgba(42,33,24,0.7)">KNOWN IN VIENNA · PARIS · NEW YORK</text>
      <text x={330} y={402} fontFamily={T.font.mono} fontWeight={700} fontSize={19} letterSpacing="0.14em" fill="rgba(42,33,24,0.7)">METHOD: FORGED OFFICIAL PAPERS</text>
      <text x={330} y={444} fontFamily={T.font.mono} fontWeight={700} fontSize={19} letterSpacing="0.14em" fill="rgba(42,33,24,0.7)">STATUS: AT LARGE</text>
    </svg>
    <Stamp text="CON MAN" t={3.58} x={690} y={520} rot={-11} size={40} />
  </PaperCard>;
};

// ---------------------------------------------------------------- 3. CITY PLAN - draws itself
const SEINE = "M0,700 C140,660 220,600 320,618 C420,636 470,700 560,704 C650,708 700,652 800,662 C900,672 960,736 1060,728 C1160,720 1260,664 1420,696";
const STREETS = [
  "M710,520 L90,110", "M710,520 L710,40", "M710,520 L1330,120",
  "M710,520 L80,920", "M710,520 L1340,900", "M710,520 L710,1040",
];
const BLOCKS = Array.from({ length: 170 }, (_, i) => ({
  x: 30 + random(`bx${i}`) * 1350, y: 30 + random(`by${i}`) * 990,
  w: 18 + random(`bw${i}`) * 44, h: 14 + random(`bh${i}`) * 36,
})).filter((b) => !(b.y > 596 && b.y < 812));

const CityPlan: React.FC = () => {
  const { s } = useSec();
  const wash = interpolate(s, [4.3, 5.1], [0, 1], { ...clamp, easing: EZ.out });
  const rise = interpolate(s, [4.95, 5.35], [0.03, 1], { ...clamp, easing: EZ.over });
  const labels = interpolate(s, [5.35, 5.7], [0, 1], clamp);
  return <PaperCard x={PLAN.x} y={PLAN.y} w={PLAN.w} h={PLAN.h} rot={-1.2} t0={4.06} from={[120, -160, -6]}>
    <svg width={PLAN.w} height={PLAN.h} style={{ position: "absolute" }}>
      <defs>
        <pattern id="cityHatch" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><line x1={0} y1={6} x2={12} y2={6} stroke="rgba(60,48,32,0.16)" strokeWidth={1.2} /></pattern>
      </defs>
      <rect width={PLAN.w} height={PLAN.h} fill="url(#cityHatch)" opacity={wash * 0.8} />
      <path d={SEINE} fill="none" stroke="rgba(120,140,150,0.30)" strokeWidth={56} opacity={wash} strokeLinecap="round" />
      <path d={SEINE} fill="none" stroke="rgba(40,55,70,0.55)" strokeWidth={2.4} opacity={wash} />
      <path d={SEINE} fill="none" stroke="rgba(40,55,70,0.55)" strokeWidth={2.4} opacity={wash} transform="translate(0,46)" />
      {STREETS.map((d, i) => <PenPath key={d} d={d} t={4.16 + i * 0.1} dur={0.5} width={9} color="rgba(58,48,34,0.85)" />)}
      <path d={ring(710, 520, 268, 196)} fill="none" stroke="rgba(58,48,34,0.7)" strokeWidth={5} opacity={labels} />
      <g opacity={wash}>{BLOCKS.map((b, i) => <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill="rgba(96,82,60,0.22)" stroke="rgba(58,48,34,0.45)" strokeWidth={1.2} />)}</g>
      <text x={760} y={700} textAnchor="middle" fontFamily={T.font.serif} fontStyle="italic" fontSize={30} fill={`rgba(40,55,70,${0.55 * wash})`} transform="rotate(-4 760 700)">SEINE</text>
      <g opacity={labels}>
        <circle cx={520} cy={300} r={16} fill="none" stroke={INK} strokeWidth={3} /><circle cx={520} cy={300} r={5} fill={INK} />
        <text x={520} y={266} textAnchor="middle" fontFamily={T.font.mono} fontWeight={700} fontSize={13} fill="rgba(42,33,24,0.75)">ÉTOILE</text>
      </g>
      <Eiffel x={330} y={652} sc={0.6} rise={rise} />
      <SvgTape x={410} y={470} text={E.L_tower.text} t={E.L_tower.t} cps={E.L_tower.cps} size={26} />
      <SvgTape x={410} y={346} text={E.L_rust.text} t={E.L_rust.t} cps={E.L_rust.cps} size={21} red />
      <PenPath d={wobblyEllipse(330, 560, 54, 104, 3)} t={5.56} dur={0.45} width={5} />
      <g opacity={interpolate(s, [5.7, 6.0], [0, 1], clamp)}>
        <path d="M300,180 L360,180 M330,150 L330,210" stroke={T.color.red} strokeWidth={3} opacity={0.75} />
        <text x={372} y={156} fontFamily={T.font.mono} fontWeight={700} fontSize={14} letterSpacing="0.2em" fill={T.color.red}>N</text>
      </g>
      <g opacity={interpolate(s, [5.9, 6.2], [0, 0.85], clamp)} transform="translate(1230,150) rotate(6)">
        <circle r={44} fill="none" stroke={INK} strokeWidth={2} /><polygon points="0,-54 8,-10 0,0 -8,-10" fill={T.color.red} /><text y={-64} textAnchor="middle" fontFamily={T.font.serif} fontWeight={700} fontSize={22} fill={INK}>N</text>
      </g>
    </svg>
  </PaperCard>;
};

// ---------------------------------------------------------------- 4. FORGED LETTER
const Letter: React.FC = () => {
  const { s } = useSec();
  const stampIn = interpolate(s, [8.85, 9.05], [0, 1], clamp);
  return <PaperCard x={LET.x} y={LET.y} w={LET.w} h={LET.h} rot={2.1} t0={7.36} from={[140, -120, 6]}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 74, textAlign: "center", fontFamily: T.font.serif, fontWeight: 700, fontSize: 40, letterSpacing: "0.12em", color: INK }}>RÉPUBLIQUE FRANÇAISE</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center", fontFamily: T.font.mono, fontWeight: 700, fontSize: 17, letterSpacing: "0.24em", color: "rgba(42,33,24,0.75)" }}>MINISTÈRE DES POSTES ET TÉLÉGRAPHES</div>
    <div style={{ position: "absolute", left: 80, right: 80, top: 176, height: 3, background: "rgba(42,33,24,0.6)" }} />
    <div style={{ position: "absolute", left: 86, top: 214, fontFamily: T.font.mono, fontSize: 21, color: INK }}>Paris, le 12 mai 1925</div>
    <div style={{ position: "absolute", left: 86, top: 258, fontFamily: T.font.mono, fontSize: 21, color: INK }}>Monsieur,</div>
    <svg width={LET.w} height={LET.h} style={{ position: "absolute" }}>
      <SvgTape x={86} y={352} text={E.L_let1.text} t={E.L_let1.t} cps={E.L_let1.cps} size={23} />
      <SvgTape x={86} y={404} text={E.L_let2.text} t={E.L_let2.t} cps={E.L_let2.cps} size={23} />
      <PenPath d="M760,700 C790,660 806,700 828,676 C846,656 858,690 886,668 C902,654 910,676 930,664" t={8.6} dur={0.5} width={4} color={INK} />
      <text x={700} y={760} fontFamily={T.font.serif} fontStyle="italic" fontSize={24} fill={INK}>V. Lustig</text>
      {stampIn > 0 ? <g transform={`translate(1010,220) rotate(-14) scale(${0.7 + 0.3 * stampIn})`} opacity={stampIn}>
        <circle r={92} fill="none" stroke={T.color.red} strokeWidth={7} opacity={0.85} />
        <circle r={78} fill="none" stroke={T.color.red} strokeWidth={2.5} opacity={0.85} />
        <text y={-18} textAnchor="middle" fontFamily={T.font.mono} fontWeight={700} fontSize={17} letterSpacing="0.16em" fill={T.color.red}>MINISTÈRE</text>
        <text y={8} textAnchor="middle" fontFamily={T.font.mono} fontWeight={700} fontSize={26} letterSpacing="0.12em" fill={T.color.red}>POSTES</text>
        <text y={36} textAnchor="middle" fontFamily={T.font.mono} fontWeight={700} fontSize={15} letterSpacing="0.2em" fill={T.color.red}>PARIS · 1925</text>
      </g> : null}
    </svg>
  </PaperCard>;
};

// ---------------------------------------------------------------- 5. LIVING ILLUSTRATION - Paris at night
const DIO_W = DIO.w, DIO_H = DIO.h, HZ = 620;
const ParisNight: React.FC = () => {
  const { s } = useSec();
  const live = s > 9.16 && s < 12.6;
  const ss = live ? s : 10.6;
  const carU = interpolate(ss, [10.3, 11.5], [0, 1], clamp);
  const carX = -420 + carU * 2400;
  const car2U = interpolate(ss, [11.0, 12.3], [0, 1], clamp);
  const car2X = 2100 - car2U * 2500;
  const beacon = 0.5 + 0.5 * Math.sin(ss * 2.1);
  return <PaperCard x={DIO.x} y={DIO.y} w={DIO_W} h={DIO_H} rot={1.2} t0={9.18}>
    <svg width={DIO_W} height={DIO_H} style={{ position: "absolute", overflow: "hidden" }}>
      <defs>
        <pattern id="nightPap" width={1400} height={1400} patternUnits="userSpaceOnUse"><image href={staticFile("paper_fiber.jpg")} width={1400} height={1400} /></pattern>
        <linearGradient id="wetRoad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8d8574" /><stop offset="100%" stopColor="#5f5a4f" /></linearGradient>
      </defs>
      <SkyEngraved w={DIO_W} hz={HZ} night />
      <Moon x={1470} y={130} r={48} s={ss} />
      {[0, 1, 2].map((i) => <CloudPuff key={i} x={(((i * 640 + ss * 14) % (DIO_W + 400)) - 200)} y={120 + i * 46} sc={0.9 - i * 0.15} seed={`n${i}`} />)}
      <Skyline w={DIO_W} hz={HZ} s={ss} seed="far" speed={9} scale={0.62} tone="#4a4034" />
      <Skyline w={DIO_W} hz={HZ} s={ss} seed="near" speed={26} scale={0.9} tone="#2e2621" />
      <g transform="translate(1150,0)">
        <Eiffel x={0} y={HZ} sc={0.86} rise={1} lights="#f6c96d" />
        <circle cx={0} cy={-392 * 0.86} r={26 + beacon * 14} fill="rgba(255,214,140,0.18)" />
        {[0, 1].map((i) => <polygon key={i} points="0,-392, -420,-470, -420,-380" fill="rgba(255,226,170,0.06)" transform={`rotate(${(i ? 26 : -18) + Math.sin(ss * 0.5 + i) * 8} 0 ${-392 * 0.86})`} />)}
      </g>
      <rect y={HZ} width={DIO_W} height={DIO_H - HZ} fill="url(#wetRoad)" />
      <path d={`M0,${HZ + 8} L${DIO_W},${HZ + 8}`} stroke="rgba(42,32,22,0.55)" strokeWidth={3} />
      {Array.from({ length: 26 }, (_, i) => <ellipse key={i} cx={((i * 131 + ss * 40) % DIO_W)} cy={HZ + 40 + (i % 5) * 34} rx={26 + (i % 3) * 16} ry={3} fill={`rgba(255,226,170,${0.10 + 0.05 * Math.sin(ss * 2 + i)})`} />)}
      {/* hotel */}
      <g>
        <rect x={1230} y={300} width={430} height={340} fill="#241d16" stroke={INK} strokeWidth={3} />
        {Array.from({ length: 12 }, (_, i) => { const on = random(`hw${i}-${Math.floor(ss / 2)}`) > 0.35; return <rect key={i} x={1260 + (i % 4) * 100} y={340 + Math.floor(i / 4) * 74} width={44} height={34} fill={on ? "rgba(255,214,140,0.75)" : "rgba(255,214,140,0.12)"} />; })}
        <rect x={1230} y={282} width={430} height={18} fill="#1a1410" />
        <text x={1445} y={330} textAnchor="middle" fontFamily={T.font.serif} fontSize={20} letterSpacing="0.3em" fill="#d9c9a8">CRILLON</text>
        <rect x={1360} y={560} width={150} height={80} fill="rgba(255,220,160,0.55)" stroke="#1a1410" strokeWidth={4} />
        <path d="M1330,560 L1540,560 L1510,520 L1360,520 Z" fill="#6b2a22" stroke={INK} strokeWidth={3} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${1362 + i * 30},560 L${1372 + i * 30},522`} stroke="rgba(240,230,205,0.45)" strokeWidth={6} />)}
        <rect x={1372} y={640} width={126} height={14} fill="#3d3226" />
        <rect x={1390} y={654} width={90} height={10} fill="#2e2621" />
      </g>
      <StreetLamp x={250} y={HZ + 150} s={ss} h={300} />
      <g opacity={0.9}><VintageCar x={carX} y={HZ + 168} s={ss} sc={0.92} speed={260} lights /></g>
      <g opacity={0.55}><VintageCar x={car2X} y={HZ + 236} s={ss} sc={0.55} speed={210} lights={false} /></g>
      <Rain w={DIO_W} h={DIO_H} s={ss} n={120} angle={11} op={0.4} />
      {[0, 1, 2].map((i) => <ellipse key={`p${i}`} cx={((i * 620 + ss * 55) % (DIO_W + 200)) - 100} cy={HZ + 96 + i * 26} rx={60} ry={5} fill="rgba(230,225,210,0.10)" />)}
      <rect width={DIO_W} height={DIO_H} fill="url(#nightPap)" opacity={0.42} style={{ mixBlendMode: "multiply" }} />
      <rect x={18} y={18} width={DIO_W - 36} height={DIO_H - 36} fill="none" stroke={INK} strokeWidth={3} />
      <rect x={28} y={28} width={DIO_W - 56} height={DIO_H - 56} fill="none" stroke={INK} strokeWidth={1.2} />
      <SvgTape x={56} y={78} text={E.L_dio.text} t={E.L_dio.t} cps={E.L_dio.cps} size={26} />
      {s > 10.15 ? <PulsePro x={1435} y={600} t={10.15} r={8} /> : null}
      {s > 10.55 ? <Leader a={[1435, 600]} b={[1470, 700]} t={10.55} text={E.L_six.text} size={22} anchor="end" /> : null}
    </svg>
  </PaperCard>;
};

// ---------------------------------------------------------------- 6. CASH CARD
const CashCard: React.FC = () => {
  const { s } = useSec();
  const notes = interpolate(s, [12.85, 13.3], [0, 8], { ...clamp, easing: EZ.out });
  return <PaperCard x={CASH.x} y={CASH.y} w={CASH.w} h={CASH.h} rot={-2.4} t0={12.46} from={[-120, -140, -7]}>
    <svg width={CASH.w} height={CASH.h} style={{ position: "absolute" }}>
      <SvgTape x={54} y={64} text={E.L_pay.text} t={E.L_pay.t} cps={E.L_pay.cps} size={30} red />
      <text x={70} y={210} fontFamily={T.font.mono} fontWeight={700} fontSize={18} letterSpacing="0.24em" fill="rgba(42,33,24,0.7)">THE PRICE OF A NATIONAL MONUMENT</text>
      {Array.from({ length: Math.floor(notes) }, (_, i) => <g key={i} transform={`translate(${70 + (i % 4) * 250},${470 + Math.floor(i / 4) * 84}) rotate(${(i % 3) * 4 - 4})`}>
        <rect width={210} height={70} fill="#d9cca8" stroke={INK} strokeWidth={2.5} />
        <rect x={8} y={8} width={194} height={54} fill="none" stroke="rgba(42,33,24,0.55)" strokeWidth={1.4} />
        <circle cx={44} cy={35} r={16} fill="none" stroke={INK} strokeWidth={2} /><text x={112} y={42} textAnchor="middle" fontFamily={T.font.serif} fontWeight={700} fontSize={22} fill={INK}>100</text>
      </g>)}
    </svg>
    <div style={{ position: "absolute", left: 40, top: 250, width: 640, textAlign: "center", fontFamily: T.font.serif, fontWeight: 700, fontSize: 132, color: INK, lineHeight: 1 }}>
      <Roll from={E.R_cash.from} to={E.R_cash.to} t={E.R_cash.t} t2={E.R_cash.t2} />
    </div>
    <div style={{ position: "absolute", left: 40, top: 386, width: 640, textAlign: "center", fontFamily: T.font.mono, fontWeight: 700, fontSize: 34, letterSpacing: "0.4em", color: INK }}>FRANCS</div>
  </PaperCard>;
};

// ---------------------------------------------------------------- 7. STAMP CARD
const StampCard: React.FC = () => {
  const { s } = useSec();
  return <PaperCard x={STMP.x} y={STMP.y} w={STMP.w} h={STMP.h} rot={1.4} t0={13.44} from={[80, -150, 8]}>
    <div style={{ position: "absolute", left: 60, top: 74, fontFamily: T.font.mono, fontWeight: 700, fontSize: 18, letterSpacing: "0.3em", color: "rgba(42,33,24,0.7)" }}>CASE OUTCOME · PARIS</div>
    <div style={{ position: "absolute", left: 58, top: 128, fontFamily: T.font.serif, fontWeight: 700, fontSize: 128, lineHeight: 1, color: INK }}>SOLD</div>
    <div style={{ position: "absolute", left: 64, top: 282, fontFamily: T.font.mono, fontWeight: 700, fontSize: 22, letterSpacing: "0.16em", color: "rgba(42,33,24,0.75)" }}>ONE TOWER · 100,000 FRANCS · 1925</div>
    <svg width={STMP.w} height={STMP.h} style={{ position: "absolute" }}>
      <PenPath d="M64,404 Q260,420 460,404" t={14.55} dur={0.35} width={5} />
    </svg>
    <Stamp text="TWICE" t={13.62} x={430} y={470} rot={-15} size={78} />
    <Stamp text="TWICE" t={14.06} x={640} y={560} rot={-7} size={66} />
  </PaperCard>;
};

// ---------------------------------------------------------------- desk props
const Props: React.FC = () => <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
  <g transform="translate(-1250,-760)"><circle r={110} fill="rgba(0,0,0,0.5)" transform="translate(24,32)" /><circle r={104} fill="#d8cdb4" stroke="#8e826a" strokeWidth={6} /><circle r={82} fill="#2a1a0f" /><ellipse cx={-26} cy={-28} rx={24} ry={11} fill="rgba(255,240,210,0.25)" transform="rotate(-30)" />
    <path d="M100,-18 Q158,-22 158,10 Q158,38 100,32" fill="none" stroke="#d8cdb4" strokeWidth={20} /><Wisps x={0} y={-18} n={3} height={280} width={11} drift={70} seed="mug2" /></g>
  <g transform="translate(1450,1420)"><circle r={86} fill="rgba(0,0,0,0.45)" transform="translate(16,24)" /><circle r={82} fill="#4a3f33" stroke="#2a2118" strokeWidth={5} /><circle r={58} fill="#2b241d" />
    <rect x={-10} y={-6} width={112} height={13} rx={6} fill="#efe6d4" transform="rotate(-22)" /><rect x={88} y={-6} width={18} height={13} rx={4} fill="#c1683a" transform="rotate(-22)" />
    <circle cx={92} cy={-44} r={5} fill="#ffb060" opacity={0.8} /><Wisps x={92} y={-48} n={2} height={380} width={7} drift={110} seed="cig2" color="215,210,200" /></g>
  <g transform="translate(-1500,-1200)"><circle r={140} fill="rgba(0,0,0,0.5)" transform="translate(28,38)" /><circle r={130} fill="#8a6a35" stroke="#3d2b10" strokeWidth={6} /><circle r={94} fill="#a8854a" /><circle r={34} fill="#3d2b10" /></g>
  <g opacity={0.3}><circle cx={-1000} cy={-980} r={100} fill="none" stroke="rgba(70,40,15,0.9)" strokeWidth={8} strokeDasharray="380 60 170 30" /><circle cx={-992} cy={-972} r={90} fill="none" stroke="rgba(70,40,15,0.5)" strokeWidth={3} /></g>
  <g transform="translate(2600,-1500) rotate(-16)"><rect x={0} y={0} width={560} height={24} rx={4} fill="#5a1f1a" /><polygon points="560,0 630,12 560,24" fill="#d8c29a" /><polygon points="612,8 630,12 612,16" fill="#222" /><rect x={-44} y={0} width={44} height={24} fill="#a89260" /></g>
  <g transform="translate(-400,2050) rotate(3)"><rect x={10} y={16} width={1000} height={64} fill="rgba(0,0,0,0.45)" style={{ filter: "blur(8px)" }} /><rect x={0} y={0} width={1000} height={64} rx={4} fill="#a07f43" />
    {Array.from({ length: 50 }, (_, i) => <line key={i} x1={i * 20} y1={0} x2={i * 20} y2={i % 5 === 0 ? 28 : 14} stroke="#3b2b12" strokeWidth={2} />)}</g>
  <g transform="translate(3700,1750) rotate(28)" fill="none" stroke="#9a9a94" strokeWidth={5}><path d="M0,0 L0,86 Q0,104 19,104 Q38,104 38,86 L38,20 Q38,6 27,6 Q16,6 16,20 L16,78" /></g>
</svg>;

const FORE: FG[] = [
  { x: -1200, y: -650, r: 240, f: 1.7, kind: "disc" },
  { x: 2450, y: 230, r: 170, f: 1.8, kind: "ring" },
  { x: 2450, y: 1150, r: 150, f: 1.7, kind: "bar", rot: -22 },
  { x: -300, y: 1850, r: 170, f: 1.7, kind: "disc", op: 0.9 },
];

// ---------------------------------------------------------------- composition
export const VictorLustig1925: React.FC = () => {
  const { s } = useSec();
  const c = camAt(CAM, s);
  return <AbsoluteFill style={{ background: "#0c0a08" }}>
    <Cam3D keys={CAM} shakes={SHAKES} hand={1} focus={rackFocus(s, 0.05, 0.9, 8)}>
      <ProDesk x0={-3600} y0={-2600} w={11000} h={7800} />
      <LampPools pools={[{ x: OPN.x, y: OPN.y, r: 1000 }, { x: CASE.x, y: CASE.y, r: 1000 }, { x: PLAN.x, y: PLAN.y, r: 1500 }, { x: LET.x, y: LET.y, r: 1000 }, { x: DIO.x, y: DIO.y, r: 1350 }, { x: CASH.x, y: CASH.y, r: 950 }, { x: STMP.x, y: STMP.y, r: 950 }]} />
      <Props />
      <Opener />
      <CaseFile />
      <CityPlan />
      <Letter />
      <ParisNight />
      <CashCard />
      <StampCard />
      <Blinds x0={-3600} y0={-2600} w={11000} h={7800} op={0.17} />
    </Cam3D>
    <ForeLayer cam={CAM} items={FORE} />
    <DepthOfField amt={Math.max(0, c.tilt - 4) / 4.5} />
    <ThemeGrade theme={TH} />
    <SectionGrade a={16.4} b={20.0} sat={0.55} bright={0.9} />
    <Fade a={19.1} b={20.0} from={0} to={0.85} />
    <DustBeam />
    <BurnFlash t={4.15} dur={0.4} />
    <BurnFlash t={7.45} dur={0.35} />
    <BurnFlash t={9.35} dur={0.35} />
    <BurnFlash t={12.6} dur={0.3} />
    <FilmLayer vignette={0.38} />
    <Fade a={0} b={0.35} from={1} to={0} />
  </AbsoluteFill>;
};
export const DURATION = Math.round((TL as any).duration * 30);
