import s from "./BabyCareScene.module.css";

const star = "M0-12l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z";

export default function BabyCareScene() {
  return (
    <svg className={s.scene} viewBox="0 0 624 412" role="img"
      aria-label="A caretaker gently rocking a baby in a nursery beside a crib">
      {/* Window and shelf */}
      <rect x="250" y="40" width="140" height="125" rx="14" fill="#CDE9F5" stroke="#fff" strokeWidth="9" />
      <path d="M320 40v125" stroke="#fff" strokeWidth="6" />
      <path d="M455 150h130" stroke="#A9744F" strokeWidth="9" />
      <rect x="465" y="112" width="30" height="33" fill="#F4A259" />
      <rect x="498" y="122" width="24" height="23" fill="#6DB9C3" />
      <circle cx="555" cy="128" r="17" fill="#C98D5A" />
      <path d="M542 114h.1M568 114h.1" stroke="#C98D5A" strokeWidth="14" strokeLinecap="round" />

      {/* Hanging mobile */}
      <g className={s.mobile}>
        <path d="M120 0v45M65 45h110M70 45v45M120 45v70M170 45v45" stroke="#8A7A70" strokeWidth="3" />
        <path transform="translate(70 100)" d={star} fill="#FFC857" />
        <circle cx="120" cy="125" r="13" fill="#6DB9C3" />
        <path transform="translate(170 100)" d={star} fill="#E5767A" />
      </g>

      {/* Crib */}
      <g stroke="#B98A63" strokeWidth="9" strokeLinecap="round">
        <rect x="45" y="280" width="170" height="40" fill="#fff" stroke="none" />
        <path d="M40 215v165M220 215v165M40 245h180M40 325h180" />
        <path d="M70 245v80M100 245v80M130 245v80M160 245v80M190 245v80" strokeWidth="6" />
      </g>

      {/* Caretaker and baby */}
      <g className={s.sway}>
        <path d="M360 285v100M400 285v100" stroke="#4A5A7A" strokeWidth="22" strokeLinecap="round" />
        <path d="M335 305l10-105q5-42 37-42t38 42l8 105Z" fill="#8CC3B0" />
        <circle cx="382" cy="123" r="31" fill="#C98D6B" />
        <path d="M351 128q-6-45 33-45t33 40q-30 0-46-22-3 20-20 27Z" fill="#2E211E" />
        <circle cx="416" cy="108" r="14" fill="#2E211E" />
        <path d="M364 128q5-4 10 0M383 128q5-4 10 0M369 141q8 6 16 0" fill="none" stroke="#2E211E" strokeWidth="2.5" strokeLinecap="round" />
        <g className={s.cradle}>
          <path d="M320 205q55-35 105 20-20 40-70 30t-35-50Z" fill="#FFF3C9" />
          <circle cx="335" cy="200" r="21" fill="#EDBB98" />
          <path d="M325 199q4 3 8 0M340 200q4 3 8 0M333 210q4 3 7 0" fill="none" stroke="#6B4636" strokeWidth="2" strokeLinecap="round" />
          <path d="M334 181q8-9 12 0" fill="none" stroke="#6B4636" strokeWidth="3" />
          <path d="M342 200q0 75 100 40M425 200q25 35-25 55" fill="none" stroke="#C98D6B" strokeWidth="15" strokeLinecap="round" />
        </g>
      </g>

      {/* Sleepy notes */}
      {["0s", "1s", "2s"].map((delay, i) => (
        <text key={delay} className={s.zzz} style={{ animationDelay: delay }} x={285 - i * 12} y={185 - i * 14}
          fontSize={18 + i * 4} fontWeight="700" fontFamily="sans-serif" fill="#8E7BB5">z</text>
      ))}
    </svg>
  );
}
