// Cards part B (sections 14-27, without the living illustrations): cost chart, secrecy gauge, Poisson,
// social ladder, two linked dossiers, contract, payment, editorial, plainte (x2), pride, cover-up folder.
import React from "react";
import { interpolate } from "remotion";
import { Arrow, clamp, PenPath, Stamp, StringLine, useSec, wobblyEllipse } from "../../styles/dossier/kit";
import { EZ, INK, PaperCard, PulsePro, SvgTape } from "../../styles/dossier/pro";
import { Bars, E, Hatch, MONO, PinDot, RED, SERIF, SilSuit } from "./common";
import { R } from "./layout";

// ============================================================ 14 · MAINTENANCE COST CHART
export const Cost: React.FC = () => {
  const { s } = useSec();
  const W = R.COST.w, H = R.COST.h;
  const base = 690;
  const bars = [70, 95, 120, 150, 190, 240, 300, 360];
  return <PaperCard x={R.COST.x} y={R.COST.y} w={W} h={H} rot={-1.5} t0={44.9} from={[120, -120, 7]}>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <defs>
        <Hatch id="costH" color="rgba(60,48,32,0.42)" gap={9} w={1.6} />
        <clipPath id="costClip"><rect x={130} y={220} width={900} height={470} /></clipPath>
      </defs>
      <SvgTape x={60} y={84} text={E.L_exp.text} t={E.L_exp.t} cps={E.L_exp.cps} size={32} red />
      {[240, 315, 390, 465, 540, 615].map((y) => <line key={y} x1={130} y1={y} x2={1040} y2={y} stroke="rgba(42,33,24,0.16)" strokeWidth={1.6} />)}
      <line x1={130} y1={base} x2={1040} y2={base} stroke={INK} strokeWidth={4.5} />
      <line x1={130} y1={base} x2={130} y2={226} stroke={INK} strokeWidth={4.5} />
      <polygon points="130,214 122,234 138,234" fill={INK} />
      <polygon points="1052,690 1032,682 1032,698" fill={INK} />
      {bars.map((h, i) => {
        const p = interpolate(s, [45.15 + i * 0.1, 45.65 + i * 0.1], [0, 1], { ...clamp, easing: EZ.out });
        const x = 180 + i * 76;
        return <g key={i}>
          <rect x={x} y={base - h * p} width={56} height={h * p} fill="rgba(60,48,34,0.2)" stroke={INK} strokeWidth={2.5} />
          <rect x={x} y={base - h * p} width={56} height={h * p} fill="url(#costH)" />
          <line x1={x + 28} y1={base} x2={x + 28} y2={base + 10} stroke={INK} strokeWidth={2.5} />
        </g>;
      })}
      <g clipPath="url(#costClip)">
        <PenPath d="M150,648 L190,620 L266,595 L342,570 L418,540 L494,500 L570,450 L646,390 L722,330 L800,280 L872,226" t={46.7} dur={0.8} width={8} />
      </g>
      <polygon points="886,212 852,226 872,246" fill={RED} />
      {/* hatched tower on the right */}
      <g transform="translate(932,690)">
        <path d="M-78,0 L-52,0 L-34,-98 L-44,-98 L-28,-205 L-36,-205 L-16,-292 L-7,-340 L0,-356 L7,-340 L16,-292 L36,-205 L28,-205 L44,-98 L34,-98 L52,0 L78,0 L44,10 L-44,10 Z" fill="rgba(60,48,34,0.16)" stroke={INK} strokeWidth={4} />
        <path d="M-78,0 L-52,0 L-34,-98 L-44,-98 L-28,-205 L-36,-205 L-16,-292 L-7,-340 L0,-356 L7,-340 L16,-292 L36,-205 L28,-205 L44,-98 L34,-98 L52,0 L78,0 L44,10 L-44,10 Z" fill="url(#costH)" transform="scale(0.84)" />
      </g>
      <text x={92} y={470} transform="rotate(-90 92 470)" textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={18} letterSpacing="0.26em" fill="rgba(42,33,24,0.7)">COST</text>
      <text x={1000} y={732} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={18} letterSpacing="0.26em" fill="rgba(42,33,24,0.7)">TIME</text>
      <text x={132} y={772} fontFamily={MONO} fontWeight={700} fontSize={17} letterSpacing="0.2em" fill="rgba(42,33,24,0.62)">TOUR EIFFEL · UPKEEP</text>
    </svg>
    <Stamp text="TOO EXPENSIVE" t={49.65} x={772} y={158} rot={-7} size={50} />
  </PaperCard>;
};

