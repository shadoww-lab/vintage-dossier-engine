// Six LIVING ILLUSTRATIONS for THE MAN WHO SOLD THE EIFFEL TOWER.
// Side-view engraved scenes on paper plates; everything moves with the frame clock.
import React from "react";
import { interpolate, random } from "remotion";
import { T } from "../../styles/dossier/tokens";
import { clamp, PenPath, Stamp, useSec } from "../../styles/dossier/kit";
import { EZ, INK, PaperCard, SvgTape } from "../../styles/dossier/pro";
import { BowWave, CloudPuff, Flag, Gull, Smokestack, WaveRow, Wisps } from "../../styles/dossier/anim";
import { Moon, SkyEngraved, Skyline, SteamTrain, StreetLamp, VintageCar } from "../../styles/dossier/env";
import { E, FrameOverlay, Hatch, RED, SERIF } from "./common";

export const L1P = { x: 2900, y: 500, w: 1700, h: 960, rot: 0.8, t0: 6.15 };
export const L2P = { x: 250, y: 5050, w: 1700, h: 960, rot: -0.8, t0: 39.9 };
export const L3P = { x: 3800, y: 5200, w: 1700, h: 960, rot: 0.6, t0: 50.3 };
export const L4P = { x: 250, y: 7850, w: 1700, h: 960, rot: -0.8, t0: 74.0 };
export const L5P = { x: 250, y: 10650, w: 1700, h: 960, rot: 0.5, t0: 104.0 };
export const L6P = { x: 6500, y: 10700, w: 1700, h: 960, rot: -0.6, t0: 116.7 };

const eiffelD = (sc = 1) => {
  const X = (v: number) => +(v * sc).toFixed(1), Y = (v: number) => +(v * sc).toFixed(1);
  return `M${X(-78)},0 L${X(-52)},0 L${X(-34)},${Y(-98)} L${X(-44)},${Y(-98)} L${X(-28)},${Y(-205)} L${X(-36)},${Y(-205)} L${X(-16)},${Y(-292)} L${X(-7)},${Y(-340)} L0,${Y(-356)} L${X(7)},${Y(-340)} L${X(16)},${Y(-292)} L${X(36)},${Y(-205)} L${X(28)},${Y(-205)} L${X(44)},${Y(-98)} L${X(34)},${Y(-98)} L${X(52)},0 L${X(78)},0 L${X(44)},${Y(10)} L${X(-44)},${Y(10)} Z`;
};

const Tower: React.FC<{ x: number; y: number; sc?: number; tone?: string; band?: string; beacon?: string; beaconPulse?: number }> = ({ x, y, sc = 1, tone = "#2b221b", band = "rgba(240,230,205,0.5)", beacon, beaconPulse = 0 }) => (
  <g transform={`translate(${x},${y})`}>
    <path d={eiffelD(sc)} fill={tone} />
    <path d={`M${-40 * sc},0 Q0,${-72 * sc} ${40 * sc},0`} fill="none" stroke="#d6c6a2" strokeWidth={13 * sc} />
    {[0.275, 0.575, 0.82].map((u, i) => (
      <rect key={i} x={-34 * sc * (1 - u) - 15 * sc} y={-356 * sc * u} width={68 * sc * (1 - u) + 30 * sc} height={5 * sc} fill={band} />
    ))}
    <line x1={0} y1={-356 * sc} x2={0} y2={-394 * sc} stroke={tone} strokeWidth={3.2 * sc} />
    {beacon ? <><circle cx={0} cy={-394 * sc} r={7 * sc} fill={beacon} /><circle cx={0} cy={-394 * sc} r={(20 + beaconPulse * 18) * sc} fill="rgba(255,214,140,0.20)" /></> : null}
  </g>
);

