import type { CSSProperties } from "react";
import s from "./CareScene.module.css";

const d = (n: number) => ({ "--d": `${n}s` }) as CSSProperties;
const heart = "M0 6C-14-3-9-16 0-8 9-16 14-3 0 6Z";

export default function CareScene() {
  return (
    <svg className={s.scene} viewBox="0 0 640 460" role="img"
      aria-label="A nurse bringing tea to an older woman in her armchair while her granddaughter waves">
      <rect width="640" height="460" rx="28" fill="#eef8fc" />
      <path d="M0 390H640V432a28 28 0 0 1-28 28H28A28 28 0 0 1 0 432Z" fill="#BBDDD8" />
      <ellipse cx="320" cy="418" rx="250" ry="26" fill="#D4EBE7" />

      {/* Window, picture and lamp */}
      <g className={s.fade} style={d(0)}>
        <rect x="255" y="50" width="140" height="130" rx="70" fill="#BFE0F2" stroke="#fff" strokeWidth="8" />
        <circle className={s.sun} cx="345" cy="105" r="18" fill="#FFC857" />
        <path d="M325 50v130M255 120h140" stroke="#fff" strokeWidth="5" />
        <rect x="455" y="80" width="80" height="62" rx="6" fill="#fff" stroke="#A9744F" strokeWidth="6" />
        <path transform="translate(495 114) scale(1.4)" d={heart} fill="#E5767A" />
        <circle className={s.glow} cx="80" cy="165" r="62" fill="#FFE29A" />
        <path d="M80 180v220M55 400h50" stroke="#6B5347" strokeWidth="6" strokeLinecap="round" />
        <path d="M55 135h50l18 50H37Z" fill="#F4A259" />
      </g>

      {/* Armchair and grandmother */}
      <g className={s.rise} style={d(0.4)}>
        <rect x="140" y="220" width="140" height="170" rx="45" fill="#3F8C85" />
        <g className={s.breathe}>
          <path d="M175 350v-55q0-35 35-35t35 35v55Z" fill="#9B7BB5" />
          <circle cx="210" cy="232" r="27" fill="#E2AB86" />
          <path d="M183 232q-4-35 27-35t27 35q-12-22-27-22t-27 22Z" fill="#E4E4E8" />
          <circle cx="210" cy="194" r="13" fill="#E4E4E8" />
          <path d="M198 232q4-4 8 0M216 232q4-4 8 0M201 245q9 8 18 0" fill="none" stroke="#4A332B" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        <path d="M175 335q35-18 80 0l8 62h-20l-8-40h-30l-8 40h-20Z" fill="#E8D5C4" />
        <rect x="125" y="310" width="38" height="80" rx="18" fill="#357A73" />
        <rect x="257" y="310" width="38" height="80" rx="18" fill="#357A73" />
      </g>

      {/* Nurse with tea */}
      <g className={s.fromRight} style={d(1.1)}>
        <path d="M360 400v-80M392 400v-80" stroke="#16485A" strokeWidth="17" />
        <path d="M343 330v-85q0-35 33-35t33 35v85Z" fill="#1F8A8A" />
        <circle cx="374" cy="184" r="25" fill="#C98D6B" />
        <path d="M348 186q-2-34 27-34t27 34q-25-2-37-18-3 14-17 18Z" fill="#2E211E" />
        <path d="M361 186h.1M377 186h.1" stroke="#2E211E" strokeWidth="4" strokeLinecap="round" />
        <path d="M361 196q7 7 15 0" fill="none" stroke="#2E211E" strokeWidth="2" />
        <path d="M352 245q-8 50-52 42" fill="none" stroke="#C98D6B" strokeWidth="12" strokeLinecap="round" />
        <path d="M280 268h24v14q0 10-12 10t-12-10Z" fill="#fff" stroke="#E5767A" strokeWidth="3" />
        <path className={s.steam} d="M287 260q-6-8 0-16M298 260q-6-8 0-16" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Granddaughter */}
      <g className={s.fromRight} style={d(1.8)}>
        <path d="M482 402v-45M505 402v-45" stroke="#4A5A7A" strokeWidth="13" />
        <path d="M466 362l12-70q16-12 32 0l12 70Z" fill="#F2845C" />
        <circle cx="494" cy="263" r="22" fill="#E2AB86" />
        <path d="M471 265q-3-31 24-30t23 30q-22-2-30-17-4 13-17 17Z" fill="#6B3F2A" />
        <circle cx="520" cy="262" r="10" fill="#6B3F2A" />
        <path d="M485 265h.1M500 265h.1" stroke="#4A332B" strokeWidth="4" strokeLinecap="round" />
        <path d="M486 274q7 7 14 0" fill="none" stroke="#4A332B" strokeWidth="2" />
        <path className={s.wave} d="M509 302q24-6 28-38" fill="none" stroke="#E2AB86" strokeWidth="10" strokeLinecap="round" />
      </g>

      {/* Plant */}
      <g className={s.rise} style={d(0.8)}>
        <path className={s.sway} d="M590 362q-50-30-30-80 35 25 30 80 2-70 30-95 20 55-30 95" fill="#5E9E6E" />
        <path d="M566 360h50l-8 42h-34Z" fill="#B9653F" />
      </g>

      {/* Floating hearts */}
      {[[250, 190, 2.4], [315, 215, 3.4], [440, 215, 4.4]].map(([x, y, delay]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path className={s.float} style={d(delay)} d={heart} fill="#E5767A" />
        </g>
      ))}
    </svg>
  );
}