// ============================================================ 16 · SECRECY DOSSIER + VALUE GAUGE
const gaugeP = (cx: number, cy: number, R: number, a: number) => [cx + R * Math.cos((a * Math.PI) / 180), cy - R * Math.sin((a * Math.PI) / 180)] as [number, number];
export const Dossier: React.FC = () => {
  const { s } = useSec();
  const W = R.DOSSIER.w, H = R.DOSSIER.h;
  const cx = 790, cy = 590, RR = 200;
  const a0 = 160, a1 = 20;
  const p0 = gaugeP(cx, cy, RR, a0), p1 = gaugeP(cx, cy, RR, a1), z0 = gaugeP(cx, cy, RR, 48);
  const needle = interpolate(s, [55.35, 57.25], [160, 32], { ...clamp, easing: EZ.io });
  const tip = gaugeP(cx, cy, RR - 34, needle);
  return <PaperCard x={R.DOSSIER.x} y={R.DOSSIER.y} w={W} h={H} rot={1.4} t0={54.1} from={[100, -140, 7]} bg="#d8c49b">
    <div style={{ position: "absolute", left: 56, top: 30, width: 300, height: 48, background: "#cbb488", border: `3px solid ${INK}`, borderBottom: "none", fontFamily: MONO, fontWeight: 700, fontSize: 19, letterSpacing: "0.2em", color: RED, textAlign: "center", lineHeight: "46px" }}>CONFIDENTIEL</div>
    <div style={{ position: "absolute", left: 56, top: 78, width: 1038, height: 750, background: "#dfcb9e", border: `3px solid ${INK}`, boxShadow: "6px 10px 22px rgba(0,0,0,0.35)" }} />
    <div style={{ position: "absolute", left: 84, top: 106, fontFamily: MONO, fontWeight: 700, fontSize: 15, letterSpacing: "0.24em", color: "rgba(42,33,24,0.72)" }}>RÉPUBLIQUE FRANÇAISE</div>
    <div style={{ position: "absolute", left: 80, top: 130, fontFamily: SERIF, fontWeight: 700, fontSize: 70, color: INK, lineHeight: 1 }}>DOSSIER</div>
    <div style={{ position: "absolute", left: 84, top: 214, fontFamily: MONO, fontWeight: 700, fontSize: 20, letterSpacing: "0.2em", color: "rgba(42,33,24,0.72)" }}>Nº 1925 · SECRET</div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <line x1={470} y1={104} x2={470} y2={800} stroke="rgba(42,33,24,0.4)" strokeWidth={2.5} />
      {/* string-and-button closure */}
      <circle cx={140} cy={330} r={22} fill={RED} stroke="#3a0d0c" strokeWidth={3} /><circle cx={140} cy={330} r={8} fill="#f3e2c0" />
      <circle cx={140} cy={580} r={22} fill={RED} stroke="#3a0d0c" strokeWidth={3} /><circle cx={140} cy={580} r={8} fill="#f3e2c0" />
      <PenPath d="M140,330 L410,455 L140,580" t={54.55} dur={0.45} width={6} />
      {/* value gauge */}
      <SvgTape x={560} y={112} text={E.L_sec.text} t={E.L_sec.t} cps={E.L_sec.cps} size={40} red />
      <SvgTape x={560} y={178} text={E.L_val.text} t={E.L_val.t} cps={E.L_val.cps} size={26} />
      <path d={`M${p0[0]},${p0[1]} A${RR},${RR} 0 0 1 ${p1[0]},${p1[1]}`} fill="none" stroke={INK} strokeWidth={4} />
      <path d={`M${z0[0]},${z0[1]} A${RR},${RR} 0 0 1 ${p1[0]},${p1[1]}`} fill="none" stroke={RED} strokeWidth={20} opacity={0.82} />
      {Array.from({ length: 11 }, (_, i) => { const a = a0 - i * 14; const q0 = gaugeP(cx, cy, RR, a), q1 = gaugeP(cx, cy, RR - (i % 2 === 0 ? 24 : 16), a); return <line key={i} x1={q0[0]} y1={q0[1]} x2={q1[0]} y2={q1[1]} stroke={INK} strokeWidth={i % 2 === 0 ? 3.5 : 2.2} />; })}
      <line x1={cx} y1={cy} x2={tip[0]} y2={tip[1]} stroke={RED} strokeWidth={9} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={17} fill="#3a2e24" stroke={INK} strokeWidth={3} /><circle cx={cx} cy={cy} r={6} fill="#c9a35a" />
      <g fontFamily={MONO} fontWeight={700} fill="rgba(42,33,24,0.72)" textAnchor="middle">
        <text x={602} y={612} fontSize={17} letterSpacing="0.2em">LOW</text>
        <text x={978} y={612} fontSize={17} letterSpacing="0.2em" fill={RED}>HIGH</text>
        <text x={cx} y={690} fontSize={22} letterSpacing="0.32em">VALUE</text>
      </g>
    </svg>
    <Stamp text="CONFIDENTIEL" t={54.95} x={258} y={706} rot={-6} size={40} />
  </PaperCard>;
};