const Worker: React.FC<{ x: number; y: number; sc?: number; tone?: string; wave?: boolean; s?: number; flip?: boolean }> = ({ x, y, sc = 1, tone = "#2b221b", wave = false, s = 0, flip = false }) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -sc : sc},${sc})`}>
    <ellipse cx={0} cy={2} rx={20} ry={4} fill="rgba(0,0,0,0.25)" />
    <path d="M-9,0 L-7,-44 L7,-44 L9,0 L2,0 L0,-24 L-2,0 Z" fill={tone} />
    <path d="M-11,-44 Q-12,-68 0,-70 Q12,-68 11,-44 Z" fill={tone} />
    <circle cx={0} cy={-78} r={8} fill={tone} />
    <path d="M-13,-82 Q0,-88 13,-82 L10,-88 Q0,-92 -10,-88 Z" fill={tone} />
    <path d={wave ? `M8,-62 L${20 + Math.sin(s * 7) * 5},${-84 - Math.cos(s * 7) * 4} L${24 + Math.sin(s * 7) * 5},${-86 - Math.cos(s * 7) * 4}` : "M8,-62 L14,-36"} stroke={tone} strokeWidth={5} strokeLinecap="round" fill="none" />
  </g>
);

// ============================================================ L1 · Paris, day: the tower is to be scrapped
const ScrapDay: React.FC = () => {
  const { s } = useSec();
  const W = L1P.w, H = L1P.h, HZ = 540;
  const towerX = 520, tsc = 1.04;
  const jibY = 186, craneX = 1310, jibL = 640;
  const trolleyX = 880 + Math.sin(s * 0.7) * 46;
  const lower = interpolate(s, [6.7, 11.0], [0, 1], { ...clamp, easing: EZ.io });
  const gY = 326 + lower * 210;
  const sway = Math.sin(s * 2.1) * 2.8 * (1 - lower * 0.7);
  const trainX = -420 + (s - L1P.t0) * 152;
  return <PaperCard x={L1P.x} y={L1P.y} w={W} h={H} rot={L1P.rot} t0={L1P.t0}>
    <svg width={W} height={H} style={{ position: "absolute", overflow: "hidden" }}>
      <defs>
        <Hatch id="l1g" color="rgba(60,48,32,0.20)" gap={11} w={1.4} />
        <linearGradient id="l1road" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#c6b28a" /><stop offset="100%" stopColor="#a8946e" /></linearGradient>
        <radialGradient id="l1sun"><stop offset="0%" stopColor="rgba(255,244,214,0.9)" /><stop offset="60%" stopColor="rgba(255,236,190,0.25)" /><stop offset="100%" stopColor="rgba(255,236,190,0)" /></radialGradient>
      </defs>
      <SkyEngraved w={W} hz={HZ} />
      <circle cx={250} cy={140} r={190} fill="url(#l1sun)" />
      <circle cx={250} cy={140} r={44} fill="#f7e7bc" stroke="rgba(42,32,22,0.5)" strokeWidth={2} />
      {[0, 1, 2].map((i) => <CloudPuff key={i} x={((i * 640 + s * 20) % (W + 520)) - 260} y={104 + i * 54} sc={1.05 - i * 0.2} seed={`l1c${i}`} />)}
      <Skyline w={W} hz={HZ} s={s} seed="l1far" speed={5} scale={0.56} tone="#b3a180" />
      <Skyline w={W} hz={HZ} s={s} seed="l1near" speed={13} scale={0.78} tone="#8a775c" />
      {/* ground */}
      <rect y={HZ} width={W} height={H - HZ} fill="url(#l1road)" />
      <rect y={HZ} width={W} height={H - HZ} fill="url(#l1g)" opacity={0.55} />
      <line x1={0} y1={HZ} x2={W} y2={HZ} stroke="rgba(42,32,22,0.6)" strokeWidth={3} />
      {/* tower */}
      <Tower x={towerX} y={HZ} sc={tsc} tone="#3a2e24" band="rgba(236,226,200,0.55)" />
      <g transform={`translate(${towerX},${HZ}) scale(${tsc})`} opacity={0.45} fill="none" stroke="#e9dfc8" strokeWidth={2}>
        <path d="M-30,-110 L30,-110 M-26,-214 L26,-214 M-14,-298 L14,-298" />
        <path d="M-34,-98 L-26,-205 M34,-98 L26,-205 M-26,-205 L-14,-292 M26,-205 L14,-292" />
      </g>
      <text x={towerX} y={HZ + 66} textAnchor="middle" fontFamily={T.font.mono} fontWeight={700} fontSize={17} letterSpacing="0.22em" fill="rgba(42,33,24,0.65)">TOUR EIFFEL · 1889</text>
      {/* crane */}
      <g stroke="#3a2e24" fill="none" strokeLinecap="round">
        <rect x={craneX - 22} y={jibY - 8} width={44} height={HZ + 40 - jibY} fill="rgba(60,48,34,0.16)" strokeWidth={4} />
        {Array.from({ length: 9 }, (_, i) => { const y0 = jibY + i * ((HZ + 36 - jibY) / 9), y1 = y0 + (HZ + 36 - jibY) / 9; return <path key={i} d={`M${craneX - 22},${y0} L${craneX + 22},${y1} M${craneX + 22},${y0} L${craneX - 22},${y1}`} strokeWidth={2.4} />; })}
        <line x1={craneX} y1={jibY - 78} x2={craneX - jibL} y2={jibY} strokeWidth={4} />
        <line x1={craneX} y1={jibY - 78} x2={craneX + 150} y2={jibY} strokeWidth={4} />
        <line x1={craneX} y1={jibY - 78} x2={craneX} y2={jibY} strokeWidth={5} />
        <line x1={craneX - jibL} y1={jibY} x2={craneX + 210} y2={jibY} strokeWidth={6} />
        <line x1={craneX - jibL} y1={jibY - 16} x2={craneX + 210} y2={jibY - 16} strokeWidth={2.4} />
        {Array.from({ length: 13 }, (_, i) => { const x0 = craneX - jibL + i * 66, x1 = x0 + 66; return <path key={i} d={`M${x0},${jibY - 16} L${x1},${jibY} M${x0},${jibY} L${x1},${jibY - 16}`} strokeWidth={1.8} />; })}
        <rect x={craneX + 160} y={jibY - 12} width={52} height={38} fill="#3a2e24" />
        <rect x={craneX - 34} y={jibY - 78} width={68} height={34} fill="#3a2e24" />
      </g>
      {/* trolley + cable + swinging girder */}
      <rect x={trolleyX - 20} y={jibY - 12} width={40} height={18} fill="#2b221b" />
      <line x1={trolleyX} y1={jibY + 6} x2={trolleyX} y2={gY - 44} stroke="#2b221b" strokeWidth={3} />
      <g transform={`translate(${trolleyX},${gY}) rotate(${sway})`}>
        <line x1={-96} y1={-20} x2={0} y2={-46} stroke="#2b221b" strokeWidth={3} />
        <line x1={96} y1={-20} x2={0} y2={-46} stroke="#2b221b" strokeWidth={3} />
        <circle cx={0} cy={-46} r={7} fill="#2b221b" />
        <rect x={-122} y={-21} width={244} height={42} fill="#6a543a" stroke="#2b221b" strokeWidth={4} />
        <path d="M-112,-17 L-72,17 M-72,-17 L-112,17 M-62,-17 L-22,17 M-22,-17 L-62,17 M-12,-17 L28,17 M28,-17 L-12,17 M38,-17 L78,17 M78,-17 L38,17 M88,-17 L112,17" stroke="#2b221b" strokeWidth={2.6} fill="none" />
        <rect x={-122} y={-21} width={244} height={7} fill="rgba(240,230,205,0.28)" />
      </g>
      {/* flatbed wagons + rails */}
      <line x1={0} y1={HZ + 118} x2={W} y2={HZ + 118} stroke="#2b221b" strokeWidth={5} />
      {Array.from({ length: 36 }, (_, i) => <line key={i} x1={i * 50 + 10} y1={HZ + 110} x2={i * 50 + 10} y2={HZ + 126} stroke="#2b221b" strokeWidth={7} />)}
      <g>
        <rect x={762} y={HZ + 52} width={276} height={24} fill="#3b3024" stroke="#2b221b" strokeWidth={3.5} />
        <rect x={782} y={HZ + 34} width={200} height={18} fill="#6a543a" stroke="#2b221b" strokeWidth={3} />
        <rect x={792} y={HZ + 18} width={170} height={16} fill="#7a6244" stroke="#2b221b" strokeWidth={3} />
        {[808, 988].map((wx) => <g key={wx} transform={`translate(${wx},${HZ + 92}) rotate(${(s * 152) % 360})`}><circle r={21} fill="#3b3024" stroke="#2b221b" strokeWidth={3.5} /><line x1={-21} y1={0} x2={21} y2={0} stroke="#8f7f62" strokeWidth={3} /><line x1={0} y1={-21} x2={0} y2={21} stroke="#8f7f62" strokeWidth={3} /><circle r={5} fill="#8f7f62" /></g>)}
      </g>
      <Worker x={1092} y={HZ + 86} sc={0.62} wave s={s} />
      <Worker x={704} y={HZ + 92} sc={0.58} flip />
      {/* foreground track + steam train */}
      <rect y={HZ + 250} width={W} height={H - HZ - 250} fill="#b29d76" />
      <rect y={HZ + 250} width={W} height={H - HZ - 250} fill="url(#l1g)" opacity={0.5} />
      <line x1={0} y1={HZ + 330} x2={W} y2={HZ + 330} stroke="#2b221b" strokeWidth={6} />
      {Array.from({ length: 40 }, (_, i) => <line key={i} x1={i * 46} y1={HZ + 322} x2={i * 46} y2={HZ + 338} stroke="#2b221b" strokeWidth={8} />)}
      <SteamTrain x={trainX} y={HZ + 320} s={s} sc={0.86} speed={240} cars={1} />
      {/* gulls */}
      {[0, 1, 2].map((i) => <Gull key={i} x={700 + Math.sin(s * 0.55 + i * 2) * 130 + i * 60} y={118 + i * 42 + Math.cos(s * 0.9 + i) * 18} s={s} sc={1.2 - i * 0.2} ph={i} />)}
      <SvgTape x={56} y={74} text={E.L_paris.text} t={E.L_paris.t} cps={E.L_paris.cps} size={26} />
      <SvgTape x={56} y={128} text={E.L_tower.text} t={E.L_tower.t} cps={E.L_tower.cps} size={22} />
      <SvgTape x={56} y={182} text={E.L_scrap.text} t={E.L_scrap.t} cps={E.L_scrap.cps} size={24} red />
      <FrameOverlay w={W} h={H} id="l1" op={0.4} />
    </svg>
  </PaperCard>;
};

// ============================================================ L2 · Hôtel de Crillon at dusk: the cars arrive
const CrillonDusk: React.FC = () => {
  const { s } = useSec();
  const W = L2P.w, H = L2P.h, HZ = 560;
  const lightU = interpolate(s, [40.2, 43.9], [0.1, 0.9], clamp);
  const carU = (i: number) => interpolate(s, [40.25 + i * 1.1, 41.3 + i * 1.1], [0, 1], { ...clamp, easing: EZ.out });
  const cars = [
    { x: -430 + carU(0) * 1230, y: 722, sc: 0.86 },
    { x: -470 + carU(1) * 1190, y: 790, sc: 0.94 },
    { x: -410 + carU(2) * 1170, y: 860, sc: 0.82 },
  ];
  return <PaperCard x={L2P.x} y={L2P.y} w={W} h={H} rot={L2P.rot} t0={L2P.t0}>
    <svg width={W} height={H} style={{ position: "absolute", overflow: "hidden" }}>
      <defs>
        <linearGradient id="l2sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6f5f68" /><stop offset="48%" stopColor="#b98a72" /><stop offset="82%" stopColor="#e3b988" /><stop offset="100%" stopColor="#f0d09a" /></linearGradient>
        <linearGradient id="l2road" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8a7160" /><stop offset="100%" stopColor="#463632" /></linearGradient>
        <radialGradient id="l2sun"><stop offset="0%" stopColor="rgba(255,228,170,0.85)" /><stop offset="55%" stopColor="rgba(255,206,150,0.28)" /><stop offset="100%" stopColor="rgba(255,206,150,0)" /></radialGradient>
        <Hatch id="l2h" color="rgba(42,32,22,0.22)" gap={9} w={1.2} />
      </defs>
      <rect width={W} height={HZ} fill="url(#l2sky)" />
      {Array.from({ length: Math.ceil(HZ / 7) }, (_, i) => { const y = i * 7; return <line key={i} x1={0} y1={y} x2={W} y2={y} stroke={`rgba(42,28,24,${0.2 * (1 - y / HZ) + 0.03})`} strokeWidth={1.2} />; })}
      <circle cx={1210} cy={486} r={190} fill="url(#l2sun)" />
      <circle cx={1210} cy={486} r={62} fill="#f8dca6" stroke="rgba(42,32,22,0.45)" strokeWidth={2} />
      {[0, 1, 2].map((i) => <CloudPuff key={i} x={((i * 700 + s * 16) % (W + 560)) - 280} y={118 + i * 50} sc={1.0 - i * 0.2} seed={`l2c${i}`} />)}
      <Skyline w={W} hz={HZ + 10} s={s} seed="l2far" speed={4} scale={0.58} tone="#5b4a4c" />
      <Skyline w={W} hz={HZ + 14} s={s} seed="l2near" speed={10} scale={0.76} tone="#3c2f33" />
      {/* hotel */}
      <g>
        <rect x={760} y={300} width={780} height={340} fill="#c3a482" stroke={INK} strokeWidth={4} />
        <rect x={760} y={300} width={780} height={340} fill="url(#l2h)" opacity={0.45} />
        <path d="M736,300 L786,214 L1514,214 L1564,300 Z" fill="#33262a" stroke={INK} strokeWidth={4} />
        {[0, 1, 2, 3].map((i) => <g key={i}><path d={`M${820 + i * 180},252 L${850 + i * 180},222 L${880 + i * 180},252 L${880 + i * 180},292 L${820 + i * 180},292 Z`} fill="#4a3838" stroke={INK} strokeWidth={3} /><rect x={840 + i * 180} y={246} width={20} height={30} fill={random(`l2d${i}`) < lightU ? "#ffd98c" : "#2a2023"} /></g>)}
        <rect x={800} y={200} width={26} height={46} fill="#33262a" /><rect x={1460} y={196} width={30} height={52} fill="#33262a" />
        <rect x={760} y={282} width={780} height={22} fill="#8d6c56" stroke={INK} strokeWidth={3} />
        <text x={1150} y={300} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={22} letterSpacing="0.36em" fill="#f6e2b8">CRILLON</text>
        {Array.from({ length: 7 }, (_, c) => <line key={c} x1={792 + c * 100} y1={304} x2={792 + c * 100} y2={640} stroke="rgba(42,33,24,0.35)" strokeWidth={3} />)}
        {Array.from({ length: 28 }, (_, i) => { const c = i % 7, r = Math.floor(i / 7); const lit = random(`l2w${i}`) < lightU; return <g key={i}>
          <rect x={812 + c * 100} y={336 + r * 70} width={50} height={44} fill={lit ? "#ffd88a" : "rgba(40,30,32,0.7)"} stroke={INK} strokeWidth={2.5} />
          <line x1={837 + c * 100} y1={336 + r * 70} x2={837 + c * 100} y2={380 + r * 70} stroke="rgba(42,33,24,0.55)" strokeWidth={2} />
          <line x1={812 + c * 100} y1={358 + r * 70} x2={862 + c * 100} y2={358 + r * 70} stroke="rgba(42,33,24,0.55)" strokeWidth={2} />
          {lit ? <rect x={808 + c * 100} y={332 + r * 70} width={58} height={52} fill="rgba(255,214,130,0.22)" /> : null}
        </g>; })}
        <line x1={782} y1={404} x2={1518} y2={404} stroke={INK} strokeWidth={4} />
        {Array.from({ length: 36 }, (_, i) => <line key={i} x1={790 + i * 20} y1={404} x2={790 + i * 20} y2={392} stroke={INK} strokeWidth={2} />)}
        {/* entrance */}
        <rect x={1082} y={540} width={136} height={100} fill="rgba(255,220,150,0.72)" stroke={INK} strokeWidth={5} />
        <line x1={1150} y1={540} x2={1150} y2={640} stroke={INK} strokeWidth={3} />
        <path d="M1040,540 L1260,540 L1232,500 L1068,500 Z" fill="#7c2a24" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${1074 + i * 30},540 L${1092 + i * 24},502`} stroke="rgba(246,232,200,0.5)" strokeWidth={7} />)}
        <rect x={1062} y={640} width={176} height={12} fill="#8d7a66" stroke={INK} strokeWidth={2.5} />
        <rect x={1042} y={652} width={216} height={12} fill="#7a6858" stroke={INK} strokeWidth={2.5} />
        {/* doorman */}
        <g transform={`translate(1280,646) scale(0.25)`}>
          <path d="M-46,-190 Q-40,-214 0,-216 Q40,-214 46,-190 L40,-182 L-40,-182 Z" fill="#1f1614" />
          <circle cx={0} cy={-168} r={22} fill="#1f1614" />
          <path d="M-34,-140 Q0,-156 34,-140 L64,-40 Q70,-10 60,6 L-60,6 Q-70,-10 -64,-40 Z" fill="#1f1614" />
          <path d="M-30,-128 L-52,10 M30,-128 L52,10" stroke="#c9a35a" strokeWidth={5} />
        </g>
        <Flag x={880} y={300} kind="fr" size={54} id="l2f1" appear={-1} />
        <Flag x={1420} y={300} kind="fr" size={54} id="l2f2" appear={-1} />
      </g>
      {/* street */}
      <rect y={HZ} width={W} height={70} fill="#a5876d" />
      <line x1={0} y1={HZ + 70} x2={W} y2={HZ + 70} stroke={INK} strokeWidth={4} />
      <rect y={HZ + 70} width={W} height={H - HZ - 70} fill="url(#l2road)" />
      <rect y={HZ + 70} width={W} height={H - HZ - 70} fill="url(#l2h)" opacity={0.35} />
      <line x1={0} y1={HZ + 190} x2={W} y2={HZ + 190} stroke="rgba(240,226,196,0.25)" strokeWidth={5} strokeDasharray="46 40" />
      {Array.from({ length: 18 }, (_, i) => <ellipse key={i} cx={((i * 131 + s * 30) % W)} cy={HZ + 96 + (i % 4) * 42} rx={30 + (i % 3) * 14} ry={3} fill={`rgba(255,214,140,${0.10 + 0.05 * Math.sin(s * 2 + i)})`} />)}
      <StreetLamp x={210} y={HZ + 116} s={s} h={300} />
      <StreetLamp x={1620} y={HZ + 116} s={s} h={300} />
      {cars.map((c, i) => <VintageCar key={i} x={c.x} y={c.y} s={s} sc={c.sc} speed={240} lights />)}
      {[0, 1].map((i) => <Gull key={i} x={420 + i * 150 + Math.sin(s * 0.6 + i * 2) * 70} y={150 + i * 46} s={s} sc={1.1 - i * 0.2} ph={i} />)}
      <rect width={W} height={H} fill="rgba(255,170,96,0.07)" style={{ mixBlendMode: "screen" }} />
      <SvgTape x={56} y={74} text={E.L_crillon.text} t={E.L_crillon.t} cps={E.L_crillon.cps} size={26} />
      <SvgTape x={56} y={128} text={E.L_meet.text} t={E.L_meet.t} cps={E.L_meet.cps} size={24} red />
      <SvgTape x={56} y={180} text={E.L_dealers.text} t={E.L_dealers.t} cps={E.L_dealers.cps} size={24} />
      <FrameOverlay w={W} h={H} id="l2" op={0.4} />
    </svg>
  </PaperCard>;
};

