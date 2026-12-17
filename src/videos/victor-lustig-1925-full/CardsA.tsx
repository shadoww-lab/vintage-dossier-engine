// Cards part A (sections 1-12): opener, letterhead, certificate, newspaper, 1925, Lustig case file,
// forged letter, human factor, balance, three forces, chessboard.
import React from "react";
import { interpolate, random } from "remotion";
import { Arrow, clamp, PenPath, Stamp, useSec, wobblyEllipse } from "../../styles/dossier/kit";
import { EZ, INK, PaperCard, PulsePro, SvgTape } from "../../styles/dossier/pro";
import { Bars, Corner, E, Hatch, Knight, MONO, Pawn, PinDot, RED, Seal, SERIF, SilHat, usePop } from "./common";
import { R } from "./layout";

const M = (t: number, size: number, cps: number, text: string) => ({ t, size, cps, text });

// ============================================================ 1 · OPENER - sealed envelope + invitation
export const Opener: React.FC = () => {
  const { s } = useSec();
  const W = R.OPN.w, H = R.OPN.h;
  const ex = interpolate(s, [0.5, 1.15], [0, -560], { ...clamp, easing: EZ.io });
  const ey = interpolate(s, [0.5, 1.15], [0, 160], { ...clamp, easing: EZ.io });
  const er = interpolate(s, [0.5, 1.15], [0, -16], { ...clamp, easing: EZ.io });
  const rise = interpolate(s, [0.3, 1.0], [0, 1], { ...clamp, easing: EZ.over });
  return <PaperCard x={R.OPN.x} y={R.OPN.y} w={W} h={H} rot={-2.2} t0={0.02} from={[-40, -110, -8]}>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <g transform={`translate(${ex},${ey}) rotate(${er} 320 580)`}>
        <rect x={40} y={400} width={560} height={340} fill="#e6d5b0" stroke={INK} strokeWidth={4} />
        <path d="M40,400 L320,590 L600,400" fill="#d8c49c" stroke={INK} strokeWidth={3.5} />
        <path d="M40,740 L250,562 M600,740 L390,562" stroke="rgba(42,33,24,0.4)" strokeWidth={3} fill="none" />
        <text x={320} y={690} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize={25} fill="rgba(42,33,24,0.78)">Ministère des Postes et Télégraphes</text>
        <g opacity={0.55} fill="none" stroke={INK} strokeWidth={2}>
          <circle cx={130} cy={466} r={42} /><circle cx={130} cy={466} r={32} strokeDasharray="6 5" />
          <path d="M130,436 L130,496 M100,466 L160,466" />
        </g>
        <Seal x={320} y={590} r={48} t={0.45} text="RF" color="#f6e7c8" bg="#9c2b24" rot={-8} />
      </g>
    </svg>
    {/* invitation card rising out of the envelope */}
    <div style={{ position: "absolute", left: 470, top: 58, width: 620, height: 604, background: "#f5ead1", border: `3px solid ${INK}`, boxShadow: "10px 14px 26px rgba(0,0,0,0.5)", transform: `translateY(${(1 - rise) * 160}px) rotate(${-5 + rise * 3.4}deg)`, opacity: Math.min(1, rise * 3) }}>
      <div style={{ position: "absolute", left: 16, top: 16, right: 16, bottom: 16, border: "1.5px solid rgba(42,33,24,0.55)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 42, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 24, letterSpacing: "0.28em", color: INK }}>RÉPUBLIQUE FRANÇAISE</div>
      <svg width={620} height={44} style={{ position: "absolute", left: 0, top: 86 }}>
        <line x1={90} y1={22} x2={280} y2={22} stroke={INK} strokeWidth={2} /><line x1={340} y1={22} x2={530} y2={22} stroke={INK} strokeWidth={2} />
        <polygon points="310,10 322,22 310,34 298,22" fill="none" stroke={INK} strokeWidth={2} />
      </svg>
      <div style={{ position: "absolute", left: 40, right: 40, top: 148, textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontSize: 33, lineHeight: 1.52, color: INK }}>
        Le Ministère des Postes<br />et Télégraphes<br />a l'honneur de vous convier<br />à une vente privée.
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 500, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 17, letterSpacing: "0.3em", color: "rgba(42,33,24,0.75)" }}>PARIS · 1925</div>
      <svg width={620} height={40} style={{ position: "absolute", left: 0, top: 534 }}>
        <line x1={170} y1={20} x2={450} y2={20} stroke="rgba(42,33,24,0.5)" strokeWidth={2} />
      </svg>
    </div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={48} y={230} text={E.L_priv.text} t={E.L_priv.t} cps={E.L_priv.cps} size={44} red />
      <SvgTape x={48} y={300} text={E.L_inv.text} t={E.L_inv.t} cps={E.L_inv.cps} size={44} />
      <SvgTape x={48} y={372} text={E.L_gov.text} t={E.L_gov.t} cps={E.L_gov.cps} size={21} />
    </svg>
    <Stamp text="VENTE PRIVÉE" t={1.0} x={250} y={112} rot={-9} size={48} />
  </PaperCard>;
};

