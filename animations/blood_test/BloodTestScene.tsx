import type { CSSProperties } from "react";
import s from "./BloodTestScene.module.css";

const d = (n: number) => ({ animationDelay: `${n}s` }) as CSSProperties;
const drop = "M0-28C10-12 20 0 20 11a20 20 0 0 1-40 0C-20 0-10-12 0-28Z";

export default function BloodTestScene() {
  return (
    <svg className={s.scene} viewBox="0 0 624 412" role="img"
      aria-label="Blood test samples in a rack with a microscope, a home collection kit and a report">
      {/* Blood drop */}
      <g transform="translate(312 85)">
        <circle className={s.ring} r="36" fill="none" stroke="#E5767A" strokeWidth="4" />
        <path className={s.beat} d={drop} fill="#D9535C" />
      </g>

      {/* Sample tubes filling in a rack */}
      {[225, 270, 315, 360].map((x, i) => (
        <g key={x}>
          <rect x={x} y="175" width="28" height="135" rx="14" fill="#F5FAFC" stroke="#8FA8B1" strokeWidth="3" />
          <rect className={s.fill} style={d(i * 0.6)} x={x + 4} y="215" width="20" height="91" rx="10" fill="#C9404B" />
          <rect x={x - 3} y="160" width="34" height="20" rx="4" fill={["#8E7BB5", "#E5767A", "#FFC857", "#2A9D95"][i]} />
          <rect x={x + 3} y="230" width="22" height="30" rx="3" fill="#fff" opacity=".9" />
        </g>
      ))}
      <path d="M205 275h203v18H205ZM215 290v35M398 290v35" fill="#16485A" stroke="#16485A" strokeWidth="10" />

      {/* Microscope */}
      <g fill="none" stroke="#16485A" strokeWidth="16" strokeLinecap="round">
        <path d="M55 318h115M85 310q-45-70 20-140" />
        <path d="M100 150l55 75" strokeWidth="28" />
        <path d="M92 138l12 17" stroke="#243B44" />
        <path d="M112 262h65" strokeWidth="9" />
      </g>
      <circle className={s.light} cx="145" cy="274" r="9" fill="#FFC857" />

      {/* Report being scanned */}
      <rect x="455" y="70" width="130" height="170" rx="12" fill="#fff" stroke="#E8C9CC" strokeWidth="3" />
      <path d="M475 100h90M475 128h70M475 156h90M475 184h60M475 212h80" stroke="#E8D5D8" strokeWidth="8" strokeLinecap="round" />
      <rect className={s.scan} x="462" y="88" width="116" height="20" rx="6" fill="#2A9D95" opacity=".25" />

      {/* Home collection kit */}
      <g className={s.bob}>
        <path d="M485 280v-12q0-10 10-10h40q10 0 10 10v12" fill="none" stroke="#16485A" strokeWidth="8" />
        <rect x="455" y="278" width="120" height="75" rx="14" fill="#2A9D95" />
        <path d="M515 297v36M497 315h36" stroke="#fff" strokeWidth="11" />
      </g>
    </svg>
  );
}
