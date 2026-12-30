import s from "./RoundTheClockScene.module.css";

export default function RoundTheClockScene() {
  return (
    <svg className={s.scene} viewBox="0 0 624 412" role="img"
      aria-label="A nurse looking after a patient in bed at home through day and night">
      {/* Window: day turns to night */}
      <rect x="40" y="35" width="180" height="140" rx="10" fill="#BFE3F5" />
      <circle className={s.day} cx="90" cy="85" r="23" fill="#FFC857" />
      <g className={s.night}>
        <rect x="40" y="35" width="180" height="140" rx="10" fill="#1D2F55" />
        <path d="M180 62a25 25 0 1 0 20 38 21 21 0 0 1-20-38Z" fill="#FFF1B8" />
        <path className={s.twinkle} d="M70 60h.1M115 90h.1M95 140h.1M150 55h.1M135 130h.1" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      </g>
      <path d="M40 35h180v140H40ZM130 35v140" fill="none" stroke="#fff" strokeWidth="8" />

      {/* Clock */}
      <circle cx="312" cy="85" r="44" fill="#fff" stroke="#16485A" strokeWidth="6" />
      <path d="M312 47v7M312 116v7M274 85h7M343 85h7" stroke="#16485A" strokeWidth="4" />
      <path className={s.hour} d="M312 85V65" stroke="#16485A" strokeWidth="6" strokeLinecap="round" />
      <path className={s.minute} d="M312 85V52" stroke="#E5676B" strokeWidth="4" strokeLinecap="round" />
      <text x="312" y="160" textAnchor="middle" fontSize="22" fontWeight="700" fontFamily="sans-serif" fill="#16485A">24 hrs</text>

      {/* Monitor */}
      <path d="M562 180v190M536 374h52" stroke="#7D959E" strokeWidth="7" strokeLinecap="round" />
      <rect x="505" y="100" width="108" height="86" rx="10" fill="#16485A" />
      <rect x="513" y="108" width="92" height="70" rx="4" fill="#082A36" />
      <path className={s.ecg} pathLength={100} d="M516 143h22l6-9 6 9h7l7-24 9 40 7-16h22" fill="none" stroke="#5CF2A6" strokeWidth="2.5" />

      {/* Bed and patient */}
      <rect x="40" y="220" width="22" height="150" rx="9" fill="#A9744F" />
      <rect x="55" y="335" width="345" height="18" fill="#5F7C87" />
      <circle cx="80" cy="375" r="10" fill="#243B44" />
      <circle cx="380" cy="375" r="10" fill="#243B44" />
      <path d="M80 353v20M380 353v20" stroke="#5F7C87" strokeWidth="7" />
      <rect x="58" y="300" width="342" height="36" rx="12" fill="#fff" />
      <rect x="68" y="274" width="85" height="30" rx="15" fill="#fff" stroke="#C5D9DF" />
      <circle cx="115" cy="261" r="25" fill="#D99F7C" />
      <path d="M91 262q-4-34 30-28 16 3 18 16-26-4-37 3Z" fill="#D9DDE0" />
      <path d="M112 263q5 3 9 0M129 262q4 3 8 0M121 275q6 4 11 0" fill="none" stroke="#3B2A26" strokeWidth="2" />
      <path className={s.breathe} d="M135 302q10-34 70-28t90 8q60-8 95 30v18H135Z" fill="#6DB9C3" />

      {/* Nurse, standing at the bedside */}
      <g className={s.check}>
        <path d="M435 385v-90M466 385v-90" stroke="#16485A" strokeWidth="19" />
        <path d="M416 305v-95q0-38 35-38t35 38v95Z" fill="#1F8A8A" />
        <circle cx="448" cy="143" r="27" fill="#C98D6B" />
        <path d="M421 145q-3-38 29-38t29 38q-27-3-40-20-3 16-18 20Z" fill="#2E211E" />
        <circle cx="478" cy="130" r="12" fill="#2E211E" />
        <path d="M433 145h.1M449 145h.1" stroke="#2E211E" strokeWidth="4" strokeLinecap="round" />
        <path d="M434 156q7 6 14 0" fill="none" stroke="#2E211E" strokeWidth="2" />
        <path d="M425 210q-15 65-95 72" fill="none" stroke="#C98D6B" strokeWidth="13" strokeLinecap="round" />
        <path d="M468 196h14M475 189v14" stroke="#fff" strokeWidth="4" />
      </g>
    </svg>
  );
}