// ============================================================ 2 · LETTERHEAD - the message is extraordinary
export const Letterhead: React.FC = () => {
  const W = R.LHEAD.w, H = R.LHEAD.h;
  return <PaperCard x={R.LHEAD.x} y={R.LHEAD.y} w={W} h={H} rot={1.6} t0={4.12} from={[120, -120, 6]}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 52, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 46, letterSpacing: "0.1em", color: INK }}>RÉPUBLIQUE FRANÇAISE</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 114, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 17, letterSpacing: "0.26em", color: "rgba(42,33,24,0.75)" }}>MINISTÈRE DES POSTES ET TÉLÉGRAPHES</div>
    <div style={{ position: "absolute", left: 64, right: 64, top: 156, height: 3, background: "rgba(42,33,24,0.65)" }} />
    <div style={{ position: "absolute", left: 72, top: 186, fontFamily: MONO, fontSize: 20, color: INK }}>Paris · 1925</div>
    <div style={{ position: "absolute", left: 72, top: 224, fontFamily: SERIF, fontStyle: "italic", fontSize: 32, color: INK }}>Monsieur,</div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={64} y={372} text={E.L_extra.text} t={E.L_extra.t} cps={E.L_extra.cps} size={34} red />
      <PenPath d="M70,404 Q380,420 764,398" t={5.55} dur={0.4} width={6} />
      <Seal x={952} y={186} r={74} t={5.35} text="RF" rot={-10} />
      <Bars x={72} y={470} cols={2} rows={2} cw={380} gapX={50} gapY={34} seed="lhead" />
      <text x={72} y={618} fontFamily={SERIF} fontStyle="italic" fontSize={26} fill="rgba(42,33,24,0.8)">Le Directeur Général</text>
    </svg>
    <Stamp text="EXTRAORDINARY" t={5.35} x={770} y={560} rot={-7} size={50} />
  </PaperCard>;
};

// ============================================================ 4 · PURCHASE CERTIFICATE
export const Cert: React.FC = () => {
  const W = R.CERT.w, H = R.CERT.h;
  return <PaperCard x={R.CERT.x} y={R.CERT.y} w={W} h={H} rot={1.4} t0={12.78} from={[140, -120, 7]}>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <rect x={32} y={32} width={W - 64} height={H - 64} fill="none" stroke={INK} strokeWidth={4} />
      <rect x={46} y={46} width={W - 92} height={H - 92} fill="none" stroke={INK} strokeWidth={1.4} />
      <Corner x={62} y={62} /><Corner x={W - 62} y={62} sx={-1} /><Corner x={62} y={H - 62} sy={-1} /><Corner x={W - 62} y={H - 62} sx={-1} sy={-1} />
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 78, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 46, letterSpacing: "0.14em", color: INK }}>CERTIFICAT DE VENTE</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 142, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 16, letterSpacing: "0.3em", color: "rgba(42,33,24,0.75)" }}>VENTE PRIVÉE · TOUR EIFFEL</div>
    <div style={{ position: "absolute", left: 80, right: 80, top: 180, height: 2.5, background: "rgba(42,33,24,0.6)" }} />
    <div style={{ position: "absolute", left: 110, top: 208, fontFamily: SERIF, fontWeight: 700, fontSize: 46, color: INK }}>La Tour Eiffel</div>
    <div style={{ position: "absolute", left: 112, top: 280, fontFamily: MONO, fontWeight: 700, fontSize: 21, letterSpacing: "0.14em", color: "rgba(42,33,24,0.8)" }}>PARIS · 324 MÈTRES</div>
    <div style={{ position: "absolute", left: 112, top: 316, fontFamily: MONO, fontWeight: 700, fontSize: 21, letterSpacing: "0.14em", color: "rgba(42,33,24,0.8)" }}>7 300 TONNES DE FER</div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={356} y={452} text={E.L_bid.text} t={E.L_bid.t} cps={E.L_bid.cps} size={44} red />
      <PenPath d="M120,700 C150,660 170,700 196,676 C216,656 232,690 262,668 C280,654 292,676 314,664" t={13.65} dur={0.5} width={5} color={INK} />
      <PenPath d="M108,726 Q220,740 352,722" t={14.12} dur={0.28} width={4} color={INK} />
      <Seal x={922} y={214} r={62} t={14.15} text="RF" rot={9} />
      <text x={120} y={752} fontFamily={MONO} fontWeight={700} fontSize={15} letterSpacing="0.24em" fill="rgba(42,33,24,0.65)">L'ACHETEUR</text>
    </svg>
    <Stamp text="YOURS?" t={14.6} x={768} y={652} rot={-9} size={72} />
  </PaperCard>;
};