// ============================================================ 17 · POISSON CASE FILE
export const Poisson: React.FC = () => {
  const { s } = useSec();
  const W = R.POISSON.w, H = R.POISSON.h;
  const circ = interpolate(s, [60.45, 60.85], [0, 1], clamp);
  return <PaperCard x={R.POISSON.x} y={R.POISSON.y} w={W} h={H} rot={-1.6} t0={57.8} from={[100, -140, 7]}>
    <div style={{ position: "absolute", left: 44, top: 44, width: 260, height: 320, background: "rgba(60,52,42,0.10)", border: "2px solid rgba(42,33,24,0.55)", boxShadow: "inset 0 0 30px rgba(60,40,20,0.25)", overflow: "hidden" }}>
      <svg width={260} height={320} style={{ position: "absolute" }}>
        <defs>
          <Hatch id="poisH" color="rgba(42,33,24,0.24)" gap={10} w={2} />
          <clipPath id="poisClip"><rect x={0} y={0} width={260} height={320} /></clipPath>
        </defs>
        <rect width={260} height={320} fill="url(#poisH)" />
        <g clipPath="url(#poisClip)"><SilSuit x={130} y={200} sc={0.56} /></g>
        <line x1={8} y1={8} x2={252} y2={312} stroke="rgba(42,33,24,0.28)" strokeWidth={2} />
        <line x1={252} y1={8} x2={8} y2={312} stroke="rgba(42,33,24,0.28)" strokeWidth={2} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 16, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 12, letterSpacing: "0.16em", color: "rgba(42,33,24,0.78)" }}>SILHOUETTE · NO PHOTO</div>
    </div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={336} y={72} text={E.L_poi.text} t={E.L_poi.t} cps={E.L_poi.cps} size={24} />
      <SvgTape x={336} y={162} text={E.L_pois.text} t={E.L_pois.t} cps={E.L_pois.cps} size={52} />
      <SvgTape x={336} y={236} text={E.L_dealer.text} t={E.L_dealer.t} cps={E.L_dealer.cps} size={20} />
      <SvgTape x={336} y={298} text={E.L_int.text} t={E.L_int.t} cps={E.L_int.cps} size={19} />
      <PenPath d="M336,192 Q566,206 868,188" t={60.32} dur={0.3} width={6} />
      {circ > 0 ? <path d={wobblyEllipse(600, 160, 286, 48, 9)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - circ} fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" /> : null}
      <line x1={336} y1={334} x2={1090} y2={334} stroke="rgba(42,33,24,0.45)" strokeWidth={2} />
      <g fontFamily={MONO} fontWeight={700} fontSize={18} letterSpacing="0.1em" fill="rgba(42,33,24,0.78)">
        <text x={336} y={380}>OCCUPATION: SCRAP-METAL DEALER</text>
        <text x={336} y={420}>GOAL: ESTABLISH HIMSELF AMONG</text>
        <text x={336} y={460}>PARIS'S WEALTHY BUSINESS COMMUNITY</text>
      </g>
      <Bars x={336} y={500} cols={2} rows={3} cw={300} gapX={50} gapY={34} seed="poisb" />
    </svg>
    <Stamp text="THE MARK" t={60.95} x={720} y={700} rot={-10} size={72} />
  </PaperCard>;
};