// ============================================================ L3 · The tower in fog: a quiet removal at night
const TowerFog: React.FC = () => {
  const { s } = useSec();
  const W = L3P.w, H = L3P.h, HZ = 590;
  const towerX = 540, tsc = 1.08, baseY = HZ + 40;
  const wags = [0, 1, 2].map((i) => ({ x: 1640 - (s - L3P.t0) * 96 - i * 380, y: HZ + 104 + i * 40 }));
  return <PaperCard x={L3P.x} y={L3P.y} w={W} h={H} rot={L3P.rot} t0={L3P.t0}>
    <svg width={W} height={H} style={{ position: "absolute", overflow: "hidden" }}>
      <defs>
        <radialGradient id="l3fog"><stop offset="0%" stopColor="rgba(214,206,188,0.34)" /><stop offset="60%" stopColor="rgba(206,198,180,0.16)" /><stop offset="100%" stopColor="rgba(206,198,180,0)" /></radialGradient>
        <linearGradient id="l3road" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2e2520" /><stop offset="100%" stopColor="#1b1512" /></linearGradient>
        <Hatch id="l3h" color="rgba(230,220,200,0.07)" gap={10} w={1.2} />
      </defs>
      <SkyEngraved w={W} hz={HZ} night />
      <Moon x={1400} y={150} r={54} s={s} />
      {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={random(`l3sx${i}`) * W} cy={random(`l3sy${i}`) * 320} r={1.6 + random(`l3sr${i}`) * 1.6} fill={`rgba(250,240,214,${0.3 + 0.4 * Math.abs(Math.sin(s * 1.4 + i))})`} />)}
      <Skyline w={W} hz={HZ + 34} s={s} seed="l3far" speed={4} scale={0.62} tone="#332a26" />
      <Tower x={towerX} y={baseY} sc={tsc} tone="#1b1411" band="rgba(255,214,140,0.28)" beacon="#ffd98c" beaconPulse={0.5 + 0.5 * Math.sin(s * 2.2)} />
      {Array.from({ length: 16 }, (_, i) => { const u = random(`l3l${i}`); const y = baseY - 40 - u * 380; const half = 20 + u * 62; return <circle key={i} cx={towerX + (random(`l3lx${i}`) - 0.5) * half * 1.4} cy={y} r={2.6} fill={`rgba(255,220,150,${0.25 + 0.55 * Math.abs(Math.sin(s * 2.4 + i * 1.7))})`} />; })}
      {/* crane silhouette */}
      <g stroke="#120d0b" fill="none" strokeLinecap="round">
        <line x1={1610} y1={HZ + 80} x2={1610} y2={236} strokeWidth={12} />
        <line x1={1610} y1={258} x2={1120} y2={258} strokeWidth={9} />
        <line x1={1610} y1={190} x2={1150} y2={258} strokeWidth={3} />
        <line x1={1240} y1={258} x2={1240} y2={HZ + 20} strokeWidth={2.4} />
        <rect x={1226} y={HZ + 20} width={28} height={20} fill="#120d0b" stroke="none" />
      </g>
      {/* road */}
      <rect y={HZ + 34} width={W} height={H - HZ - 34} fill="url(#l3road)" />
      <rect y={HZ + 34} width={W} height={H - HZ - 34} fill="url(#l3h)" />
      <line x1={0} y1={HZ + 34} x2={W} y2={HZ + 34} stroke="#0f0b09" strokeWidth={4} />
      <line x1={0} y1={HZ + 196} x2={W} y2={HZ + 182} stroke="rgba(230,220,200,0.2)" strokeWidth={5} strokeDasharray="40 44" />
      {/* covered wagons */}
      {wags.map((w, i) => <g key={i} transform={`translate(${w.x},${w.y})`}>
        <rect x={-128} y={-16} width={256} height={24} fill="#3a2f27" stroke="#120d0b" strokeWidth={3.5} />
        <path d="M-116,-16 Q-118,-98 0,-104 Q118,-98 116,-16 Z" fill="#b7a888" stroke="#120d0b" strokeWidth={4} />
        <path d="M-80,-96 Q-84,-50 -80,-16 M-40,-102 Q-42,-56 -40,-16 M0,-104 L0,-16 M40,-102 Q42,-56 40,-16 M80,-96 Q84,-50 80,-16" stroke="rgba(40,30,20,0.45)" strokeWidth={2.4} fill="none" />
        <path d="M-100,-70 Q0,-86 100,-70" stroke="rgba(40,30,20,0.4)" strokeWidth={2.4} fill="none" />
        <circle cx={-112} cy={-36} r={6} fill="#ffcf7a" opacity={0.85} /><circle cx={-112} cy={-36} r={20} fill="rgba(255,207,122,0.18)" />
        {[-76, 76].map((wx) => <g key={wx} transform={`translate(${wx},${10}) rotate(${((s - L3P.t0) * 96 * 2.2) % 360})`}><circle r={19} fill="#2a211c" stroke="#0f0b09" strokeWidth={3.5} /><line x1={-19} y1={0} x2={19} y2={0} stroke="#7d6f58" strokeWidth={2.6} /><line x1={0} y1={-19} x2={0} y2={19} stroke="#7d6f58" strokeWidth={2.6} /></g>)}
      </g>)}
      <Worker x={wags[0].x + 156} y={wags[0].y + 14} sc={0.56} tone="#120d0b" s={s} />
      <Worker x={wags[1].x + 170} y={wags[1].y + 14} sc={0.56} tone="#120d0b" s={s} flip />
      <StreetLamp x={170} y={HZ + 176} s={s} h={310} />
      {/* fog bands */}
      {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={((i * 430 + s * (i % 2 ? 26 : -18) + 2600) % (W + 1000)) - 500} cy={HZ - 200 + i * 50} rx={560} ry={46 + i * 4} fill="url(#l3fog)" />)}
      <ellipse cx={towerX} cy={HZ + 6} rx={520} ry={80} fill="url(#l3fog)" opacity={0.8} />
      <SvgTape x={56} y={74} text={E.L_quiet.text} t={E.L_quiet.t} cps={E.L_quiet.cps} size={26} />
      <SvgTape x={56} y={128} text={E.L_nopub.text} t={E.L_nopub.t} cps={E.L_nopub.cps} size={22} />
      <PenPath d="M60,152 Q240,166 424,150" t={53.4} dur={0.4} width={6} />
      <Stamp text="SECRET" t={51.05} x={1340} y={140} rot={9} size={46} />
      <FrameOverlay w={W} h={H} id="l3" op={0.38} />
    </svg>
  </PaperCard>;
};

