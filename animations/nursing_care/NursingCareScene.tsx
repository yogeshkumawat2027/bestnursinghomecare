import type { CSSProperties } from "react";
import s from "./NursingCareScene.module.css";

const d = (n: number) => ({ "--d": `${n}s` }) as CSSProperties;

export default function NursingCareScene() {
  return (
    <svg className={s.scene} viewBox="0 0 624 412" role="img"
      aria-label="A nurse helping an older man stand up from a sofa at home, with a wheelchair beside them">
      {/* Window and bookshelf */}
      <g className={s.fade} style={d(0)}>
        <rect x="450" width="174" height="190" fill="#D5ECF7" />
        <path d="M450 0v190h174M535 0v190" fill="none" stroke="#fff" strokeWidth="9" />
        <path d="M172 0v330M322 8v322M172 100h150M172 165h150M172 230h150" stroke="#34393F" strokeWidth="5" />
        <path d="M187 95V55M197 95V62M208 95l8-36" stroke="#E2A33B" strokeWidth="8" />
        <path d="M250 94h38M252 85h32" stroke="#6C9BB5" strokeWidth="8" />
        <path d="M195 160h35v-22h-35ZM262 225h30v-28h-30Z" fill="#46505A" />
      </g>

      {/* Yellow armchair and dark sofa */}
      <g className={s.rise} style={d(0.2)}>
        <path d="M-10 220h55q22 0 22 25v35h15v80H-10Z" fill="#F4C534" />
        <path d="M10 360v30M65 360v30" stroke="#8A5A3C" strokeWidth="6" />
        <rect x="370" y="235" width="245" height="95" rx="20" fill="#34393F" />
        <rect x="340" y="300" width="284" height="60" rx="12" fill="#41474E" />
        <path d="M355 360v30M605 360v30" stroke="#1F2327" strokeWidth="7" />
        <path d="M520 235l60-18 14 68-62 14Z" fill="#23272B" />
      </g>

      {/* Wheelchair */}
      <g className={s.fromLeft} style={d(0.7)} fill="none" stroke="#24282D" strokeWidth="7" strokeLinecap="round">
        <path d="M58 200l22-6 34 100h80l28 72M90 228h80M115 294l-15 30M170 290l-6 80M215 366h28" />
        <path d="M95 215l22 70h68" strokeWidth="18" />
        <circle cx="166" cy="380" r="15" />
        <g className={s.wheel}>
          <circle cx="102" cy="325" r="62" />
          <circle cx="102" cy="325" r="51" stroke="#9AA5AD" strokeWidth="4" />
          <path d="M102 274v102M51 325h102M66 289l72 72M138 289l-72 72" stroke="#9AA5AD" strokeWidth="2" />
          <circle cx="102" cy="325" r="7" fill="#9AA5AD" />
        </g>
      </g>

      {/* Nurse */}
      <g className={s.drop} style={d(1.3)}>
        <path d="M262 205l-2 175M290 205l12 90 3 85" fill="none" stroke="#4C9FD0" strokeWidth="27" strokeLinecap="round" />
        <path d="M250 388h22M298 388h24" stroke="#2F4F75" strokeWidth="11" strokeLinecap="round" />
        <path d="M248 212l38-90q18-24 45-8t12 40l-38 66Z" fill="#5AB0DF" />
        <circle cx="348" cy="88" r="27" fill="#E9B48F" />
        <path d="M321 122q-13-62 29-63 33 4 26 35-22-4-32-20-2 30-23 48Z" fill="#7A4A2B" />
        <path d="M353 90h.1M367 93h.1" stroke="#3B2A26" strokeWidth="4" strokeLinecap="round" />
        <path d="M350 102q7 8 15 2" fill="none" stroke="#3B2A26" strokeWidth="2" />
        <path d="M322 122q-4 35 16 48M344 128l2 32" fill="none" stroke="#33383D" strokeWidth="3" />
        <circle cx="346" cy="165" r="6" fill="#B9C2C9" />
      </g>

      {/* Patient legs stay on the floor */}
      <g className={s.fromRight} style={d(1)}>
        <path d="M460 295H392l-4 85M475 305l-55 8v72" fill="none" stroke="#DCC7A1" strokeWidth="29" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M367 390h24M399 396h24" stroke="#C9CDD2" strokeWidth="12" strokeLinecap="round" />
      </g>

      {/* Upper body and both helping arms move together */}
      <g className={s.fromRight} style={d(1)}>
        <g className={s.assist}>
          <path d="M425 295l-8-95q8-38 40-34t35 45l-5 85Z" fill="#A9C4E2" />
          <path d="M438 180l8 110h35l-4-105-15 35Z" fill="#E7DCC3" />
          <circle cx="430" cy="140" r="26" fill="#D99F7C" />
          <path d="M416 119q28-18 42 12 5 22-8 32-2-20-14-24-6-14-20-20Z" fill="#ECECEC" />
          <path d="M416 138h.1M408 153q6 5 12 1" fill="none" stroke="#4A332B" strokeWidth="3" strokeLinecap="round" />
          <path d="M440 190l-35 28-45-26" fill="none" stroke="#98B7DA" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M315 135l5 55 40 2" fill="none" stroke="#E9B48F" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="360" cy="192" r="10" fill="#D99F7C" />
        </g>
      </g>

      {/* Care badge */}
      <g transform="translate(560 70)">
        <g className={s.fade} style={d(2.4)}>
          <circle className={s.ring} r="28" fill="#2A9D95" />
          <circle r="28" fill="#fff" />
          <path className={s.beat} d="M0 14C-30-6-14-25 0-10 14-25 30-6 0 14Z" fill="#2A9D95" />
        </g>
      </g>
    </svg>
  );
}