// ============================================================ 18 · SOCIAL LADDER / INNER CIRCLE
export const Ladder: React.FC = () => {
  const { s } = useSec();
  const W = R.LADDER.w, H = R.LADDER.h;
  const cx = 790, cy = 520;
  const clY = interpolate(s, [62.9, 65.0], [744, 404], { ...clamp, easing: EZ.io });
  const clX = 205 + Math.sin(s * 8) * 7;
  const arm = interpolate(s, [65.0, 65.25], [0, 1], { ...clamp, easing: EZ.over });
  const av = [{ a: 150, t: 64.3 }, { a: 200, t: 64.6 }, { a: 270, t: 64.9 }, { a: 335, t: 65.2 }].map((q) => ({ ...q, x: cx + 170 * Math.cos((q.a * Math.PI) / 180), y: cy - 170 * Math.sin((q.a * Math.PI) / 180) }));
  return <PaperCard x={R.LADDER.x} y={R.LADDER.y} w={W} h={H} rot={1.5} t0={61.9} from={[120, -130, 7]}>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={60} y={78} text={E.L_est.text} t={E.L_est.t} cps={E.L_est.cps} size={24} />
      <SvgTape x={60} y={136} text={E.L_comm.text} t={E.L_comm.t} cps={E.L_comm.cps} size={22} />
      {/* ladder */}
      <PenPath d="M160,764 L160,300" t={62.25} dur={0.4} width={8} color={INK} />
      <PenPath d="M250,764 L250,300" t={62.3} dur={0.4} width={8} color={INK} />
      {[700, 640, 580, 520, 460, 400].map((y, i) => <PenPath key={y} d={`M160,${y} L250,${y}`} t={62.95 + i * 0.35} dur={0.18} width={7} color={INK} />)}
      <PenPath d="M160,342 L250,342" t={64.95} dur={0.2} width={7} color={INK} />
      {/* circles */}
      {[250, 170, 95].map((r, i) => <PenPath key={r} d={wobblyEllipse(cx, cy, r, r, 3 + i)} t={62.45 + i * 0.25} dur={0.5} width={i === 2 ? 6 : 5} color={i === 2 ? RED : INK} />)}
      <circle cx={cx} cy={cy} r={92} fill="rgba(168,44,40,0.10)" opacity={interpolate(s, [63.2, 63.6], [0, 1], clamp)} />
      <text x={cx} y={244} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={18} letterSpacing="0.28em" fill="rgba(42,33,24,0.7)">THE INNER CIRCLE</text>
      {/* avatars pin on */}
      {av.map((q, i) => {
        const p = interpolate(s, [q.t, q.t + 0.2], [0, 1], { ...clamp, easing: EZ.over });
        return <g key={i} opacity={p}>
          <g transform={`translate(${q.x},${q.y + 4}) scale(${0.9 + 0.1 * p})`}>
            <circle cx={0} cy={-16} r={10} fill={INK} />
            <path d="M-18,18 Q-17,-4 0,-6 Q17,-4 18,18 Z" fill={INK} />
          </g>
          <PinDot x={q.x} y={q.y - 20} t={q.t} size={11} />
        </g>;
      })}
      {/* climber */}
      <g transform={`translate(${clX},${clY})`}>
        <circle cx={0} cy={-34} r={12} fill={INK} />
        <path d="M-14,16 Q-15,-18 0,-22 Q15,-18 14,16 Z" fill={INK} />
        <line x1={0} y1={-10} x2={-18 + arm * 8} y2={6 - arm * 6} stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <line x1={0} y1={-10} x2={18} y2={6 - arm * 44} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      </g>
      <Arrow a={[266, 392]} c={[430, 356]} b={[650, 486]} t={65.15} dur={0.45} width={9} />
      <text x={60} y={850} fontFamily={MONO} fontWeight={700} fontSize={18} letterSpacing="0.2em" fill="rgba(42,33,24,0.62)">FROM THE OUTSIDE TO THE INNER CIRCLE</text>
    </svg>
  </PaperCard>;
};

