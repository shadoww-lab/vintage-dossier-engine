// Cards part C (sections 28-35): pin-board Europe map, FAILED, strike-out list, gazette, fanned forged docs,
// human ambition key card, offer tag / mirror card.
import React from "react";
import { interpolate } from "remotion";
import { geoGraticule, geoPath } from "d3-geo";
import { clamp, PenPath, Stamp, StringLine, useSec, wobblyEllipse } from "../../styles/dossier/kit";
import { EZ, fixWinding, INK, PaperCard, SvgTape } from "../../styles/dossier/pro";
import { fitProj } from "../../styles/dossier/variety";
import GEO from "./geo.json";
import { Bars, E, Hatch, Knight, MONO, PinDot, RED, SERIF } from "./common";
import { R } from "./layout";

const G = GEO as any;
const FEATS: { name: string; f: any }[] = Object.keys(G.detail).map((n) => ({ name: n, f: { ...G.detail[n], geometry: fixWinding(G.detail[n].geometry) } }));
const GRAT = geoGraticule().step([5, 5])();

// ============================================================ 28 · PIN-BOARD EUROPE MAP
export const MapBoard: React.FC = () => {
  const { s } = useSec();
  const W = R.MAP.w, H = R.MAP.h;
  const proj = fitProj([-12, 35, 30, 58], W, H, 84);
  const gp = geoPath(proj);
  const P = (lon: number, lat: number) => proj([lon, lat]) as [number, number];
  const paris = P(2.352, 48.857), vienne = P(16.37, 48.21);
  const tagOp = (t: number) => interpolate(s, [t, t + 0.2], [0, 1], clamp);
  const labels: [string, number, number, number][] = [
    ["FRANCE", 2.0, 46.2, 16], ["GERMANY", 10.2, 51.0, 15], ["AUSTRIA", 14.1, 47.35, 14], ["ITALY", 12.3, 43.0, 15],
    ["SPAIN", -3.6, 39.9, 15], ["UNITED KINGDOM", -2.0, 53.3, 13], ["POLAND", 19.4, 52.1, 14], ["HUNGARY", 19.3, 47.0, 13],
  ];
  return <PaperCard x={R.MAP.x} y={R.MAP.y} w={W} h={H} rot={0.8} t0={91.05} from={[100, -140, 6]} bg="#efe4c6" tape={false}>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <defs>
        <Hatch id="mapSea" color="rgba(60,80,100,0.16)" gap={12} w={1.3} />
        <pattern id="mapDots" width={26} height={26} patternUnits="userSpaceOnUse"><circle cx={3} cy={3} r={1.8} fill="rgba(42,33,24,0.42)" /></pattern>
      </defs>
      <rect x={44} y={44} width={W - 88} height={H - 88} fill="#e2d3ae" stroke="rgba(42,33,24,0.35)" strokeWidth={2} />
      <rect x={44} y={44} width={W - 88} height={H - 88} fill="url(#mapSea)" />
      <rect x={44} y={44} width={W - 88} height={H - 88} fill="url(#mapDots)" />
      <path d={gp(GRAT as any) || ""} fill="none" stroke="rgba(42,33,24,0.16)" strokeWidth={1.2} />
      {FEATS.map(({ name, f }) => <path key={name} d={gp(f) || ""} fill={name === "France" ? "#f3e0b6" : "#ecdfbf"} stroke={INK} strokeWidth={1.9} strokeLinejoin="round" />)}
      {labels.map(([txt, lon, lat, size]) => { const p = P(lon, lat); return <text key={txt} x={p[0]} y={p[1]} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={size} letterSpacing="0.24em" fill="rgba(42,33,24,0.52)">{txt}</text>; })}
      {/* red wool strings: Paris -> Vienne, then Vienne -> Paris again */}
      <StringLine a={paris} b={vienne} t={91.4} dur={0.55} sag={44} />
      <StringLine a={vienne} b={paris} t={92.0} dur={0.75} sag={96} />
      {/* paper tags */}
      <g opacity={tagOp(91.5)} transform={`translate(${paris[0] - 132},${paris[1] - 74}) rotate(-3)`}>
        <rect x={0} y={0} width={122} height={42} fill="#f5ebd4" stroke={INK} strokeWidth={2.2} />
        <text x={61} y={29} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} letterSpacing="0.16em" fill={INK}>PARIS</text>
      </g>
      <g opacity={tagOp(91.6)} transform={`translate(${vienne[0] + 26},${vienne[1] - 70}) rotate(2)`}>
        <rect x={0} y={0} width={152} height={42} fill="#f5ebd4" stroke={INK} strokeWidth={2.2} />
        <text x={76} y={29} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} letterSpacing="0.14em" fill={INK}>VIENNE</text>
      </g>
      <PinDot x={paris[0]} y={paris[1]} t={91.28} size={16} /><PinDot x={vienne[0]} y={vienne[1]} t={91.34} size={16} />
      {/* cartouche + compass */}
      <g opacity={tagOp(91.35)}>
        <rect x={58} y={H - 154} width={430} height={92} fill="#f5ebd4" stroke={INK} strokeWidth={2.4} />
        <text x={80} y={H - 114} fontFamily={SERIF} fontWeight={700} fontSize={28} fill={INK}>PARIS ⇄ VIENNE</text>
        <text x={80} y={H - 82} fontFamily={MONO} fontWeight={700} fontSize={14} letterSpacing="0.22em" fill="rgba(42,33,24,0.68)">RED WOOL · PIN-BOARD CHART</text>
      </g>
      <g transform={`translate(${W - 116},${H - 116})`} opacity={0.85}>
        <circle r={48} fill="rgba(245,235,212,0.7)" stroke={INK} strokeWidth={2.4} />
        <circle r={38} fill="none" stroke={INK} strokeWidth={1.2} />
        <polygon points="0,-46 9,-8 0,0 -9,-8" fill={RED} /><polygon points="0,46 9,8 0,0 -9,8" fill={INK} opacity={0.55} />
        <line x1={-40} y1={0} x2={40} y2={0} stroke={INK} strokeWidth={2} />
        <text x={0} y={-56} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={22} fill={INK}>N</text>
      </g>
      <SvgTape x={190} y={780} text={E.L_att.text} t={E.L_att.t} cps={E.L_att.cps} size={32} red />
      <SvgTape x={190} y={846} text={E.L_same.text} t={E.L_same.t} cps={E.L_same.cps} size={30} />
    </svg>
  </PaperCard>;
};

