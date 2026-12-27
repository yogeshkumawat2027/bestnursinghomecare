import type { CSSProperties } from "react";
import s from "./HomeCareScene.module.css";

/** Entrance delay (seconds) for each piece of the home setup */
const d = (n: number) => ({ "--d": `${n}s` }) as CSSProperties;

export default function HomeCareScene() {
  return (
    <svg
      className={s.scene}
      viewBox="0 0 640 460"
      role="img"
      aria-label="A home care room with an adjustable bed, patient monitor, IV drip, oxygen equipment and a nurse"
    >
      <ellipse cx="320" cy="429" rx="238" ry="12" fill="#A9C8C0" opacity=".35" />

      {/* Window and clock */}
      <g className={s.fade} style={d(0)}>
        <rect x="245" y="45" width="150" height="115" rx="8" fill="#BFE0F2" stroke="#fff" strokeWidth="8" />
        <circle className={s.sun} cx="358" cy="82" r="17" fill="#FFD36B" />
        <path d="M249 156q35-42 70-12t72-18v30Z" fill="#8CC3A0" />
        <path d="M320 45v115M245 102h150" stroke="#fff" strokeWidth="5" />
        <circle cx="470" cy="80" r="24" fill="#fff" stroke="#16485A" strokeWidth="4" />
        <path d="M470 80V65" stroke="#16485A" strokeWidth="3" strokeLinecap="round" />
        <path className={s.hand} d="M470 80h12" stroke="#E5676B" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Nurse (behind the bed) */}
      <g className={s.fromRight} style={d(2.2)}>
        <path d="M400 395v-80h16v80M428 395v-80h16v80" stroke="#16485A" strokeWidth="14" />
        <path d="M390 320v-75q0-32 32-32t32 32v75Z" fill="#1F8A8A" />
        <circle cx="422" cy="188" r="23" fill="#E9B48F" />
        <path d="M398 190q-2-32 25-32t25 28q-22 0-33-15-4 14-17 19Z" fill="#3B2A26" />
        <circle cx="448" cy="175" r="10" fill="#3B2A26" />
        <path d="M414 193h.1M430 193h.1" stroke="#3B2A26" strokeWidth="4" strokeLinecap="round" />
        <path d="M416 201q6 5 12 0" fill="none" stroke="#3B2A26" strokeWidth="2" />
        <path d="M434 235h10M439 230v10" stroke="#fff" strokeWidth="3" />
        <path d="M399 235q-20 35 8 40" fill="none" stroke="#E9B48F" strokeWidth="11" strokeLinecap="round" />
        <rect x="402" y="255" width="28" height="36" rx="4" fill="#fff" stroke="#16485A" strokeWidth="3" />
      </g>

      {/* Patient monitor */}
      <g className={s.fromLeft} style={d(1.1)}>
        <path d="M74 260v132M46 396h56" stroke="#7D959E" strokeWidth="7" strokeLinecap="round" />
        <rect x="20" y="165" width="112" height="100" rx="10" fill="#16485A" />
        <rect x="28" y="173" width="96" height="76" rx="4" fill="#082A36" />
        <path className={s.ecg} pathLength={100} d="M30 205h18l6-8 6 8h8l6-25 8 42 6-17h10l7-9 7 9h10" fill="none" stroke="#5CF2A6" strokeWidth="2.5" strokeLinejoin="round" />
        <path className={s.beat} d="M38 232c-9-6-7-14-1-13l1 2 1-2c6-1 8 7-1 13Z" fill="#FF6F76" />
        <text x="50" y="238" fill="#5CF2A6" fontSize="14" fontFamily="sans-serif">72</text>
        <text x="84" y="238" fill="#6FD3FF" fontSize="14" fontFamily="sans-serif">98%</text>
        <circle className={s.blink} cx="76" cy="257" r="3" fill="#5CF2A6" />
      </g>

      {/* IV stand */}
      <g className={s.drop} style={d(1.4)}>
        <path d="M152 396V100h22M136 397h32" fill="none" stroke="#7D959E" strokeWidth="5" strokeLinecap="round" />
        <rect x="160" y="108" width="30" height="50" rx="8" fill="#fff" stroke="#7D959E" strokeWidth="2" />
        <rect x="163" y="128" width="24" height="27" rx="5" fill="#9FD8F0" />
        <path d="M175 158v20" stroke="#7D959E" strokeWidth="6" />
        <circle className={s.drip} cx="175" cy="168" r="2.5" fill="#2C9BD1" />
      </g>

      {/* Bed */}
      <g className={s.drop} style={d(0.4)}>
        <rect x="142" y="230" width="20" height="150" rx="9" fill="#A9744F" />
        <rect x="478" y="275" width="18" height="105" rx="8" fill="#A9744F" />
        <rect x="155" y="340" width="330" height="20" rx="6" fill="#5F7C87" />
        <path d="M185 360l60 25M245 360l-60 25M390 360l60 25M450 360l-60 25" stroke="#7D959E" strokeWidth="6" />
        <rect x="170" y="382" width="300" height="8" rx="4" fill="#5F7C87" />
        <circle cx="180" cy="397" r="9" fill="#243B44" />
        <circle cx="460" cy="397" r="9" fill="#243B44" />
        <rect x="158" y="312" width="324" height="30" rx="12" fill="#fff" />
      </g>

      {/* Patient, pillow, blanket, side rail */}
      <g className={s.drop} style={d(1.8)}>
        <rect x="166" y="290" width="76" height="26" rx="13" fill="#F4F9FA" stroke="#C5D9DF" />
        <circle cx="208" cy="278" r="22" fill="#D99F7C" />
        <path d="M187 281q-5-30 24-26 14 2 17 14-24-4-33 3Z" fill="#D9DDE0" />
        <path d="M205 279q4 3 8 0M220 278q4 3 7 0" fill="none" stroke="#3B2A26" strokeWidth="2" />
        <path d="M212 290q6 4 11 0" fill="none" stroke="#3B2A26" strokeWidth="2" />
        <path className={s.breathe} d="M228 314q8-30 55-27t80 9q45-5 70 3t40 17v18H228Z" fill="#6DB9C3" />
        <path d="M250 299q22 18 55 12" fill="none" stroke="#D99F7C" strokeWidth="11" strokeLinecap="round" />
        <path d="M255 345v-28h130v28M298 317v28M341 317v28" fill="none" stroke="#8FA8B1" strokeWidth="5" strokeLinejoin="round" />
      </g>

      {/* Oxygen concentrator and cylinder */}
      <g className={s.fromRight} style={d(2.6)}>
        <rect x="514" y="296" width="62" height="96" rx="12" fill="#fff" stroke="#16485A" strokeWidth="3" />
        <rect x="524" y="308" width="42" height="24" rx="4" fill="#082A36" />
        <text x="545" y="325" textAnchor="middle" fill="#6FD3FF" fontSize="13" fontFamily="sans-serif">2 L</text>
        <path d="M526 352h38M526 362h38M526 372h38" stroke="#B5CBD2" strokeWidth="3" />
        <circle cx="526" cy="397" r="5" fill="#243B44" />
        <circle cx="564" cy="397" r="5" fill="#243B44" />
        <rect x="592" y="290" width="28" height="108" rx="14" fill="#3E9C6E" />
        <path d="M606 290v-14M596 276h20" stroke="#5F7C87" strokeWidth="5" />
      </g>

      {/* Tubes connect once everything is in place */}
      <g fill="none" strokeWidth="2.5">
        <path className={s.draw} style={d(3.2)} pathLength={100} d="M175 178C175 250 215 315 285 310" stroke="#2C9BD1" />
        <path className={s.draw} style={d(3.5)} pathLength={100} d="M545 298C540 200 300 215 230 283" stroke="#4FBFA8" />
        <path className={s.draw} style={d(3.8)} pathLength={100} d="M128 250C150 330 220 350 270 308" stroke="#16485A" />
      </g>
    </svg>
  );
}