// ============================================================ L4 · Night steamer leaving harbour
const NightSteamer: React.FC = () => {
  const { s } = useSec();
  const W = L4P.w, H = L4P.h, HZ = 560;
  const shipU = interpolate(s, [74.0, 76.3], [0, 1], clamp);
  const shipX = -300 + shipU * 1290, shipY = HZ + 96;
  const bob = Math.sin(s * 1.8) * 3;
  return <PaperCard x={L4P.x} y={L4P.y} w={W} h={H} rot={L4P.rot} t0={L4P.t0}>
    <svg width={W} height={H} style={{ position: "absolute", overflow: "hidden" }}>
      <defs>
        <linearGradient id="l4sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8f8a7c" /><stop offset="45%" stopColor="#6c675c" /><stop offset="100%" stopColor="#3e3a33" /></linearGradient>
        <Hatch id="l4h" color="rgba(240,230,210,0.07)" gap={10} w={1.2} />
      </defs>
      <SkyEngraved w={W} hz={HZ} night />
      <Moon x={1330} y={150} r={56} s={s} />
      {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={random(`l4sx${i}`) * W} cy={random(`l4sy${i}`) * 330} r={1.5 + random(`l4sr${i}`) * 1.8} fill={`rgba(250,240,214,${0.3 + 0.4 * Math.abs(Math.sin(s * 1.5 + i))})`} />)}
      <Skyline w={W} hz={HZ + 4} s={s} seed="l4far" speed={4} scale={0.62} tone="#3a302a" />
      {/* harbour quay */}
      <g>
        <rect x={0} y={430} width={360} height={HZ - 430} fill="#211a16" stroke="#0f0b09" strokeWidth={3} />
        <rect x={380} y={470} width={150} height={HZ - 470} fill="#281f1a" stroke="#0f0b09" strokeWidth={3} />
        {[0, 1, 2].map((i) => <rect key={i} x={40 + i * 96} y={470} width={36} height={44} fill={random(`l4w${i}`) > 0.4 ? "rgba(255,214,140,0.7)" : "rgba(255,214,140,0.1)"} />)}
        <line x1={450} y1={HZ} x2={450} y2={236} stroke="#120d0b" strokeWidth={10} />
        <line x1={450} y1={260} x2={760} y2={260} stroke="#120d0b" strokeWidth={8} />
        <line x1={450} y1={200} x2={730} y2={260} stroke="#120d0b" strokeWidth={3} />
        <line x1={700} y1={260} x2={700} y2={HZ - 70} stroke="#120d0b" strokeWidth={2.4} />
        <rect x={688} y={HZ - 70} width={24} height={18} fill="#120d0b" />
      </g>
      {/* sea */}
      <rect y={HZ} width={W} height={H - HZ} fill="url(#l4sea)" />
      <rect y={HZ} width={W} height={H - HZ} fill="url(#l4h)" />
      <line x1={0} y1={HZ} x2={W} y2={HZ} stroke="rgba(20,14,10,0.75)" strokeWidth={4} />
      {Array.from({ length: 16 }, (_, i) => <line key={i} x1={1330 - 30 - (i % 4) * 12} y1={HZ + 22 + i * 16} x2={1330 + 30 + (i % 4) * 12} y2={HZ + 22 + i * 16} stroke={`rgba(250,240,214,${0.35 * (1 - i / 18) * (0.6 + 0.4 * Math.sin(s * 3 + i))})`} strokeWidth={5} strokeLinecap="round" />)}
      {[[30, 10, 120, 26, 0.6], [80, 14, 150, 40, 0.5], [150, 22, 190, 56, 0.45], [230, 30, 230, 74, 0.5], [330, 46, 260, 90, 0.55], [430, 62, 300, 110, 0.5]].map(([y, amp, wl, sp, op], i) => <WaveRow key={i} y={HZ + y} x0={0} x1={W} amp={amp} wl={wl} speed={sp} width={2.4} op={op} phase={i * 30} />)}
      {/* steamer */}
      <g transform={`translate(${shipX},${shipY + bob})`}>
        <ellipse cx={-10} cy={64} rx={250} ry={16} fill="rgba(12,9,7,0.4)" />
        {[0, 1, 2].map((i) => <path key={i} d={`M-250,${16 + i * 14} L${-330 - i * 60},${24 + i * 18}`} stroke={`rgba(245,238,220,${0.55 - i * 0.14})`} strokeWidth={5 - i} strokeLinecap="round" />)}
        <path d="M-250,0 L250,0 L214,56 L-212,56 Z" fill="#1e1714" stroke="#0c0908" strokeWidth={4} />
        <rect x={-212} y={44} width={426} height={8} fill="#8a2a22" />
        <rect x={-160} y={-72} width={270} height={72} fill="#d9c9a8" stroke="#0c0908" strokeWidth={4} />
        <rect x={-116} y={-112} width={190} height={40} fill="#cdbb96" stroke="#0c0908" strokeWidth={4} />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-100 + i * 29} y={-100} width={20} height={16} fill="rgba(255,214,140,0.85)" />)}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <g key={i}><circle cx={-136 + i * 32} cy={-30} r={7} fill="#ffd68a" /><circle cx={-136 + i * 32} cy={-30} r={15} fill="rgba(255,214,138,0.18)" /></g>)}
        <rect x={-86} y={-196} width={46} height={86} fill="#2a211c" stroke="#0c0908" strokeWidth={4} /><rect x={-86} y={-168} width={46} height={18} fill="#9a2e26" />
        <rect x={-16} y={-190} width={42} height={80} fill="#2a211c" stroke="#0c0908" strokeWidth={4} /><rect x={-16} y={-164} width={42} height={16} fill="#9a2e26" />
        <line x1={-190} y1={-72} x2={-190} y2={-214} stroke="#0c0908" strokeWidth={5} />
        <line x1={-214} y1={-196} x2={-166} y2={-196} stroke="#0c0908" strokeWidth={4} />
        <line x1={-190} y1={-214} x2={-236} y2={-190} stroke="#0c0908" strokeWidth={2.4} />
        <rect x={-240} y={-190} width={26} height={16} fill="#2f4a8a" /><rect x={-231} y={-190} width={8} height={16} fill="#f2ecdc" /><rect x={-223} y={-190} width={9} height={16} fill="#b5322c" />
        <line x1={196} y1={-4} x2={228} y2={-52} stroke="#0c0908" strokeWidth={5} />
        <rect x={-60} y={-96} width={20} height={24} fill="#0c0908" />
        <BowWave x={236} y={14} s={s} sc={1.15} />
        <Smokestack x={-63} y={-200} s={s} wind={-130} n={18} sc={1.15} />
        <Smokestack x={5} y={-194} s={s} wind={-112} n={14} sc={0.9} />
      </g>
      {[0, 1].map((i) => <Gull key={i} x={520 + (s - 74) * 60 + i * 190} y={170 + i * 40 + Math.sin(s * 1.2 + i) * 14} s={s} sc={1.2 - i * 0.2} ph={i} />)}
      <SvgTape x={56} y={74} text={E.L_route.text} t={E.L_route.t} cps={E.L_route.cps} size={24} />
      <FrameOverlay w={W} h={H} id="l4" op={0.38} />
    </svg>
  </PaperCard>;
};