// ============================================================ 19 · TWO LINKED DOSSIERS + MAGNIFIER
const MiniDoc: React.FC<{ side: "L" | "R" }> = ({ side }) => {
  const W = R.TWOC.w, H = R.TWOC.h;
  const left = side === "L" ? 56 : 708;
  return <div style={{ position: "absolute", left, top: 146, width: 486, height: 530, background: "#f2e7cd", border: `2.5px solid ${INK}`, boxShadow: "6px 10px 18px rgba(0,0,0,0.38)", transform: `rotate(${side === "L" ? -1.6 : 1.6}deg)` }}>
    <div style={{ position: "absolute", left: 30, top: 24, fontFamily: MONO, fontWeight: 700, fontSize: 15, letterSpacing: "0.24em", color: "rgba(42,33,24,0.65)" }}>{side === "L" ? "PROFILE Nº 1" : "PROFILE Nº 2"}</div>
    <div style={{ position: "absolute", left: 30, top: 54, fontFamily: SERIF, fontWeight: 700, fontSize: 36, color: INK, whiteSpace: "nowrap" }}>{side === "L" ? "ANDRÉ POISSON" : "VICTOR LUSTIG"}</div>
    <div style={{ position: "absolute", left: 30, right: 30, top: 108, height: 2.5, background: "rgba(42,33,24,0.55)" }} />
    {side === "L" ? <>
      <div style={{ position: "absolute", left: 30, top: 140, fontFamily: MONO, fontWeight: 700, fontSize: 17, letterSpacing: "0.22em", color: "rgba(42,33,24,0.7)" }}>DRIVEN BY</div>
      <div style={{ position: "absolute", left: 26, top: 176, fontFamily: SERIF, fontWeight: 700, fontSize: 74, color: INK }}>AMBITION</div>
      <div style={{ position: "absolute", left: 30, top: 290, fontFamily: MONO, fontWeight: 700, fontSize: 15, letterSpacing: "0.2em", color: "rgba(42,33,24,0.65)" }}>WANTS IN · WANTS TO MATTER</div>
      <svg width={486} height={530} style={{ position: "absolute" }}><Bars x={30} y={340} cols={1} rows={5} cw={420} gapY={32} seed="twL" /></svg>
    </> : <>
      <div style={{ position: "absolute", left: 30, top: 140, fontFamily: MONO, fontWeight: 700, fontSize: 17, letterSpacing: "0.22em", color: "rgba(42,33,24,0.7)" }}>SEES</div>
      <div style={{ position: "absolute", left: 30, top: 176, fontFamily: SERIF, fontWeight: 700, fontSize: 52, lineHeight: 1.05, color: INK }}>THE HUMAN<br />FACTOR</div>
      <svg width={486} height={530} style={{ position: "absolute" }}><Bars x={30} y={340} cols={1} rows={5} cw={420} gapY={32} seed="twR" /></svg>
    </>}
  </div>;
};
export const TwoCards: React.FC = () => {
  const { s } = useSec();
  const W = R.TWOC.w, H = R.TWOC.h;
  const circ = interpolate(s, [67.12, 67.5], [0, 1], clamp);
  const mx = interpolate(s, [66.7, 67.25], [440, 214], { ...clamp, easing: EZ.io }) + Math.sin(s * 3.1) * 10;
  const my = interpolate(s, [66.7, 67.25], [590, 210], { ...clamp, easing: EZ.io }) + Math.cos(s * 2.6) * 8;
  return <PaperCard x={R.TWOC.x} y={R.TWOC.y} w={W} h={H} rot={-1.4} t0={66.0} from={[100, -130, 7]}>
    <MiniDoc side="L" /><MiniDoc side="R" />
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={60} y={72} text={E.L_rec.text} t={E.L_rec.t} cps={E.L_rec.cps} size={32} red />
      <SvgTape x={700} y={76} text={E.L_expl.text} t={E.L_expl.t} cps={E.L_expl.cps} size={28} />
      <Arrow a={[540, 470]} c={[620, 376]} b={[704, 430]} t={66.95} dur={0.4} width={10} />
      {circ > 0 ? <path d={wobblyEllipse(214, 214, 212, 56, 4)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - circ} fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" /> : null}
      {/* magnifier */}
      <line x1={mx + 62} y1={my + 62} x2={mx + 148} y2={my + 148} stroke="#4a2f1a" strokeWidth={20} strokeLinecap="round" />
      <circle cx={mx + 62} cy={my + 62} r={13} fill="#c9a35a" stroke={INK} strokeWidth={3} />
      <circle cx={mx} cy={my} r={84} fill="rgba(200,225,235,0.14)" stroke="#3a2c22" strokeWidth={11} />
      <circle cx={mx} cy={my} r={75} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth={3} />
      <path d={`M${mx - 48},${my - 22} A52,52 0 0 1 ${mx - 10},${my - 50}`} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={5} strokeLinecap="round" />
    </svg>
    <Stamp text="EXPLOITED" t={68.05} x={932} y={566} rot={-9} size={62} />
  </PaperCard>;
};

// ============================================================ 20 · CONTRACT CLAUSE
export const Contract: React.FC = () => {
  const { s } = useSec();
  const W = R.CONTRACT.w, H = R.CONTRACT.h;
  const circ = interpolate(s, [72.42, 72.86], [0, 1], clamp);
  return <PaperCard x={R.CONTRACT.x} y={R.CONTRACT.y} w={W} h={H} rot={1.5} t0={68.88} from={[140, -130, 7]}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 54, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 44, letterSpacing: "0.14em", color: INK }}>CONTRAT DE VENTE</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 114, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 16, letterSpacing: "0.26em", color: "rgba(42,33,24,0.72)" }}>CLAUSE Nº 2 · PAIEMENT</div>
    <div style={{ position: "absolute", left: 64, right: 64, top: 148, height: 3, background: "rgba(42,33,24,0.65)" }} />
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={70} y={208} text={E.L_c1.text} t={E.L_c1.t} cps={E.L_c1.cps} size={24} />
      <SvgTape x={70} y={282} text={E.L_c2.text} t={E.L_c2.t} cps={E.L_c2.cps} size={23} />
      <PenPath d="M74,306 Q410,320 752,304" t={72.08} dur={0.3} width={6} />
      {circ > 0 ? <path d={wobblyEllipse(262, 282, 136, 35, 7)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - circ} fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" /> : null}
      <line x1={70} y1={352} x2={1180} y2={352} stroke="rgba(42,33,24,0.3)" strokeWidth={2} />
      <Bars x={70} y={392} cols={2} rows={5} cw={470} gapX={70} gapY={40} seed="contractb" />
      <line x1={70} y1={782} x2={1180} y2={782} stroke="rgba(42,33,24,0.35)" strokeWidth={2} />
      <text x={70} y={816} fontFamily={MONO} fontWeight={700} fontSize={16} letterSpacing="0.22em" fill="rgba(42,33,24,0.62)">SIGNÉ À PARIS · 1925</text>
      <text x={1180} y={816} textAnchor="end" fontFamily={SERIF} fontStyle="italic" fontSize={24} fill="rgba(42,33,24,0.8)">Lu et approuvé</text>
    </svg>
  </PaperCard>;
};