// ============================================================ 29 · FAILED verdict
export const Failed: React.FC = () => {
  const W = R.FAILED.w, H = R.FAILED.h;
  return <PaperCard x={R.FAILED.x} y={R.FAILED.y} w={W} h={H} rot={-1.8} t0={94.5} from={[120, -140, 7]}>
    <div style={{ position: "absolute", left: W - 64, top: 76, transform: "translateX(-100%)", fontFamily: MONO, fontWeight: 700, fontSize: 15, letterSpacing: "0.24em", color: "rgba(42,33,24,0.62)", whiteSpace: "nowrap" }}>SECOND ATTEMPT · PARIS</div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <line x1={64} y1={120} x2={W - 64} y2={120} stroke={INK} strokeWidth={2.5} />
      <SvgTape x={64} y={88} text={E.L_fail.text} t={E.L_fail.t} cps={E.L_fail.cps} size={28} />
      <Bars x={64} y={170} cols={3} rows={11} cw={280} gapX={42} gapY={34} seed="failedb" />
      <PenPath d="M170,588 Q525,610 880,580" t={95.6} dur={0.35} width={10} />
      <text x={W / 2} y={654} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={17} letterSpacing="0.18em" fill="rgba(42,33,24,0.78)">THE SECOND VICTIM WENT TO THE POLICE</text>
    </svg>
    <Stamp text="FAILED" t={95.05} x={525} y={420} rot={-11} size={150} />
  </PaperCard>;
};