// ============================================================ L5 · The stage illusion: a paper tower dissolves
const StageIllusion: React.FC = () => {
  const { s } = useSec();
  const W = L5P.w, H = L5P.h;
  const diss = interpolate(s, [105.95, 107.15], [0, 1], { ...clamp, easing: EZ.io });
  const sway = Math.sin(s * 1.4) * 1.4;
  const sxL = 430 + Math.sin(s * 0.8) * 34, sxR = 1270 + Math.sin(s * 0.8 + 2) * 34;
  const curtain = (flip: boolean) => <g transform={flip ? `translate(${W},0) scale(-1,1)` : undefined}>
    <path d={`M0,0 L336,0 Q300,180 320,400 Q292,620 356,${H} L0,${H} Z`} fill="#7a1f1c" stroke="#2a0c0b" strokeWidth={4} />
    {[46, 108, 170, 232, 292].map((x, i) => <path key={i} d={`M${x},0 Q${x - 26},260 ${x - 8},520 Q${x + 8},760 ${x - 20},${H}`} fill="none" stroke={i % 2 ? "#5a1513" : "#9c2c26"} strokeWidth={12} opacity={0.6} />)}
    <path d={`M336,0 Q300,180 320,400 Q292,620 356,${H}`} fill="none" stroke="#c9a35a" strokeWidth={5} strokeDasharray="16 10" opacity={0.8} />
  </g>;
  return <PaperCard x={L5P.x} y={L5P.y} w={W} h={H} rot={L5P.rot} t0={L5P.t0}>
    <svg width={W} height={H} style={{ position: "absolute", overflow: "hidden" }}>
      <defs>
        <linearGradient id="l5spot" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="rgba(255,226,168,0.34)" /><stop offset="100%" stopColor="rgba(255,226,168,0.05)" /></linearGradient>
        <radialGradient id="l5glow"><stop offset="0%" stopColor="rgba(255,214,140,0.34)" /><stop offset="100%" stopColor="rgba(255,214,140,0)" /></radialGradient>
        <Hatch id="l5h" color="rgba(255,220,180,0.05)" gap={12} w={1.2} />
      </defs>
      <rect width={W} height={H} fill="#241614" />
      <rect width={W} height={H} fill="url(#l5h)" />
      {/* stage floor */}
      <polygon points={`0,752 ${W},752 ${W},${H} 0,${H}`} fill="#3a241f" />
      {Array.from({ length: 22 }, (_, i) => <line key={i} x1={850} y1={640} x2={-260 + i * 106} y2={H} stroke="rgba(12,7,6,0.45)" strokeWidth={3} />)}
      <line x1={0} y1={752} x2={W} y2={752} stroke="#0f0908" strokeWidth={5} />
      <ellipse cx={850} cy={744} rx={430} ry={80} fill="url(#l5glow)" />
      {/* spotlight cones */}
      <g style={{ mixBlendMode: "screen" }}>
        <polygon points={`${sxL},-10 650,748 1040,748`} fill="url(#l5spot)" />
        <polygon points={`${sxR},-10 660,748 1050,748`} fill="url(#l5spot)" opacity={0.7} />
      </g>
      {/* strings + paper tower */}
      <g transform={`translate(850,740) rotate(${sway})`}>
        <line x1={0} y1={-356 * 1.02} x2={-92} y2={-640} stroke="rgba(240,230,210,0.4)" strokeWidth={2} />
        <line x1={0} y1={-356 * 1.02} x2={92} y2={-640} stroke="rgba(240,230,210,0.4)" strokeWidth={2} />
        <g opacity={1 - diss}>
          <path d={eiffelD(1.02)} fill="#efe3c6" stroke="#2a1c16" strokeWidth={5} />
          <path d="M-40,0 Q0,-74 40,0" fill="#2b1a17" stroke="#2a1c16" strokeWidth={4} />
          <g fill="none" stroke="rgba(42,28,22,0.55)" strokeWidth={2.6}>
            <path d="M-36,-12 L-22,-98 L-34,-98 M36,-12 L22,-98 L34,-98 M-28,-112 L-22,-205 L-32,-205 M28,-112 L22,-205 L32,-205 M-18,-220 L-14,-292 L-28,-292 M18,-220 L14,-292 L28,-292" />
            <path d="M-34,-104 L34,-104 M-30,-211 L30,-211 M-16,-296 L16,-296" strokeWidth={4} />
            <path d="M-30,-104 L-22,-205 M30,-104 L22,-205 M-24,-205 L-14,-292 M24,-205 L14,-292" />
          </g>
          <path d={eiffelD(1.02)} fill="rgba(255,236,190,0.18)" style={{ mixBlendMode: "screen" }} />
        </g>
        <g opacity={diss * 0.9}>
          <path d={eiffelD(1.02)} fill="none" stroke="#f3e4c2" strokeWidth={4} strokeDasharray="14 10" />
          <path d="M-40,0 Q0,-74 40,0" fill="none" stroke="#f3e4c2" strokeWidth={3} strokeDasharray="10 8" />
        </g>
      </g>
      {/* dissolving smoke */}
      {s > 105.95 ? Array.from({ length: 22 }, (_, i) => { const born = 106.0 + i * 0.04; const age = s - born; if (age <= 0) return null; const r = 18 + age * 74; const x = 850 + (random(`l5x${i}`) - 0.5) * 240 + Math.sin(age * 2.4 + i) * 24; const y = 620 - random(`l5y${i}`) * 200 - age * 150; const o = Math.max(0, 0.5 * (1 - age / 1.5)); return <circle key={i} cx={x} cy={y} r={r} fill={`rgba(226,214,190,${o})`} />; }) : null}
      {s > 106.0 && s < 106.6 ? Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; const d = 40 + (s - 106.0) * 420; return <circle key={i} cx={850 + Math.cos(a) * d} cy={540 + Math.sin(a) * d * 0.8} r={4} fill={`rgba(255,232,180,${Math.max(0, 1 - (s - 106.0) / 0.6)})`} />; }) : null}
      {/* valance + curtains */}
      <path d="M0,0 H1700 V64 Q1615,138 1530,64 Q1445,138 1360,64 Q1275,138 1190,64 Q1105,138 1020,64 Q935,138 850,64 Q765,138 680,64 Q595,138 510,64 Q425,138 340,64 Q255,138 170,64 Q85,138 0,64 Z" fill="#6b1a18" stroke="#2a0c0b" strokeWidth={4} />
      <path d="M0,64 Q85,138 170,64 Q255,138 340,64 Q425,138 510,64 Q595,138 680,64 Q765,138 850,64 Q935,138 1020,64 Q1105,138 1190,64 Q1275,138 1360,64 Q1445,138 1530,64 Q1615,138 1700,64" fill="none" stroke="#c9a35a" strokeWidth={4} strokeDasharray="16 10" opacity={0.85} />
      <text x={850} y={46} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={22} letterSpacing="0.4em" fill="#e2bd76">THÉÂTRE</text>
      {curtain(false)}{curtain(true)}
      {/* footlights */}
      {Array.from({ length: 9 }, (_, i) => <g key={i}><circle cx={290 + i * 140} cy={752} r={34} fill="rgba(255,214,140,0.16)" /><path d={`M${272 + i * 140},752 A18,18 0 0 1 ${308 + i * 140},752 Z`} fill="#ffd68a" stroke="#2a1c16" strokeWidth={2.5} /></g>)}
      {/* audience */}
      {Array.from({ length: 9 }, (_, i) => { const x = 70 + i * 195, y = 930 + Math.sin(s * 1.7 + i * 1.3) * 3; return <g key={i} transform={`translate(${x},${y})`} fill="#110b0a">
        <ellipse cx={0} cy={46} rx={78} ry={44} /><circle cx={0} cy={-6} r={34} />
        {i % 3 === 0 ? <><ellipse cx={0} cy={-30} rx={54} ry={10} /><rect x={-28} y={-56} width={56} height={28} rx={6} /></> : i % 3 === 1 ? <path d="M-38,-22 Q-30,-52 0,-50 Q30,-52 38,-22 Z" /> : null}
      </g>; })}
      <SvgTape x={390} y={170} text={E.L_notmon.text} t={E.L_notmon.t} cps={E.L_notmon.cps} size={24} />
      <SvgTape x={390} y={224} text={E.L_ill.text} t={E.L_ill.t} cps={E.L_ill.cps} size={36} red />
      <FrameOverlay w={W} h={H} id="l5" op={0.3} />
    </svg>
  </PaperCard>;
};

