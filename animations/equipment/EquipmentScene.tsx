import type { CSSProperties } from "react";
import s from "./EquipmentScene.module.css";

const d = (n: number) => ({ animationDelay: `${n}s` }) as CSSProperties;

export default function EquipmentScene() {
  return (
    <svg className={s.scene} viewBox="0 0 624 412" role="img"
      aria-label="Home medical equipment for rent and sale: hospital bed, wheelchair, oxygen concentrator, walker and a delivery van">
      <path className={s.road} d="M0 378h624" stroke="#9FC5C1" strokeWidth="5" strokeDasharray="30 22" />

      {/* Hospital bed */}
      <g className={s.float} style={d(0)}>
        <path d="M45 90v115M285 115v90" stroke="#A9744F" strokeWidth="14" strokeLinecap="round" />
        <path d="M45 175h240M70 180v25M260 180v25" stroke="#5F7C87" strokeWidth="12" />
        <path d="M55 150h80l40 16h105" fill="none" stroke="#6DB9C3" strokeWidth="18" strokeLinejoin="round" />
        <path d="M120 145v-30h100v30M153 115v30M187 115v30" fill="none" stroke="#8FA8B1" strokeWidth="5" />
        <circle cx="70" cy="210" r="9" fill="#243B44" />
        <circle cx="260" cy="210" r="9" fill="#243B44" />
      </g>

      {/* Wheelchair */}
      <g className={s.float} style={d(-1)} fill="none" stroke="#24282D" strokeWidth="7" strokeLinecap="round">
        <path d="M325 85l18 5 20 85h60l20 35M350 135h55" />
        <path d="M357 100l12 62h45" stroke="#16485A" strokeWidth="14" />
        <circle cx="362" cy="175" r="38" />
        <path d="M362 137v76M324 175h76M335 148l54 54M389 148l-54 54" stroke="#9AA5AD" strokeWidth="2" />
        <circle cx="442" cy="212" r="10" />
      </g>

      {/* Oxygen concentrator */}
      <g className={s.float} style={d(-2)}>
        <rect x="465" y="115" width="58" height="95" rx="11" fill="#fff" stroke="#16485A" strokeWidth="4" />
        <rect x="475" y="127" width="38" height="24" rx="4" fill="#082A36" />
        <circle className={s.blink} cx="494" cy="139" r="5" fill="#5CF2A6" />
        <path d="M477 170h34M477 182h34M477 194h34" stroke="#B5CBD2" strokeWidth="3" />
      </g>

      {/* Walker */}
      <path className={s.float} style={d(-3)} d="M545 213l12-98h40l12 98M557 115v-8h40v8M553 160h48" fill="none" stroke="#7D959E" strokeWidth="7" strokeLinecap="round" />

      {/* Rent and sale tags */}
      {[["RENT", 215, "#1F8A8A", 0], ["SALE", 345, "#E5767A", -1]].map(([label, x, color, delay]) => (
        <g key={label} transform={`translate(${x} 20)`}>
          <g className={s.tag} style={d(delay as number)}>
            <rect width="90" height="36" rx="18" fill={color as string} />
            <text x="45" y="24" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="700" fontFamily="sans-serif">{label}</text>
          </g>
        </g>
      ))}

      {/* Delivery van */}
      <g className={s.van}>
        <rect x="0" y="265" width="120" height="85" rx="10" fill="#fff" />
        <path d="M120 285h35l28 32v33h-63Z" fill="#1F8A8A" />
        <path d="M128 293h24l18 22h-42Z" fill="#BFE3F5" />
        <path d="M60 285v42M39 306h42" stroke="#E5767A" strokeWidth="13" />
        {[35, 150].map((x) => (
          <g key={x} className={s.wheel}>
            <circle cx={x} cy="352" r="19" fill="#243B44" />
            <path d={`M${x - 11} 352h22M${x} 341v22`} stroke="#C9CDD2" strokeWidth="4" />
          </g>
        ))}
      </g>
    </svg>
  );
}