// ============================================================ 5 · NEWSPAPER FRONT PAGE
const eiffelMini = (sc = 1) => {
  const X = (v: number) => +(v * sc).toFixed(1), Y = (v: number) => +(v * sc).toFixed(1);
  return `M${X(-78)},0 L${X(-52)},0 L${X(-34)},${Y(-98)} L${X(-44)},${Y(-98)} L${X(-28)},${Y(-205)} L${X(-36)},${Y(-205)} L${X(-16)},${Y(-292)} L${X(-7)},${Y(-340)} L0,${Y(-356)} L${X(7)},${Y(-340)} L${X(16)},${Y(-292)} L${X(36)},${Y(-205)} L${X(28)},${Y(-205)} L${X(44)},${Y(-98)} L${X(34)},${Y(-98)} L${X(52)},0 L${X(78)},0 L${X(44)},${Y(10)} L${X(-44)},${Y(10)} Z`;
};
export const News: React.FC = () => {
  const { s } = useSec();
  const W = R.NEWS.w, H = R.NEWS.h;
  const circ = interpolate(s, [16.42, 16.8], [0, 1], clamp);
  return <PaperCard x={R.NEWS.x} y={R.NEWS.y} w={W} h={H} rot={-1.6} t0={15.2} from={[140, 40, -7]}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 32, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 14, letterSpacing: "0.3em", color: "rgba(42,33,24,0.7)" }}>ÉDITION SPÉCIALE · PARIS · 1925</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 54, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 74, letterSpacing: "0.06em", color: INK, lineHeight: 1 }}>LE JOURNAL</div>
    <div style={{ position: "absolute", left: 48, right: 48, top: 142, height: 4, background: INK }} />
    <div style={{ position: "absolute", left: 48, right: 48, top: 150, height: 1.5, background: INK }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 80, letterSpacing: "0.02em", color: INK, lineHeight: 1 }}>LA TOUR EIFFEL</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 272, textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontSize: 38, color: INK }}>vendue pour ferraille ?</div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <defs>
        <pattern id="lnewsdots" width={7} height={7} patternUnits="userSpaceOnUse"><circle cx={3.5} cy={3.5} r={1.5} fill="rgba(238,226,200,0.34)" /></pattern>
      </defs>
      <line x1={48} y1={350} x2={W - 48} y2={350} stroke={INK} strokeWidth={2.5} />
      <PenPath d="M150,252 Q520,270 900,248" t={16.25} dur={0.35} width={7} />
      {circ > 0 ? <path d={wobblyEllipse(618, 318, 112, 30, 4)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - circ} fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" /> : null}
      <g transform="translate(250,836)">
        <path d={eiffelMini(1.02)} fill={INK} opacity={0.9} />
        <path d={eiffelMini(1.02)} fill="url(#lnewsdots)" />
        <path d="M-40,0 Q0,-74 40,0" fill="none" stroke="#e6d8b8" strokeWidth={12} />
        <line x1={0} y1={-363} x2={0} y2={-402} stroke={INK} strokeWidth={4} />
      </g>
      <Bars x={64} y={388} cols={1} rows={12} cw={122} gapY={32} seed="newsL" />
      <Bars x={446} y={388} cols={3} rows={12} cw={128} gapX={32} gapY={32} seed="newsR" />
      <line x1={48} y1={836} x2={W - 48} y2={836} stroke={INK} strokeWidth={2} />
      <SvgTape x={64} y={904} text={E.L_rid.text} t={E.L_rid.t} cps={E.L_rid.cps} size={44} red />
    </svg>
    <Stamp text="RIDICULOUS?" t={15.74} x={700} y={690} rot={-7} size={58} />
  </PaperCard>;
};