// ============================================================ 30 · STRIKE-OUT LIST
export const Strike: React.FC = () => {
  const W = R.STRIKE.w, H = R.STRIKE.h;
  return <PaperCard x={R.STRIKE.x} y={R.STRIKE.y} w={W} h={H} rot={1.4} t0={96.45} from={[120, -130, 7]}>
    <div style={{ position: "absolute", left: 64, top: 58, fontFamily: MONO, fontWeight: 700, fontSize: 18, letterSpacing: "0.26em", color: "rgba(42,33,24,0.68)" }}>WHAT WAS REALLY ON SALE</div>
    <div style={{ position: "absolute", right: 70, top: 100, fontFamily: SERIF, fontWeight: 700, fontSize: 130, color: "rgba(42,33,24,0.13)", lineHeight: 1 }}>01</div>
    <div style={{ position: "absolute", right: 70, top: 280, fontFamily: SERIF, fontWeight: 700, fontSize: 130, color: "rgba(42,33,24,0.13)", lineHeight: 1 }}>02</div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <line x1={64} y1={104} x2={W - 64} y2={104} stroke={INK} strokeWidth={2.5} />
      <SvgTape x={64} y={166} text={E.L_ns1.text} t={E.L_ns1.t} cps={E.L_ns1.cps} size={34} />
      <SvgTape x={64} y={346} text={E.L_ns2.text} t={E.L_ns2.t} cps={E.L_ns2.cps} size={34} />
      <line x1={64} y1={218} x2={W - 64} y2={218} stroke="rgba(42,33,24,0.25)" strokeWidth={2} />
      <line x1={64} y1={258} x2={W - 64} y2={258} stroke="rgba(42,33,24,0.25)" strokeWidth={2} />
      <line x1={64} y1={398} x2={W - 64} y2={398} stroke="rgba(42,33,24,0.25)" strokeWidth={2} />
      <line x1={64} y1={438} x2={W - 64} y2={438} stroke="rgba(42,33,24,0.25)" strokeWidth={2} />
      <PenPath d="M66,168 L928,160" t={97.45} dur={0.4} width={11} />
      <PenPath d="M66,348 L794,340" t={99.05} dur={0.4} width={11} />
      <line x1={64} y1={756} x2={W - 64} y2={756} stroke="rgba(42,33,24,0.35)" strokeWidth={2} />
      <text x={64} y={786} fontFamily={MONO} fontWeight={700} fontSize={16} letterSpacing="0.24em" fill="rgba(42,33,24,0.62)">PARIS · 1925</text>
    </svg>
  </PaperCard>;
};

// ============================================================ 31 · OFFICIAL GAZETTE
export const Gazette: React.FC = () => {
  const W = R.GAZETTE.w, H = R.GAZETTE.h;
  return <PaperCard x={R.GAZETTE.x} y={R.GAZETTE.y} w={W} h={H} rot={-1.4} t0={100.2} from={[120, -130, 7]}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 50, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 46, letterSpacing: "0.14em", color: INK }}>JOURNAL OFFICIEL</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 112, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 15, letterSpacing: "0.26em", color: "rgba(42,33,24,0.72)" }}>RÉPUBLIQUE FRANÇAISE · PARIS 1925</div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <line x1={56} y1={146} x2={W - 56} y2={146} stroke={INK} strokeWidth={3.5} /><line x1={56} y1={154} x2={W - 56} y2={154} stroke={INK} strokeWidth={1.4} />
      <SvgTape x={64} y={222} text={E.L_auth.text} t={E.L_auth.t} cps={E.L_auth.cps} size={34} />
      <SvgTape x={64} y={392} text={E.L_buyer.text} t={E.L_buyer.t} cps={E.L_buyer.cps} size={34} />
      <SvgTape x={64} y={570} text={E.L_never.text} t={E.L_never.t} cps={E.L_never.cps} size={36} red />
      <PenPath d="M66,224 L642,216" t={101.25} dur={0.4} width={10} />
      <PenPath d="M66,394 L486,386" t={102.82} dur={0.4} width={10} />
      <Bars x={64} y={700} cols={3} rows={2} cw={320} gapX={50} gapY={34} seed="gazetteb" />
      <line x1={64} y1={786} x2={W - 64} y2={786} stroke="rgba(42,33,24,0.35)" strokeWidth={2} />
      <text x={64} y={814} fontFamily={MONO} fontWeight={700} fontSize={16} letterSpacing="0.24em" fill="rgba(42,33,24,0.62)">PARIS · 1925</text>
    </svg>
    <Stamp text="NEVER" t={103.3} x={884} y={620} rot={-9} size={92} />
  </PaperCard>;
};

