import s from "./IcuCareScene.module.css";

export default function IcuCareScene() {
  return (
    <svg className={s.scene} viewBox="0 0 624 412" role="img"
      aria-label="An ICU nurse caring for a patient at home with a monitor, ventilator and infusion pump">
      <rect x="235" y="30" width="145" height="110" rx="10" fill="#CDE9F5" stroke="#fff" strokeWidth="9" />
      <path d="M307 30v110" stroke="#fff" strokeWidth="6" />

      {/* Vital signs monitor */}
      <path d="M68 150v220M40 375h58" stroke="#7D959E" strokeWidth="8" strokeLinecap="round" />
      <rect x="15" y="30" width="180" height="128" rx="12" fill="#16485A" />
      <rect x="23" y="38" width="164" height="112" rx="6" fill="#082A36" />
      <path className={s.trace} pathLength={100} d="M28 68h35l7-9 7 9h9l8-24 9 40 8-16h30l8-9 8 9h28" fill="none" stroke="#5CF2A6" strokeWidth="2.5" />
      <path className={s.trace} pathLength={100} d="M28 105q10-24 20 0t20 0 20 0 20 0 20 0 20 0 20 0 18 0" fill="none" stroke="#6FD3FF" strokeWidth="2.5" />
      <g fontFamily="sans-serif" fontSize="15" fontWeight="700">
        <text x="32" y="140" fill="#5CF2A6">HR 76</text>
        <text x="105" y="140" fill="#6FD3FF">SpO₂ 98</text>
      </g>

      {/* Infusion stand and pump */}
      <path d="M215 375V95h25" fill="none" stroke="#7D959E" strokeWidth="6" strokeLinecap="round" />
      <rect x="226" y="103" width="28" height="48" rx="8" fill="#fff" stroke="#7D959E" strokeWidth="2" />
      <rect x="229" y="122" width="22" height="26" rx="5" fill="#9FD8F0" />
      <rect x="197" y="180" width="38" height="28" rx="5" fill="#fff" stroke="#16485A" strokeWidth="3" />
      <circle className={s.blink} cx="216" cy="194" r="5" fill="#2A9D95" />

      {/* Bed and patient */}
      <rect x="110" y="215" width="20" height="155" rx="8" fill="#A9744F" />
      <rect x="120" y="335" width="350" height="18" fill="#5F7C87" />
      <path d="M145 353v22M450 353v22" stroke="#5F7C87" strokeWidth="8" />
      <rect x="126" y="298" width="348" height="38" rx="12" fill="#fff" />
      <rect x="132" y="271" width="90" height="32" rx="16" fill="#fff" stroke="#C5D9DF" />
      <circle cx="180" cy="258" r="26" fill="#D99F7C" />
      <path d="M155 259q-4-35 30-30 17 3 19 17-27-4-38 3Z" fill="#D9DDE0" />
      <path d="M177 260q5 3 9 0M194 259q4 3 8 0" fill="none" stroke="#3B2A26" strokeWidth="2" />
      <path d="M187 263q14-3 16 9t-13 9q-10-6-3-18Z" fill="#BFEAF5" opacity=".85" stroke="#4FA8BF" strokeWidth="2" />
      <path className={s.breathe} d="M200 301q10-34 70-28t90 8q60-8 108 30v16H200Z" fill="#6DB9C3" />

      {/* Ventilator and breathing tube */}
      <path className={s.air} d="M200 275C250 205 420 190 520 265" fill="none" stroke="#4FA8BF" strokeWidth="6" strokeDasharray="10 4" />
      <path d="M550 320v50M515 375h70" stroke="#7D959E" strokeWidth="8" strokeLinecap="round" />
      <rect x="505" y="235" width="95" height="92" rx="12" fill="#fff" stroke="#16485A" strokeWidth="4" />
      <rect x="517" y="247" width="71" height="42" rx="5" fill="#082A36" />
      <path className={s.trace} pathLength={100} d="M521 278q9-30 18 0t18 0 18 0 10-8" fill="none" stroke="#FFD36B" strokeWidth="2.5" />
      <circle cx="530" cy="308" r="7" fill="#2A9D95" />
      <circle cx="555" cy="308" r="7" fill="#8FA8B1" />

      {/* ICU nurse */}
      <g className={s.check}>
        <path d="M420 275v100M455 275v100" stroke="#16485A" strokeWidth="20" strokeLinecap="round" />
        <path d="M402 290v-95q0-38 36-38t36 38v95Z" fill="#2F6FA8" />
        <circle cx="436" cy="128" r="28" fill="#C98D6B" />
        <path d="M406 122q4-36 34-34t28 32q-30 4-62 2Z" fill="#6DB9C3" />
        <path d="M424 127h.1M440 127h.1" stroke="#2E211E" strokeWidth="4" strokeLinecap="round" />
        <path d="M418 138h27v10q-13 8-27 0Z" fill="#fff" />
        <path d="M418 195q-25 70-85 77" fill="none" stroke="#C98D6B" strokeWidth="13" strokeLinecap="round" />
      </g>
    </svg>
  );
}