// ============================================================ 6 · 1925 PASSPORT / DATELINE
export const Year1925: React.FC = () => {
  const { s } = useSec();
  const W = R.Y1925.w, H = R.Y1925.h;
  const st = interpolate(s, [17.45, 17.68], [1.6, 1], { ...clamp, easing: EZ.out });
  const op = interpolate(s, [17.45, 17.54], [0, 0.9], clamp);
  return <PaperCard x={R.Y1925.x} y={R.Y1925.y} w={W} h={H} rot={2.0} t0={16.85} from={[100, -130, 8]}>
    <svg width={W} height={H} style={{ position: "absolute", opacity: 0.35 }}>
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={40} y1={60 + i * 58} x2={W - 40} y2={60 + i * 58} stroke="rgba(42,33,24,0.35)" strokeWidth={1.4} />)}
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 136, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 272, lineHeight: 0.9, letterSpacing: "0.03em", color: INK }}>1925</div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={64} y={86} text={E.L_but.text} t={E.L_but.t} cps={E.L_but.cps} size={28} />
      <PenPath d="M120,420 Q525,446 930,416" t={17.9} dur={0.45} width={9} />
      <SvgTape x={64} y={488} text={E.L_year2.text} t={E.L_year2.t} cps={E.L_year2.cps} size={34} />
      <g transform={`translate(842,600) rotate(-12) scale(${st})`} opacity={op} fill="none" stroke={RED}>
        <circle r={86} strokeWidth={7} /><circle r={70} strokeWidth={2.6} />
        <g fill={RED} stroke="none" textAnchor="middle" fontFamily={MONO} fontWeight={700}>
          <text y={-24} fontSize={21} letterSpacing="0.22em">PARIS</text>
          <text y={14} fontSize={38}>1925</text>
          <text y={42} fontSize={13} letterSpacing="0.3em">ENTRÉE</text>
        </g>
      </g>
    </svg>
  </PaperCard>;
};

// ============================================================ 7 · LUSTIG CASE FILE
export const CaseFile: React.FC = () => {
  const { s } = useSec();
  const W = R.CASE.w, H = R.CASE.h;
  const circ = interpolate(s, [20.9, 21.3], [0, 1], clamp);
  return <PaperCard x={R.CASE.x} y={R.CASE.y} w={W} h={H} rot={1.6} t0={18.62} from={[100, -140, 7]}>
    <div style={{ position: "absolute", left: 44, top: 44, width: 260, height: 320, background: "rgba(60,52,42,0.10)", border: "2px solid rgba(42,33,24,0.55)", boxShadow: "inset 0 0 30px rgba(60,40,20,0.25)", overflow: "hidden" }}>
      <svg width={260} height={320} style={{ position: "absolute" }}>
        <defs>
          <Hatch id="caseH" color="rgba(42,33,24,0.24)" gap={10} w={2} />
          <clipPath id="caseClip"><rect x={0} y={0} width={260} height={320} /></clipPath>
        </defs>
        <rect width={260} height={320} fill="url(#caseH)" />
        <g clipPath="url(#caseClip)"><SilHat x={130} y={196} sc={0.56} /></g>
        <line x1={8} y1={8} x2={252} y2={312} stroke="rgba(42,33,24,0.28)" strokeWidth={2} />
        <line x1={252} y1={8} x2={8} y2={312} stroke="rgba(42,33,24,0.28)" strokeWidth={2} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 16, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 12, letterSpacing: "0.16em", color: "rgba(42,33,24,0.78)" }}>SILHOUETTE · NO PHOTO</div>
    </div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={336} y={72} text={E.L_case.text} t={E.L_case.t} cps={E.L_case.cps} size={24} />
      <SvgTape x={336} y={162} text={E.L_name.text} t={E.L_name.t} cps={E.L_name.cps} size={52} />
      <SvgTape x={336} y={236} text={E.L_role.text} t={E.L_role.t} cps={E.L_role.cps} size={20} />
      <SvgTape x={336} y={298} text={E.L_conv.text} t={E.L_conv.t} cps={E.L_conv.cps} size={19} />
      <PenPath d="M336,192 Q566,206 868,188" t={20.42} dur={0.4} width={6} />
      {circ > 0 ? <path d={wobblyEllipse(600, 160, 286, 48, 5)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - circ} fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" /> : null}
      <line x1={336} y1={334} x2={1090} y2={334} stroke="rgba(42,33,24,0.45)" strokeWidth={2} />
      <g fontFamily={MONO} fontWeight={700} fontSize={18} letterSpacing="0.12em" fill="rgba(42,33,24,0.78)">
        <text x={336} y={380}>BORN: HOSTAU, BOHEMIA · 1890</text>
        <text x={336} y={420}>ALIAS: 'COUNT' LUSTIG</text>
        <text x={336} y={460}>METHOD: FORGED OFFICIAL PAPERS</text>
      </g>
      <Bars x={336} y={500} cols={2} rows={3} cw={300} gapX={50} gapY={34} seed="caseb" />
    </svg>
    <Stamp text="CON MAN" t={21.95} x={720} y={700} rot={-10} size={66} />
  </PaperCard>;
};