// ============================================================ 33 · FANNED FORGED DOCUMENTS
const ForgedSheet: React.FC<{ i: number }> = ({ i }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 480, height: 600, background: "#f1e6cc", border: `2.5px solid ${INK}`, boxShadow: "5px 8px 18px rgba(0,0,0,0.4)" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 28, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 21, letterSpacing: "0.08em", color: INK }}>RÉPUBLIQUE FRANÇAISE</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 58, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 10, letterSpacing: "0.2em", color: "rgba(42,33,24,0.72)" }}>MINISTÈRE DES POSTES ET TÉLÉGRAPHES</div>
    <svg width={480} height={600} style={{ position: "absolute" }}>
      <line x1={34} y1={86} x2={446} y2={86} stroke={INK} strokeWidth={2} />
      <Bars x={38} y={116} cols={1} rows={5} cw={384} gapY={30} seed={`sheet${i}`} />
      <Bars x={38} y={282} cols={1} rows={3} cw={384} gapY={30} seed={`sheetB${i}`} />
      <PenPath d="M62,532 C88,500 104,532 126,514 C144,498 158,524 184,508 C200,496 212,516 238,506" t={-1} dur={0.01} width={4} color={INK} />
      <g transform="translate(390,506)" fill="none" stroke={RED} opacity={0.85}>
        <circle r={40} strokeWidth={3.4} /><circle r={31} strokeWidth={1.4} />
        <text y={9} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={25} fill={RED} stroke="none">RF</text>
      </g>
    </svg>
  </div>
);
export const Fanned: React.FC = () => {
  const { s } = useSec();
  const W = R.FANNED.w, H = R.FANNED.h;
  const p = interpolate(s, [107.7, 108.25], [0, 1], { ...clamp, easing: EZ.out });
  const stamps = [{ x: 286, y: 330, r: -16, t: 108.05, s: 38 }, { x: 470, y: 420, r: -6, t: 108.45, s: 38 }, { x: 770, y: 356, r: 8, t: 108.85, s: 44 }];
  return <PaperCard x={R.FANNED.x} y={R.FANNED.y} w={W} h={H} rot={1.6} t0={107.6} from={[100, -140, 7]}>
    <div style={{ position: "absolute", left: 64, top: 68, fontFamily: MONO, fontWeight: 700, fontSize: 17, letterSpacing: "0.26em", color: "rgba(42,33,24,0.66)" }}>EXHIBIT A · B · C</div>
    <div style={{ position: "absolute", left: 360, top: 130, width: 480, height: 600 }}>
      {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, width: 480, height: 600, transform: `translateX(${(i - 1) * 170 * p}px) rotate(${(i - 1) * 10 * p}deg)`, zIndex: i }}>
        <ForgedSheet i={i} />
      </div>)}
    </div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={64} y={804} text={E.L_notdoc.text} t={E.L_notdoc.t} cps={E.L_notdoc.cps} size={30} />
    </svg>
    <div style={{ position: "absolute", inset: 0, zIndex: 10, pointerEvents: "none" }}>
      {stamps.map((q, i) => <Stamp key={i} text="FORGED" t={q.t} x={q.x} y={q.y} rot={q.r} size={q.s} />)}
    </div>
  </PaperCard>;
};

// ============================================================ 34 · HUMAN AMBITION KEY CARD
export const Ambition: React.FC = () => {
  const W = R.AMBITION.w, H = R.AMBITION.h;
  return <PaperCard x={R.AMBITION.x} y={R.AMBITION.y} w={W} h={H} rot={-1.5} t0={110.05} from={[120, -140, -7]}>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={64} y={84} text={E.L_noadv.text} t={E.L_noadv.t} cps={E.L_noadv.cps} size={28} />
      <SvgTape x={64} y={160} text={E.L_under2.text} t={E.L_under2.t} cps={E.L_under2.cps} size={34} />
      <SvgTape x={64} y={282} text={E.L_amb2.text} t={E.L_amb2.t} cps={E.L_amb2.cps} size={44} red />
      <PenPath d="M66,184 Q360,198 664,182" t={112.3} dur={0.3} width={6} />
      <PenPath d="M66,306 Q300,322 548,304" t={112.9} dur={0.3} width={7} />
      <Bars x={64} y={360} cols={2} rows={4} cw={300} gapX={50} gapY={36} seed="ambitionb" />
      {/* knight + key icons */}
      <Knight x={884} y={268} sc={2.15} />
      <g transform="translate(812,470) rotate(-12)">
        <circle cx={0} cy={0} r={36} fill="none" stroke={INK} strokeWidth={12} />
        <circle cx={0} cy={0} r={36} fill="none" stroke="#c9a35a" strokeWidth={4} strokeDasharray="18 12" />
        <line x1={36} y1={0} x2={154} y2={0} stroke={INK} strokeWidth={13} strokeLinecap="round" />
        <rect x={104} y={0} width={15} height={32} fill={INK} /><rect x={132} y={0} width={13} height={24} fill={INK} />
      </g>
      <text x={64} y={786} fontFamily={MONO} fontWeight={700} fontSize={17} letterSpacing="0.22em" fill="rgba(42,33,24,0.62)">THE ONE THING HE UNDERSTOOD</text>
    </svg>
    <Stamp text="THE KEY" t={113.05} x={760} y={650} rot={-9} size={76} />
  </PaperCard>;
};

