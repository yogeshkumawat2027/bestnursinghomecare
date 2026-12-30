import type { CSSProperties } from "react";
import s from "./DiagnosticsScene.module.css";

const d = (n: number) => ({ animationDelay: `${n}s` }) as CSSProperties;

export default function DiagnosticsScene() {
  return (
    <svg className={s.scene} viewBox="0 0 624 412" role="img"
      aria-label="A technician checking a patient's blood pressure at home, with sample tubes, an ECG screen and a test report">
      {/* ECG screen */}
      <rect x="30" y="30" width="190" height="90" rx="12" fill="#082A36" stroke="#16485A" strokeWidth="6" />
      <path className={s.ecg} pathLength={100} d="M40 78h45l9-12 9 12h13l11-34 14 55 11-21h25l10-11 10 11h15" fill="none" stroke="#5CF2A6" strokeWidth="3" strokeLinejoin="round" />

      {/* Report with ticks */}
      <rect x="465" y="28" width="130" height="135" rx="12" fill="#fff" stroke="#C5D3E8" strokeWidth="3" />
      {[62, 95, 128].map((y, i) => (
        <g key={y}>
          <path d={`M513 ${y}h62`} stroke="#C5D3E8" strokeWidth="7" strokeLinecap="round" />
          <path className={s.tick} style={d(i * 0.8)} pathLength={100} d={`M482 ${y}l8 8 14-17`} fill="none" stroke="#2A9D95" strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}

      {/* Patient on chair */}
      <path d="M70 185v190M70 300h115M175 300v75" fill="none" stroke="#8A5A3C" strokeWidth="11" strokeLinecap="round" />
      <path d="M120 285h75l8 90" fill="none" stroke="#545968" strokeWidth="28" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M87 290l5-92q8-35 38-32t30 40l-5 84Z" fill="#C99BB8" />
      <circle cx="130" cy="138" r="28" fill="#D99F7C" />
      <path d="M102 145q-8-45 30-42t28 26q-28 0-40-15-2 18-18 31Z" fill="#E4E4E8" />
      <circle cx="102" cy="125" r="13" fill="#E4E4E8" />
      <path d="M135 139h.1M150 139h.1" stroke="#4A332B" strokeWidth="4" strokeLinecap="round" />
      <path d="M137 152q7 6 13 0" fill="none" stroke="#4A332B" strokeWidth="2.5" />

      {/* Table, arm and BP monitor */}
      <path d="M190 275h240M215 280v95M405 280v95" stroke="#A9744F" strokeWidth="12" strokeLinecap="round" />
      <path d="M128 200l20 55 105 7" fill="none" stroke="#D99F7C" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
      <rect className={s.cuff} x="140" y="225" width="32" height="38" rx="8" fill="#3E6FA8" />
      <path d="M158 262q20 45 107 -5" fill="none" stroke="#33383D" strokeWidth="3" />
      <rect x="265" y="225" width="62" height="45" rx="8" fill="#fff" stroke="#16485A" strokeWidth="3" />
      <text className={s.blink} x="296" y="253" textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="sans-serif" fill="#16485A">BP ♥</text>

      {/* Sample tubes */}
      {[["#E5767A", 345], ["#8E7BB5", 370], ["#FFC857", 395]].map(([color, x], i) => (
        <g key={x} className={s.bob} style={d(i * 0.3)}>
          <rect x={x as number} y="225" width="15" height="44" rx="7" fill="#fff" stroke="#7D959E" strokeWidth="2" />
          <rect x={(x as number) + 2} y="243" width="11" height="24" rx="5" fill={color as string} />
          <rect x={(x as number) - 1} y="218" width="17" height="10" rx="2" fill="#16485A" />
        </g>
      ))}

      {/* Technician */}
      <g className={s.lean}>
        <path d="M490 285v95M525 285v95" stroke="#16485A" strokeWidth="21" strokeLinecap="round" />
        <path d="M470 298v-95q0-38 37-38t37 38v95Z" fill="#fff" stroke="#C5D3E8" strokeWidth="3" />
        <circle cx="503" cy="137" r="29" fill="#C98D6B" />
        <path d="M474 130q4-35 36-32t25 45q-16-4-20-27-18 12-41 14Z" fill="#2E211E" />
        <path d="M487 139h.1M503 139h.1" stroke="#2E211E" strokeWidth="4" strokeLinecap="round" />
        <path d="M486 152q7 6 14 0" fill="none" stroke="#2E211E" strokeWidth="2" />
        <path d="M480 205l-45 45-105-2" fill="none" stroke="#DCE5F2" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="328" cy="248" r="10" fill="#C98D6B" />
      </g>
    </svg>
  );
}