// ============================================================ 8 · FORGED MINISTÈRE LETTER
export const Forged: React.FC = () => {
  const { s } = useSec();
  const W = R.FORGED.w, H = R.FORGED.h;
  const st = interpolate(s, [24.82, 25.05], [1.6, 1], { ...clamp, easing: EZ.out });
  const op = interpolate(s, [24.82, 24.9], [0, 0.9], clamp);
  return <PaperCard x={R.FORGED.x} y={R.FORGED.y} w={W} h={H} rot={-1.8} t0={22.95} from={[140, -120, -7]}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 56, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 44, letterSpacing: "0.1em", color: INK }}>RÉPUBLIQUE FRANÇAISE</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 116, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 17, letterSpacing: "0.26em", color: "rgba(42,33,24,0.75)" }}>MINISTÈRE DES POSTES ET TÉLÉGRAPHES</div>
    <div style={{ position: "absolute", left: 72, right: 72, top: 158, height: 3, background: "rgba(42,33,24,0.65)" }} />
    <div style={{ position: "absolute", left: 80, top: 188, fontFamily: MONO, fontSize: 20, color: INK }}>Paris · 1925</div>
    <div style={{ position: "absolute", left: 80, top: 224, fontFamily: SERIF, fontStyle: "italic", fontSize: 32, color: INK }}>Monsieur,</div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={80} y={330} text={E.L_let1.text} t={E.L_let1.t} cps={E.L_let1.cps} size={26} />
      <SvgTape x={80} y={390} text={E.L_let2.text} t={E.L_let2.t} cps={E.L_let2.cps} size={26} />
      <Bars x={80} y={452} cols={2} rows={2} cw={390} gapX={60} gapY={34} seed="forgedb" />
      <PenPath d="M780,700 C812,660 830,700 854,676 C874,656 890,690 920,668 C938,654 950,678 972,666" t={24.38} dur={0.5} width={5} color={INK} />
      <text x={770} y={756} fontFamily={SERIF} fontStyle="italic" fontSize={25} fill="rgba(42,33,24,0.82)">Le Directeur Général</text>
      <g transform={`translate(1006,236) rotate(-12) scale(${st})`} opacity={op} fill="none" stroke={RED}>
        <circle r={90} strokeWidth={7} /><circle r={76} strokeWidth={2.6} />
        <g fill={RED} stroke="none" textAnchor="middle" fontFamily={MONO} fontWeight={700}>
          <text y={-42} fontSize={13} letterSpacing="0.24em">RÉPUBLIQUE</text>
          <text y={-14} fontSize={17} letterSpacing="0.14em">MINISTÈRE</text>
          <text y={16} fontSize={28} letterSpacing="0.1em">POSTES</text>
          <text y={40} fontSize={13} letterSpacing="0.16em">TÉLÉGRAPHES</text>
        </g>
      </g>
    </svg>
    <Stamp text="FORGED" t={24.82} x={890} y={606} rot={-14} size={76} />
  </PaperCard>;
};