// ============================================================ 21 · PAYMENT
export const Payment: React.FC = () => {
  const { s } = useSec();
  const W = R.PAYMENT.w, H = R.PAYMENT.h;
  const notes = [{ x: 64, y: 232, r: -6, t: 72.62 }, { x: 330, y: 214, r: 4, t: 72.78 }, { x: 604, y: 232, r: -3, t: 72.94 }];
  return <PaperCard x={R.PAYMENT.x} y={R.PAYMENT.y} w={W} h={H} rot={-2.2} t0={72.5} from={[90, -150, 8]}>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={60} y={88} text={E.L_pers.text} t={E.L_pers.t} cps={E.L_pers.cps} size={34} red />
      {notes.map((n, i) => {
        const p = interpolate(s, [n.t, n.t + 0.34], [0, 1], { ...clamp, easing: EZ.over });
        return <g key={i} transform={`translate(${n.x},${n.y - (1 - p) * 230}) rotate(${n.r} 120 58)`} opacity={Math.min(1, p * 3)}>
          <rect width={240} height={116} fill="#e4d5ad" stroke={INK} strokeWidth={3.2} />
          <rect x={9} y={9} width={222} height={98} fill="none" stroke="rgba(42,33,24,0.55)" strokeWidth={1.4} />
          <circle cx={48} cy={58} r={26} fill="none" stroke={INK} strokeWidth={2.2} /><circle cx={48} cy={58} r={13} fill="none" stroke={INK} strokeWidth={1.8} />
          <text x={88} y={48} fontFamily={MONO} fontWeight={700} fontSize={12} letterSpacing="0.16em" fill={INK}>BANQUE DE FRANCE</text>
          <text x={88} y={70} fontFamily={MONO} fontWeight={700} fontSize={11} letterSpacing="0.14em" fill="rgba(42,33,24,0.7)">BILLET DE BANQUE</text>
          <text x={88} y={92} fontFamily={SERIF} fontStyle="italic" fontSize={16} fill="rgba(42,33,24,0.8)">Payable à vue</text>
        </g>;
      })}
      <SvgTape x={60} y={468} text={E.L_paid.text} t={E.L_paid.t} cps={E.L_paid.cps} size={34} />
      <PenPath d="M64,492 Q220,506 392,490" t={73.18} dur={0.28} width={6} />
    </svg>
    <Stamp text="PAID" t={73.5} x={756} y={556} rot={-12} size={96} />
  </PaperCard>;
};

// ============================================================ 23 · NEWSPAPER EDITORIAL
export const Edito: React.FC = () => {
  const W = R.EDITO.w, H = R.EDITO.h;
  return <PaperCard x={R.EDITO.x} y={R.EDITO.y} w={W} h={H} rot={1.5} t0={76.25} from={[120, -130, 7]}>
    <div style={{ position: "absolute", left: 64, top: 42, fontFamily: MONO, fontWeight: 700, fontSize: 15, letterSpacing: "0.3em", color: "rgba(42,33,24,0.65)" }}>OPINION · LE JOURNAL</div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <line x1={64} y1={124} x2={W - 64} y2={124} stroke={INK} strokeWidth={2.5} />
      <SvgTape x={64} y={90} text={E.L_strange.text} t={E.L_strange.t} cps={E.L_strange.cps} size={32} />
      <SvgTape x={64} y={174} text={E.L_decep.text} t={E.L_decep.t} cps={E.L_decep.cps} size={40} red />
      <PenPath d="M502,176 L744,170" t={78.0} dur={0.3} width={9} />
      <Bars x={64} y={262} cols={3} rows={10} cw={300} gapX={50} gapY={38} seed="edito" />
      <line x1={64} y1={706} x2={W - 64} y2={706} stroke={INK} strokeWidth={2} />
      <text x={64} y={758} fontFamily={MONO} fontWeight={700} fontSize={16} letterSpacing="0.24em" fill="rgba(42,33,24,0.62)">OPINION · LE JOURNAL · PARIS 1925</text>
    </svg>
    <Stamp text="NOT THE POINT" t={78.3} x={784} y={574} rot={-7} size={54} />
  </PaperCard>;
};