// ============================================================ L6 · Paris at dawn: still standing
const ParisDawn: React.FC = () => {
  const { s } = useSec();
  const W = L6P.w, H = L6P.h, HZ = 580;
  const rise = interpolate(s, [116.7, 121], [0, 1], clamp);
  const boatX = 330 + interpolate(s, [116.87, 120.8], [0, 1], clamp) * 640, boatY = 772 + Math.sin(s * 1.6) * 2.5;
  return <PaperCard x={L6P.x} y={L6P.y} w={W} h={H} rot={L6P.rot} t0={L6P.t0}>
    <svg width={W} height={H} style={{ position: "absolute", overflow: "hidden" }}>
      <defs>
        <linearGradient id="l6sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8d8089" /><stop offset="42%" stopColor="#d6a88b" /><stop offset="76%" stopColor="#f0cf9f" /><stop offset="100%" stopColor="#f7e2b8" /></linearGradient>
        <linearGradient id="l6river" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#dcc9a2" /><stop offset="100%" stopColor="#9e8a68" /></linearGradient>
        <radialGradient id="l6sun"><stop offset="0%" stopColor="rgba(255,232,170,0.9)" /><stop offset="55%" stopColor="rgba(255,222,160,0.3)" /><stop offset="100%" stopColor="rgba(255,222,160,0)" /></radialGradient>
        <Hatch id="l6h" color="rgba(42,32,22,0.16)" gap={10} w={1.3} />
      </defs>
      <rect width={W} height={HZ} fill="url(#l6sky)" />
      {Array.from({ length: Math.ceil(HZ / 7) }, (_, i) => { const y = i * 7; return <line key={i} x1={0} y1={y} x2={W} y2={y} stroke={`rgba(42,28,22,${0.17 * (1 - y / HZ) + 0.03})`} strokeWidth={1.2} />; })}
      <circle cx={1260} cy={520 - rise * 26} r={200} fill="url(#l6sun)" />
      <circle cx={1260} cy={520 - rise * 26} r={62} fill="#fbe2a4" stroke="rgba(42,32,22,0.4)" strokeWidth={2} />
      {[0, 1, 2].map((i) => <CloudPuff key={i} x={((i * 680 + s * 14) % (W + 560)) - 280} y={108 + i * 50} sc={1.0 - i * 0.2} seed={`l6c${i}`} />)}
      <Skyline w={W} hz={HZ + 8} s={s} seed="l6far" speed={4} scale={0.58} tone="#8d7a70" />
      <Skyline w={W} hz={HZ + 12} s={s} seed="l6near" speed={10} scale={0.76} tone="#5f4e47" />
      {/* trees on the bank */}
      {[180, 300, 1120, 1250].map((x, i) => <g key={i}><rect x={x - 7} y={HZ - 30} width={14} height={96} fill="#3a2c24" /><circle cx={x} cy={HZ - 66} r={54 + (i % 2) * 8} fill="#6f6a4a" stroke={INK} strokeWidth={3.5} /><circle cx={x - 20} cy={HZ - 84} r={26} fill="rgba(240,230,200,0.14)" /></g>)}
      {/* tower */}
      <Tower x={560} y={HZ + 12} sc={1.08} tone="#3a2c24" band="rgba(246,226,184,0.5)" />
      <path d={eiffelD(1.08)} transform={`translate(560,${HZ + 12})`} fill="none" stroke="#f6dcaa" strokeWidth={2} opacity={0.45} />
      {/* quay + river */}
      <rect y={HZ} width={W} height={64} fill="#bfa982" />
      <rect y={HZ} width={W} height={64} fill="url(#l6h)" opacity={0.6} />
      <line x1={0} y1={HZ + 64} x2={W} y2={HZ + 64} stroke={INK} strokeWidth={4} />
      <rect y={HZ + 64} width={W} height={H - HZ - 64} fill="url(#l6river)" />
      <rect y={HZ + 64} width={W} height={H - HZ - 64} fill="url(#l6h)" opacity={0.45} />
      {/* stone bridge */}
      <g>
        <path d={`M0,${HZ + 24} H372 V${HZ + 150} H0 Z`} fill="#a8946f" stroke={INK} strokeWidth={4} />
        <path d={`M46,${HZ + 150} A72,66 0 0 1 190,${HZ + 150} Z`} fill="#d8c49a" stroke={INK} strokeWidth={4} />
        <path d={`M222,${HZ + 150} A72,66 0 0 1 366,${HZ + 150} Z`} fill="#d8c49a" stroke={INK} strokeWidth={4} />
        <line x1={0} y1={HZ + 14} x2={372} y2={HZ + 14} stroke={INK} strokeWidth={5} />
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={16 + i * 30} y1={HZ + 14} x2={16 + i * 30} y2={HZ + 2} stroke={INK} strokeWidth={3} />)}
      </g>
      {[[70, 6, 90, 26, 0.5], [120, 10, 120, 36, 0.45], [190, 16, 160, 52, 0.5], [260, 24, 200, 74, 0.55], [340, 34, 240, 96, 0.5], [430, 44, 280, 120, 0.45]].map(([y, amp, wl, sp, op], i) => <WaveRow key={i} y={HZ + 84 + y} x0={0} x1={W} amp={amp} wl={wl} speed={sp} width={2.4} op={op} phase={i * 40} />)}
      {/* bateau-mouche */}
      <g transform={`translate(${boatX},${boatY})`}>
        <ellipse cx={0} cy={40} rx={196} ry={12} fill="rgba(30,20,12,0.28)" />
        <path d="M-190,0 L190,0 L160,34 L-160,34 Z" fill="#2b211c" stroke={INK} strokeWidth={3.5} />
        <rect x={-144} y={-46} width={288} height={46} rx={8} fill="#efe3c6" stroke={INK} strokeWidth={3.5} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={-126 + i * 38} y={-36} width={26} height={24} fill="rgba(255,214,140,0.65)" stroke={INK} strokeWidth={2} />)}
        <rect x={-124} y={-86} width={20} height={40} fill="#2b211c" stroke={INK} strokeWidth={3} />
        <Wisps x={-114} y={-88} n={2} height={150} width={6} drift={40} seed="l6bm" color="244,236,218" />
        <path d="M-196,10 q-22,6 -40,2 M196,10 q22,6 40,2" stroke="rgba(250,244,228,0.8)" strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d={`M-150,44 q30,${4 + Math.sin(s * 6) * 3} 60,0 M-60,52 q30,${4 + Math.sin(s * 6 + 1) * 3} 60,0 M40,44 q30,${4 + Math.sin(s * 6 + 2) * 3} 60,0`} stroke="rgba(250,244,228,0.5)" strokeWidth={3.5} fill="none" strokeLinecap="round" />
      </g>
      {/* flag */}
      <rect x={1492} y={HZ + 40} width={16} height={56} fill="#3a2c24" stroke={INK} strokeWidth={3} />
      <Flag x={1500} y={HZ + 44} kind="fr" size={76} id="l6f" appear={-1} />
      {[0, 1, 2].map((i) => <Gull key={i} x={720 + i * 130 + (s - 116.7) * 44 + Math.sin(s * 0.8 + i) * 30} y={150 + i * 36 + Math.cos(s * 1.1 + i) * 14} s={s} sc={1.25 - i * 0.22} ph={i} />)}
      <SvgTape x={56} y={72} text={E.L_never2.text} t={E.L_never2.t} cps={E.L_never2.cps} size={24} />
      <SvgTape x={56} y={124} text={E.L_standing.text} t={E.L_standing.t} cps={E.L_standing.cps} size={22} red />
      <SvgTape x={850} y={884} text={E.L_final.text} t={E.L_final.t} cps={E.L_final.cps} size={26} red anchor="middle" />
      <FrameOverlay w={W} h={H} id="l6" op={0.42} />
    </svg>
  </PaperCard>;
};

export const LivingIllustrations: React.FC = () => <>
  <ScrapDay /><CrillonDusk /><TowerFog /><NightSteamer /><StageIllusion /><ParisDawn />
</>;