// ============================================================ 9 · THE HUMAN FACTOR
export const Factor: React.FC = () => {
  const { s } = useSec();
  const W = R.FACTOR.w, H = R.FACTOR.h;
  const circ = interpolate(s, [26.9, 27.3], [0, 1], clamp);
  return <PaperCard x={R.FACTOR.x} y={R.FACTOR.y} w={W} h={H} rot={1.5} t0={25.78} from={[100, -130, 7]}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 296, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 82, letterSpacing: "0.02em", color: INK, whiteSpace: "nowrap" }}>THE HUMAN FACTOR</div>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={64} y={118} text={E.L_under.text} t={E.L_under.t} cps={E.L_under.cps} size={34} red />
      <SvgTape x={64} y={192} text={E.L_over.text} t={E.L_over.t} cps={E.L_over.cps} size={26} />
      {circ > 0 ? <path d={wobblyEllipse(518, 348, 132, 52, 6)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - circ} fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" /> : null}
      <PenPath d="M150,520 Q420,534 760,516" t={26.95} dur={0.35} width={5} color={INK} />
      <PenPath d="M150,572 Q380,586 690,568" t={27.3} dur={0.3} width={5} color={INK} />
      <PenPath d="M150,624 Q330,636 560,620" t={27.55} dur={0.3} width={5} color={INK} />
      <text x={150} y={690} fontFamily={MONO} fontWeight={700} fontSize={17} letterSpacing="0.24em" fill="rgba(42,33,24,0.62)">LOGIC IS ONLY THE SURFACE</text>
    </svg>
  </PaperCard>;
};

// ============================================================ 10 · BALANCE SCALE (logic vs emotion)
export const Balance: React.FC = () => {
  const { s } = useSec();
  const W = R.BALANCE.w, H = R.BALANCE.h;
  const a = interpolate(s, [29.7, 30.75], [0, 13], { ...clamp, easing: EZ.io });
  const rad = (a * Math.PI) / 180;
  const px = 575, py = 268, half = 340;
  const lx = px - half * Math.cos(rad), ly = py - half * Math.sin(rad);
  const rx = px + half * Math.cos(rad), ry = py + half * Math.sin(rad);
  const pLy = ly + 124, pRy = ry + 124;
  const pL = interpolate(s, [29.25, 29.6], [0, 1], { ...clamp, easing: EZ.out });
  const pR = interpolate(s, [29.65, 30.0], [0, 1], { ...clamp, easing: EZ.out });
  const blocksL = [0, 1], blocksR = [0, 1, 2];
  return <PaperCard x={R.BALANCE.x} y={R.BALANCE.y} w={W} h={H} rot={-1.4} t0={28.45} from={[-120, -120, -7]}>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <SvgTape x={60} y={86} text={E.L_driven.text} t={E.L_driven.t} cps={E.L_driven.cps} size={26} />
      {/* post + base */}
      <rect x={px - 13} y={py - 8} width={26} height={96} fill="#3a2e24" />
      <rect x={px - 105} y={332} width={210} height={22} rx={8} fill="#3a2e24" />
      <line x1={px} y1={py} x2={lx} y2={ly} stroke="#3a2e24" strokeWidth={14} strokeLinecap="round" />
      <line x1={px} y1={py} x2={rx} y2={ry} stroke="#3a2e24" strokeWidth={14} strokeLinecap="round" />
      <circle cx={lx} cy={ly} r={10} fill="#3a2e24" /><circle cx={rx} cy={ry} r={10} fill="#3a2e24" /><circle cx={px} cy={py} r={17} fill="#c9a35a" stroke={INK} strokeWidth={4} />
      {/* pans + chains */}
      {[[lx, ly, pLy], [rx, ry, pRy]].map(([ex, ey, pY], i) => <g key={i} fill="none" stroke={INK} strokeWidth={2.6}>
        <line x1={ex} y1={ey} x2={ex - 78} y2={pY} /><line x1={ex} y1={ey} x2={ex + 78} y2={pY} />
      </g>)}
      <ellipse cx={lx} cy={pLy} rx={88} ry={16} fill="#c6b28a" stroke={INK} strokeWidth={4} />
      <ellipse cx={rx} cy={pRy} rx={88} ry={16} fill="#c6b28a" stroke={INK} strokeWidth={4} />
      {/* weights drop */}
      {blocksL.map((i) => pL > 0 ? <rect key={`l${i}`} x={lx - 42} y={pLy - 22 - i * 23 - (1 - pL) * 170} width={84} height={22} rx={3} fill="#8b8378" stroke={INK} strokeWidth={3} opacity={Math.min(1, pL * 2)} /> : null)}
      {blocksR.map((i) => pR > 0 ? <rect key={`r${i}`} x={rx - 42} y={pRy - 22 - i * 23 - (1 - pR) * 170} width={84} height={22} rx={3} fill={i === 1 ? "#c9a35a" : RED} stroke={INK} strokeWidth={3} opacity={Math.min(1, pR * 2)} /> : null)}
      <g fontFamily={MONO} fontWeight={700} fontSize={27} textAnchor="middle">
        <text x={lx} y={pLy + 58} fill="rgba(42,33,24,0.72)">LOGIC</text>
        <text x={rx} y={pRy + 58} fill={RED}>EMOTION</text>
      </g>
      <Arrow a={[lx + 30, pLy + 104]} c={[px, pLy + 220]} b={[rx - 40, pRy + 100]} t={30.25} dur={0.45} width={9} />
      <text x={W - 64} y={86} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={17} letterSpacing="0.26em" fill="rgba(42,33,24,0.6)">WHAT TIPS THE SCALE?</text>
    </svg>
    <Stamp text="EMOTION WINS" t={30.85} x={575} y={716} rot={-5} size={56} />
  </PaperCard>;
};