// ============================================================ 24 · PLAINTE (form, box empty)
export const Plainte: React.FC = () => {
  const { s } = useSec();
  const W = R.PLAINTE.w, H = R.PLAINTE.h;
  const rows = [{ y: 250, l: "PLAIGNANT", s: "p1" }, { y: 320, l: "OBJET", s: "p2" }, { y: 390, l: "PRÉJUDICE", s: "p3" }, { y: 460, l: "DÉCLARATION", s: "p4" }, { y: 530, l: "DATE", s: "p5" }];
  const penX = 300 - 146.6 + Math.sin(s * 7) * 8 - interpolate(s, [80.15, 81.05], [0, 34], { ...clamp, easing: EZ.io });
  const penY = 612 + 114.5 + Math.cos(s * 6) * 7 - interpolate(s, [80.15, 81.05], [0, 28], { ...clamp, easing: EZ.io });
  const penOp = interpolate(s, [80.05, 80.25], [0, 1], clamp);
  return <PaperCard x={R.PLAINTE.x} y={R.PLAINTE.y} w={W} h={H} rot={-1.2} t0={79.0} from={[120, -120, -7]}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 42, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 15, letterSpacing: "0.28em", color: "rgba(42,33,24,0.72)" }}>RÉPUBLIQUE FRANÇAISE</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 66, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 72, letterSpacing: "0.18em", color: INK, lineHeight: 1 }}>PLAINTE</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 154, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 14, letterSpacing: "0.26em", color: "rgba(42,33,24,0.68)" }}>FORMULAIRE OFFICIEL</div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <line x1={56} y1={188} x2={W - 56} y2={188} stroke={INK} strokeWidth={3} /><line x1={56} y1={194} x2={W - 56} y2={194} stroke={INK} strokeWidth={1.2} />
      {rows.map((r, i) => <g key={r.l}>
        <text x={64} y={r.y + 24} fontFamily={MONO} fontWeight={700} fontSize={16} letterSpacing="0.2em" fill="rgba(42,33,24,0.75)">{r.l}</text>
        <PenPath d={`M250,${r.y + 26} L1030,${r.y + 26}`} t={79.2 + i * 0.1} dur={0.25} width={2.5} color={INK} />
        <Bars x={272} y={r.y + 4} cols={1} rows={1} cw={360 + (i % 2) * 120} seed={r.s} />
      </g>)}
      {/* empty checkbox */}
      <rect x={250} y={604} width={44} height={44} fill="rgba(60,52,42,0.06)" stroke={INK} strokeWidth={5} />
      <text x={320} y={636} fontFamily={MONO} fontWeight={700} fontSize={18} letterSpacing="0.18em" fill={INK}>DÉPÔT DE LA PLAINTE</text>
      <PulsePro x={1012} y={626} t={80.9} r={9} />
      <g transform={`translate(${penX},${penY}) rotate(-38)`} opacity={penOp}>
        <rect x={0} y={-8} width={150} height={16} rx={5} fill="#3a2c22" />
        <rect x={0} y={-8} width={30} height={16} rx={4} fill={RED} />
        <polygon points="150,-8 188,0 150,8" fill="#c9a35a" stroke={INK} strokeWidth={2} />
        <line x1={168} y1={-3} x2={188} y2={0} stroke={INK} strokeWidth={2.5} />
      </g>
      <SvgTape x={64} y={804} text={E.L_emb.text} t={E.L_emb.t} cps={E.L_emb.cps} size={24} />
    </svg>
    <Stamp text="NOT FILED" t={81.1} x={730} y={724} rot={-8} size={62} />
  </PaperCard>;
};

// ============================================================ 25 · PLAINTE (box left empty, silence)
export const Plainte2: React.FC = () => {
  const W = R.PLAINTE2.w, H = R.PLAINTE2.h;
  return <PaperCard x={R.PLAINTE2.x} y={R.PLAINTE2.y} w={W} h={H} rot={1.3} t0={82.45} from={[120, -130, 7]}>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={64} y={102} text={E.L_avoid.text} t={E.L_avoid.t} cps={E.L_avoid.cps} size={26} red />
      <line x1={64} y1={180} x2={W - 64} y2={180} stroke={INK} strokeWidth={2.5} />
      <rect x={130} y={300} width={170} height={170} fill="rgba(60,52,42,0.06)" stroke={INK} strokeWidth={7} />
      <g fontFamily={MONO} fontWeight={700}>
        <text x={350} y={372} fontSize={26} letterSpacing="0.14em" fill={INK}>DÉPÔT DE LA PLAINTE</text>
        <text x={350} y={416} fontSize={20} letterSpacing="0.2em" fill={RED}>NON REMPLI</text>
      </g>
      {[560, 614, 668].map((y, i) => <g key={y}>
        <PenPath d={`M64,${y + 14} L1036,${y + 14}`} t={82.85 + i * 0.12} dur={0.25} width={2.5} color={INK} />
        <Bars x={84} y={y - 6} cols={2} rows={1} cw={360} gapX={80} seed={`p2b${i}`} />
      </g>)}
      <PenPath d="M126,296 L304,474" t={83.55} dur={0.4} width={14} />
      <PenPath d="M304,296 L126,474" t={83.98} dur={0.26} width={14} />
      <SvgTape x={64} y={748} text={E.L_silence.text} t={E.L_silence.t} cps={E.L_silence.cps} size={46} red />
      <text x={64} y={818} fontFamily={MONO} fontWeight={700} fontSize={15} letterSpacing="0.22em" fill="rgba(42,33,24,0.62)">NO COMPLAINT FILED</text>
    </svg>
    <div style={{ position: "absolute", left: 64, top: 152, fontFamily: MONO, fontWeight: 700, fontSize: 16, letterSpacing: "0.22em", color: "rgba(42,33,24,0.65)" }}>PLAINTE · FORMULAIRE OFFICIEL</div>
    <Stamp text="SILENCE" t={84.3} x={760} y={690} rot={-7} size={84} />
  </PaperCard>;
};