// ============================================================ 35 · OFFER TAG / MIRROR CARD
export const Offer: React.FC = () => {
  const { s } = useSec();
  const W = R.OFFER.w, H = R.OFFER.h;
  const ang = Math.sin(s * 3.1) * 9;
  const flip = interpolate(s, [114.9, 115.5], [0, 180], { ...clamp, easing: EZ.io });
  const face: React.CSSProperties = { position: "absolute", inset: 0, backfaceVisibility: "hidden", border: "16px solid #6b4a2a", outline: `3px solid ${INK}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", boxShadow: "8px 12px 24px rgba(0,0,0,0.4)" };
  return <PaperCard x={R.OFFER.x} y={R.OFFER.y} w={W} h={H} rot={1.5} t0={113.45} from={[120, -140, 7]}>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={64} y={96} text={E.L_offer.text} t={E.L_offer.t} cps={E.L_offer.cps} size={36} />
      <PinDot x={270} y={212} t={113.6} size={13} />
      <g transform={`translate(270,212) rotate(${ang})`}>
        <line x1={0} y1={0} x2={0} y2={136} stroke="#8a6a55" strokeWidth={3.5} />
        <path d="M-88,140 L-48,100 L48,100 L88,140 L88,372 L-88,372 Z" fill="#efe2c4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={0} cy={136} r={13} fill="#d6c093" stroke={INK} strokeWidth={3} />
        <text x={0} y={190} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={15} letterSpacing="0.22em" fill="rgba(42,33,24,0.72)">TOUR EIFFEL</text>
        <text x={0} y={252} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={46} fill={INK}>À VENDRE</text>
        <text x={0} y={298} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={14} letterSpacing="0.2em" fill="rgba(42,33,24,0.68)">SCRAP · 1925</text>
        <line x1={-62} y1={324} x2={62} y2={324} stroke="rgba(42,33,24,0.4)" strokeWidth={2} />
      </g>
      <PenPath d="M204,438 L342,420" t={115.0} dur={0.3} width={11} />
      <SvgTape x={64} y={742} text={E.L_notbuy.text} t={E.L_notbuy.t} cps={E.L_notbuy.cps} size={30} />
    </svg>
    {/* mirror card */}
    <div style={{ position: "absolute", left: 590, top: 168, width: 480, height: 470, perspective: 1100 }}>
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateY(${flip}deg)` }}>
        <div style={{ ...face, background: "linear-gradient(135deg,#cfd8d6 0%,#8fa3a6 38%,#e6eeea 52%,#9fb0ae 100%)" }}>
          <div style={{ position: "absolute", left: 40, top: -60, width: 70, height: 560, background: "rgba(255,255,255,0.28)", transform: "rotate(24deg)" }} />
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 15, letterSpacing: "0.28em", color: "rgba(42,33,24,0.7)" }}>THE OFFER</div>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 52, color: INK, marginTop: 10 }}>WHAT IS<br />OFFERED</div>
        </div>
        <div style={{ ...face, background: "linear-gradient(135deg,#f2e4c0 0%,#d9b880 45%,#f6ebd2 60%,#cba268 100%)", transform: "rotateY(180deg)" }}>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 15, letterSpacing: "0.28em", color: "rgba(42,33,24,0.7)" }}>THE MIRROR</div>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 46, lineHeight: 1.12, color: INK, marginTop: 10 }}>WHAT THEY WANT<br />TO BELIEVE</div>
        </div>
      </div>
    </div>
    <Stamp text="IGNORED" t={115.45} x={760} y={762} rot={-7} size={64} />
  </PaperCard>;
};