// ============================================================ 11 · THREE FORCE CARDS (fan)
const pinTop = (W: number) => W / 2;
export const Force1: React.FC = () => {
  const W = R.F1.w, H = R.F1.h;
  return <PaperCard x={R.F1.x} y={R.F1.y} w={W} h={H} rot={-1.6} t0={31.95} from={[-90, -150, -8]}>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <PinDot x={pinTop(W)} y={42} t={32.01} size={14} />
      <SvgTape x={64} y={146} text={E.L_amb.text} t={E.L_amb.t} cps={E.L_amb.cps} size={84} red />
      <path d="M120,548 L310,342 L410,440 L500,362 L780,548 Z" fill="rgba(60,48,34,0.14)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <line x1={310} y1={342} x2={310} y2={262} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <polygon points="312,266 398,290 312,314" fill={RED} stroke={INK} strokeWidth={3} />
      <line x1={64} y1={588} x2={W - 64} y2={588} stroke="rgba(42,33,24,0.35)" strokeWidth={2} />
      <text x={64} y={634} fontFamily={MONO} fontWeight={700} fontSize={21} letterSpacing="0.22em" fill="rgba(42,33,24,0.78)">THE WILL TO RISE</text>
    </svg>
  </PaperCard>;
};
export const Force2: React.FC = () => {
  const W = R.F2.w, H = R.F2.h;
  return <PaperCard x={R.F2.x} y={R.F2.y} w={W} h={H} rot={1.8} t0={33.0} from={[0, -160, 7]}>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <PinDot x={pinTop(W)} y={42} t={33.06} size={14} />
      <SvgTape x={64} y={146} text={E.L_insec.text} t={E.L_insec.t} cps={E.L_insec.cps} size={72} />
      <path d="M450,268 L640,328 L640,428 Q640,538 450,594 Q260,538 260,428 L260,328 Z" fill="rgba(60,48,34,0.13)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M472,292 L432,382 L482,426 L442,506 L470,560" fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      <line x1={64} y1={588} x2={W - 64} y2={588} stroke="rgba(42,33,24,0.35)" strokeWidth={2} />
      <text x={64} y={634} fontFamily={MONO} fontWeight={700} fontSize={21} letterSpacing="0.22em" fill="rgba(42,33,24,0.78)">THE FEAR OF BEING SMALL</text>
    </svg>
  </PaperCard>;
};
export const Force3: React.FC = () => {
  const W = R.F3.w, H = R.F3.h;
  return <PaperCard x={R.F3.x} y={R.F3.y} w={W} h={H} rot={-1.4} t0={34.4} from={[90, -150, -8]}>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <PinDot x={pinTop(W)} y={42} t={34.46} size={14} />
      <SvgTape x={64} y={146} text={E.L_desire.text} t={E.L_desire.t} cps={E.L_desire.cps} size={34} />
      <path d="M280,492 L300,356 L380,446 L450,336 L520,446 L600,356 L620,492 Z" fill="rgba(60,48,34,0.14)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={280} y={492} width={340} height={36} fill="rgba(60,48,34,0.14)" stroke={INK} strokeWidth={6} />
      <circle cx={300} cy={378} r={12} fill={RED} /><circle cx={450} cy={362} r={14} fill={RED} /><circle cx={600} cy={378} r={12} fill={RED} />
      <circle cx={352} cy={510} r={7} fill={INK} opacity={0.65} /><circle cx={450} cy={510} r={7} fill={INK} opacity={0.65} /><circle cx={548} cy={510} r={7} fill={INK} opacity={0.65} />
      <line x1={64} y1={588} x2={W - 64} y2={588} stroke="rgba(42,33,24,0.35)" strokeWidth={2} />
      <text x={64} y={634} fontFamily={MONO} fontWeight={700} fontSize={21} letterSpacing="0.22em" fill="rgba(42,33,24,0.78)">THE NEED TO BE SEEN</text>
    </svg>
  </PaperCard>;
};

