import type { CSSProperties } from "react";
import s from "./DoctorVisitScene.module.css";

const d = (n: number) => ({ "--d": `${n}s` }) as CSSProperties;
const leaf = "M0 0C-22-4-24-26-18-30-2-28 3-14 0 0Z";

export default function DoctorVisitScene() {
  return (
    <svg className={s.scene} viewBox="0 0 676 403" role="img"
      aria-label="A doctor listening to an older man's chest with a stethoscope at home while a family member stands beside them">
      {/* Window, curtain, plants, dried flowers */}
      <g className={s.fade} style={d(0)}>
        <path d="M0 0H215V195H0Z" fill="#F7FBFB" />
        <path d="M15 40h65v155H15ZM105 15h60v180h-60Z" fill="#E8D5C0" />
        <path d="M95 0v195M205 0v195M0 195h220" stroke="#fff" strokeWidth="8" />
        <path className={s.curtain} d="M205 0h85q-14 120 6 240h-85q18-120-6-240Z" fill="#F7EEDC" />
        {[48, 138].map((x) => (
          <g key={x} transform={`translate(${x} 160)`}>
            <g className={s.sway}>
              {[-70, -25, 20, 65, 110].map((a) => (
                <path key={a} transform={`rotate(${a})`} d={leaf} fill={a % 2 ? "#5E9A4E" : "#7DB35C"} />
              ))}
            </g>
            <path d="M-19 0h38l-6 34h-26Z" fill="#D9A441" />
          </g>
        ))}
        <path d="M615 165l-18-55M618 165l4-68M621 165l24-50" stroke="#8A5A3C" strokeWidth="3" />
        <path d="M597 108h.1M622 95h.1M646 113h.1M608 125h.1M634 130h.1" stroke="#C47C4E" strokeWidth="12" strokeLinecap="round" />
        <rect x="585" y="165" width="91" height="200" fill="#8B4A36" />
      </g>

      {/* Sofa */}
      <g className={s.rise} style={d(0.2)}>
        <rect x="-20" y="205" width="315" height="150" rx="28" fill="#D9C3A1" />
        <rect x="-20" y="325" width="330" height="90" rx="20" fill="#C9AF8A" />
        {[35, 105, 175].map((x) => (
          <path key={x} d={`M${x} 235q28 25 0 55q-28-30 0-55M${x - 20} 262h40`} fill="none" stroke="#8A5A3C" strokeWidth="3" />
        ))}
      </g>

      {/* Family member */}
      <g className={s.fade} style={d(1)}>
        <g className={s.breathe}>
          <path d="M348 335l12-185q4-35 40-35t40 35l14 185Z" fill="#E4CBA8" />
          <path d="M400 130v190" stroke="#A8744F" strokeWidth="5" strokeDasharray="3 12" />
          <circle cx="398" cy="83" r="28" fill="#C68B66" />
          <path d="M369 92q-6-44 29-44t30 40q-22-4-30-22-8 18-29 26Z" fill="#241A18" />
          <circle cx="424" cy="102" r="15" fill="#241A18" />
          <path d="M386 86h8M403 86h8M391 100h13" stroke="#3B2A26" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </g>

      {/* Chair */}
      <path className={s.fade} style={d(0.4)} d="M572 390V225h75v165M592 225v110M610 225v110M628 225v110M505 335h145" fill="none" stroke="#5A3425" strokeWidth="11" />

      {/* Patient */}
      <g className={s.fromLeft} style={d(0.7)}>
        <g className={s.breathe}>
          <path d="M197 340l8-110q8-35 45-35t46 35l12 80-30 30Z" fill="#F1E6D2" />
          <path d="M250 200v120M222 225l-6 100M280 235l8 80" stroke="#D5C3A5" strokeWidth="3" />
          <circle cx="248" cy="165" r="29" fill="#CF9270" />
          <path d="M219 172q-8-40 28-38 22 0 28 17-20-6-35-3-8 8-9 26Z" fill="#E6E4E0" />
          <path d="M252 163q4-3 8 0M268 162h6M255 179q8 7 16-1" fill="none" stroke="#4A2F26" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        <path d="M230 325q45-20 100 20l-5 60h-42l2-38-60-8Z" fill="#E7D9C0" />
        <path d="M218 235q-5 75 75 110" fill="none" stroke="#EADCC4" strokeWidth="24" strokeLinecap="round" />
        <circle cx="300" cy="347" r="12" fill="#CF9270" />
      </g>

      {/* Doctor */}
      <g className={s.fromRight} style={d(1.3)}>
        <path d="M530 325H420v80" fill="none" stroke="#1C2E4A" strokeWidth="40" strokeLinejoin="round" />
        <path d="M440 330l8-130q10-32 45-30 42 2 55 45l18 120Z" fill="#fff" />
        <path d="M466 176l15 78 20-80Z" fill="#1F4E79" />
        <circle cx="474" cy="138" r="30" fill="#B97D5A" />
        <path d="M451 122q8-30 40-22t16 55q-10-8-12-27-24 4-44-6Z" fill="#3A3534" />
        <path d="M453 137h7M450 154q7 6 14 2" fill="none" stroke="#3B2A26" strokeWidth="2.5" strokeLinecap="round" />
        <g className={s.listen}>
          <path d="M470 205q-45 65-110 33" fill="none" stroke="#fff" strokeWidth="28" strokeLinecap="round" />
          <path d="M360 238l-72-14" stroke="#B97D5A" strokeWidth="14" strokeLinecap="round" />
          <path d="M488 148C500 180 480 215 440 245S330 265 278 224" fill="none" stroke="#26282B" strokeWidth="5" />
          <circle cx="277" cy="222" r="10" fill="#9AA5AD" stroke="#26282B" strokeWidth="4" />
        </g>
      </g>

      {/* Listening pulse */}
      {[2.4, 3.2].map((t) => (
        <circle key={t} className={s.pulse} style={d(t)} cx="277" cy="222" r="14" fill="none" stroke="#2A9D95" strokeWidth="3" />
      ))}

      {/* Medical bag */}
      <g className={s.rise} style={d(1.8)}>
        <path d="M335 340q0-25 35-25t35 25" fill="none" stroke="#16181B" strokeWidth="9" />
        <path d="M290 403l12-55q4-14 20-14h100q16 0 20 14l12 55Z" fill="#25282D" />
        <path d="M303 352h135" stroke="#4A4F57" strokeWidth="4" />
        <rect x="357" y="347" width="26" height="20" rx="4" fill="#C9CDD2" />
      </g>

      {/* Heart rate card */}
      <g className={s.rise} style={d(2.4)}>
        <rect x="520" y="24" width="135" height="54" rx="16" fill="#fff" opacity=".94" />
        <path className={s.ecg} pathLength={100} d="M536 52h25l7-10 7 10h9l8-24 10 40 8-16h29" fill="none" stroke="#2A9D95" strokeWidth="3" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