// ============================================================ 26 · PRIDE DISCOVERY
export const Pride: React.FC = () => {
  const { s } = useSec();
  const W = R.PRIDE.w, H = R.PRIDE.h;
  const circ = interpolate(s, [87.15, 87.55], [0, 1], clamp);
  return <PaperCard x={R.PRIDE.x} y={R.PRIDE.y} w={W} h={H} rot={-1.5} t0={85.35} from={[120, -130, -7]}>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={64} y={92} text={E.L_disc.text} t={E.L_disc.t} cps={E.L_disc.cps} size={32} />
      {[0, 1, 2].map((i) => <PenPath key={i} d={`M${64 + i * 66},150 l14,14 l28,-32`} t={85.85 + i * 0.25} dur={0.16} width={7} />)}
      <SvgTape x={64} y={360} text={E.L_pride.text} t={E.L_pride.t} cps={E.L_pride.cps} size={108} red />
      {circ > 0 ? <path d={wobblyEllipse(326, 360, 296, 98, 8)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - circ} fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" /> : null}
      <text x={64} y={584} fontFamily={MONO} fontWeight={700} fontSize={18} letterSpacing="0.24em" fill="rgba(42,33,24,0.68)">THE REAL WEAKNESS</text>
      <Bars x={64} y={610} cols={2} rows={2} cw={330} gapX={60} gapY={34} seed="prideb" />
    </svg>
    <Stamp text="EXTRAORDINARY" t={87.35} x={742} y={604} rot={-7} size={50} />
  </PaperCard>;
};

// ============================================================ 27 · COVER-UP FOLDER (string-tied)
export const CoverUp: React.FC = () => {
  const W = R.COVERUP.w, H = R.COVERUP.h;
  return <PaperCard x={R.COVERUP.x} y={R.COVERUP.y} w={W} h={H} rot={1.4} t0={87.9} from={[120, -140, 7]} bg="#d6c093">
    <div style={{ position: "absolute", left: 56, top: 250, width: 1038, height: 550, background: "#dfca9c", border: `3px solid ${INK}`, boxShadow: "6px 10px 22px rgba(0,0,0,0.35)" }} />
    <div style={{ position: "absolute", left: 140, top: 320, fontFamily: SERIF, fontWeight: 700, fontSize: 46, color: INK }}>DOSSIER Nº 1925</div>
    <div style={{ position: "absolute", left: 142, top: 378, fontFamily: MONO, fontWeight: 700, fontSize: 15, letterSpacing: "0.22em", color: "rgba(42,33,24,0.68)" }}>PIÈCE À CONVICTION</div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={70} y={92} text={E.L_vpride.text} t={E.L_vpride.t} cps={E.L_vpride.cps} size={30} />
      <SvgTape x={70} y={166} text={E.L_cover.text} t={E.L_cover.t} cps={E.L_cover.cps} size={34} red />
      <SvgTape x={100} y={444} text={E.L_knot.text} t={E.L_knot.t} cps={E.L_knot.cps} size={36} red />
      <StringLine a={[96, 286]} b={[1054, 286]} t={88.12} dur={0.35} sag={24} />
      <StringLine a={[1054, 286]} b={[1054, 760]} t={89.05} dur={0.3} sag={22} />
      <StringLine a={[1054, 760]} b={[96, 760]} t={89.65} dur={0.35} sag={26} />
      <StringLine a={[96, 760]} b={[575, 524]} t={90.0} dur={0.25} sag={14} />
      <StringLine a={[575, 524]} b={[96, 286]} t={90.15} dur={0.25} sag={14} />
      <PinDot x={96} y={286} t={88.05} size={13} /><PinDot x={1054} y={286} t={88.1} size={13} />
      <PinDot x={1054} y={760} t={89.0} size={13} /><PinDot x={96} y={760} t={89.6} size={13} /><PinDot x={575} y={524} t={89.95} size={13} />
    </svg>
    <Stamp text="COVER-UP" t={90.55} x={760} y={690} rot={-8} size={76} />
  </PaperCard>;
};