// ============================================================ 12 · CHESSBOARD (the knight takes the pawn)
export const Chess: React.FC = () => {
  const { s } = useSec();
  const W = R.CHESS.w, H = R.CHESS.h;
  const BX = 96, BY = 176, C = 84;
  const sx = BX + 3.5 * C, sy = BY + 5.5 * C, tx = BX + 5.5 * C, ty = BY + 3.5 * C;
  const u = interpolate(s, [37.55, 38.35], [0, 1], { ...clamp, easing: EZ.io });
  const kx = u < 0.5 ? sx : sx + (u - 0.5) * 2 * (tx - sx);
  const ky = u < 0.5 ? sy - (u / 0.5) * (sy - ty) : ty;
  const lift = Math.sin(u * Math.PI) * 30;
  const taken = u >= 0.995;
  const cells = Array.from({ length: 64 }, (_, i) => { const c = i % 8, r = Math.floor(i / 8); return { x: BX + c * C, y: BY + r * C, dark: (c + r) % 2 === 1, i }; });
  return <PaperCard x={R.CHESS.x} y={R.CHESS.y} w={W} h={H} rot={1.2} t0={37.1} from={[120, -140, 7]}>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <defs>
        <Hatch id="chessH" color="rgba(30,20,14,0.3)" gap={9} w={1.6} />
        <clipPath id="chessClip"><rect x={BX} y={BY} width={8 * C} height={8 * C} /></clipPath>
      </defs>
      <SvgTape x={64} y={96} text={E.L_use.text} t={E.L_use.t} cps={E.L_use.cps} size={30} />
      <SvgTape x={600} y={96} text={E.L_people.text} t={E.L_people.t} cps={E.L_people.cps} size={30} red />
      <rect x={BX - 12} y={BY - 12} width={8 * C + 24} height={8 * C + 24} fill="#3a2a20" stroke={INK} strokeWidth={4} />
      {cells.map((q) => <g key={q.i}>
        <rect x={q.x} y={q.y} width={C} height={C} fill={q.dark ? "#6f4d3a" : "#e7d8b6"} />
        {q.dark ? <rect x={q.x} y={q.y} width={C} height={C} fill="url(#chessH)" /> : null}
      </g>)}
      <g clipPath="url(#chessClip)">
        <Pawn x={BX + 1.5 * C} y={BY + 5.5 * C} sc={1.25} fill="#e7d8b6" stroke={INK} />
        <Pawn x={BX + 4.5 * C} y={BY + 5.5 * C} sc={1.25} fill="#e7d8b6" stroke={INK} />
        <Pawn x={BX + 1.5 * C} y={BY + 2.5 * C} sc={1.25} fill="#2b211b" stroke="#140e0b" />
        <Pawn x={BX + 6.5 * C} y={BY + 2.5 * C} sc={1.25} fill="#2b211b" stroke="#140e0b" />
        {!taken ? <Pawn x={tx} y={ty} sc={1.25} fill="#2b211b" stroke="#140e0b" /> : <g transform={`translate(${tx + 22},${ty + 16}) rotate(74)`}><Pawn x={0} y={0} sc={1.25} fill="#2b211b" stroke="#140e0b" /></g>}
        <Knight x={kx} y={ky - lift} sc={1.85} />
      </g>
      <Arrow a={[sx, sy + 10]} c={[sx - 20, ty - 70]} b={[tx - 30, ty - 20]} t={38.35} dur={0.45} width={9} />
      <text x={BX} y={884} fontFamily={MONO} fontWeight={700} fontSize={17} letterSpacing="0.22em" fill="rgba(42,33,24,0.65)">THE HUMAN PIECE · TAKEN</text>
    </svg>
    <Stamp text="CHECKMATE" t={39.2} x={806} y={650} rot={-9} size={56} />
  </PaperCard>;
};
