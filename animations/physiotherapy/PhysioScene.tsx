import s from "./PhysioScene.module.css";

export default function PhysioScene() {
  return (
    <svg className={s.scene} viewBox="0 0 624 412" role="img"
      aria-label="A physiotherapist helping a seated older man do a leg raise exercise at home">
      <rect x="90" y="378" width="460" height="16" rx="8" fill="#6DB9C3" />

      {/* Window, plant, exercise ball */}
      <rect x="260" y="40" width="170" height="135" rx="12" fill="#CDE9F5" stroke="#fff" strokeWidth="9" />
      <path d="M345 40v135" stroke="#fff" strokeWidth="6" />
      <circle className={s.sun} cx="390" cy="82" r="20" fill="#FFC857" />
      <path d="M50 325q-35-25-22-75 30 15 22 75-5-70 22-100 25 45-22 100 15-45 45-45-5 45-45 45Z" fill="#5E9E6E" />
      <path d="M30 320h42l-7 58H37Z" fill="#C4703F" />
      <circle cx="560" cy="338" r="40" fill="#E5767A" />
      <path d="M530 325q30 18 62-3" fill="none" stroke="#fff" strokeWidth="4" opacity=".6" />

      {/* Chair */}
      <path d="M120 180v200M120 298h115M225 298v82" fill="none" stroke="#8A5A3C" strokeWidth="11" strokeLinecap="round" />

      {/* Patient */}
      <path d="M170 280l8 95" stroke="#545968" strokeWidth="27" strokeLinecap="round" />
      <g className={s.breathe}>
        <path d="M137 285l5-90q8-35 38-32t30 40l-5 82Z" fill="#8FA9D4" />
        <circle cx="180" cy="135" r="28" fill="#D99F7C" />
        <path d="M152 140q-6-40 32-36 20 4 22 18-28-4-40 2-2 10-14 16Z" fill="#E4E4E8" />
        <path d="M185 136h.1M200 136h.1" stroke="#4A332B" strokeWidth="4" strokeLinecap="round" />
        <path d="M187 149q7 6 13 0" fill="none" stroke="#4A332B" strokeWidth="2.5" />
        <path d="M172 200l5 55 45 20" fill="none" stroke="#7693C4" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="224" cy="277" r="10" fill="#D99F7C" />
      </g>
      <path d="M170 285h80" stroke="#6B6F7D" strokeWidth="30" strokeLinecap="round" />

      {/* Moving lower leg */}
      <g className={s.leg}>
        <path d="M250 285l12 90" stroke="#6B6F7D" strokeWidth="26" strokeLinecap="round" />
        <path d="M262 383h22" stroke="#33383D" strokeWidth="14" strokeLinecap="round" />
      </g>

      {/* Physiotherapist, kneeling */}
      <path d="M455 330l-60 45M455 330l15 48h55" fill="none" stroke="#16485A" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M418 330l-6-80q4-35 35-32t33 38l-10 74Z" fill="#1F8A8A" />
      <circle cx="435" cy="190" r="29" fill="#C98D6B" />
      <path d="M406 186q4-38 36-35t24 45q-5 20 8 30-30 5-30-30-4-22-38-10Z" fill="#2E211E" />
      <path d="M418 190h.1M434 190h.1" stroke="#2E211E" strokeWidth="4" strokeLinecap="round" />
      <path d="M417 202q7 6 14 0" fill="none" stroke="#2E211E" strokeWidth="2" />

      {/* Supporting arm follows the ankle */}
      <g transform="translate(420 255) rotate(142.8)">
        <rect className={s.arm} x="0" y="-7" width="198" height="14" rx="7" fill="#C98D6B" />
      </g>
      <circle className={s.hand} cx="262" cy="375" r="11" fill="#C98D6B" />

      {/* Exercise progress ring */}
      <g transform="translate(540 85)">
        <circle r="36" fill="#fff" stroke="#D5E8E4" strokeWidth="8" />
        <circle className={s.ring} r="36" pathLength={100} transform="rotate(-90)" fill="none" stroke="#2A9D95" strokeWidth="8" />
        <path className={s.beat} d="M0 13C-27-5-13-23 0-9 13-23 27-5 0 13Z" fill="#E5767A" />
      </g>
    </svg>
  );
}
