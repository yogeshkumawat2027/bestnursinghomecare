import s from "./CaretakerScene.module.css";

export default function CaretakerScene() {
  return (
    <svg className={s.scene} viewBox="0 0 624 412" role="img"
      aria-label="A caretaker supporting an older woman as she walks with a walker at home">
      {/* Window, picture, side table and plant */}
      <rect x="40" y="40" width="160" height="150" rx="10" fill="#CDE9F5" stroke="#fff" strokeWidth="9" />
      <circle className={s.sun} cx="160" cy="80" r="20" fill="#FFC857" />
      <path d="M120 40v150M40 115h160" stroke="#fff" strokeWidth="6" />
      <rect x="475" y="70" width="90" height="70" rx="6" fill="#fff" stroke="#A9744F" strokeWidth="6" />
      <path d="M485 130l25-35 18 22 12-14 18 27Z" fill="#8CC3A0" />
      <path d="M500 275h100M515 275v75M585 275v75" stroke="#8A5A3C" strokeWidth="9" />
      <path className={s.sway} d="M550 250q-45-15-35-65 35 15 35 55-5-60 20-85 25 45-20 95 20-45 50-40 0 35-50 40Z" fill="#5E9E6E" />
      <path d="M530 242h40l-6 32h-28Z" fill="#C4703F" />

      <g className={s.enter}>
        {/* Caretaker */}
        <g className={s.step}>
          <path className={s.legA} d="M180 270l-10 115" stroke="#16485A" strokeWidth="21" strokeLinecap="round" />
          <path className={s.legB} d="M200 270l15 115" stroke="#1F5B70" strokeWidth="21" strokeLinecap="round" />
          <path d="M158 285l8-108q5-35 32-32t30 35l-5 105Z" fill="#E0855A" />
          <circle cx="202" cy="115" r="28" fill="#C98D6B" />
          <path d="M174 122q-8-45 30-45t30 30q-28-2-38-20-4 20-22 35Z" fill="#2E211E" />
          <path d="M207 116h.1M221 116h.1" stroke="#2E211E" strokeWidth="4" strokeLinecap="round" />
          <path d="M207 128q7 6 14 0" fill="none" stroke="#2E211E" strokeWidth="2" />
        </g>

        {/* Older woman */}
        <g className={s.step}>
          <path className={s.legB} d="M295 285l-12 100" stroke="#6E5A86" strokeWidth="19" strokeLinecap="round" />
          <path className={s.legA} d="M315 285l18 100" stroke="#8A74A3" strokeWidth="19" strokeLinecap="round" />
          <path d="M270 305l12-85q14-42 45-32t25 45l-15 75Z" fill="#9B7BB5" />
          <circle cx="342" cy="162" r="27" fill="#E2AB86" />
          <path d="M315 170q-10-42 27-42t29 29q-28 0-38-17-2 18-18 30Z" fill="#E4E4E8" />
          <circle cx="314" cy="148" r="13" fill="#E4E4E8" />
          <path d="M348 162q4-3 8 0M347 176q6 5 12 0" fill="none" stroke="#4A332B" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M325 215l25 45 40 2" fill="none" stroke="#B095C8" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="394" cy="262" r="10" fill="#E2AB86" />
        </g>

        {/* Supporting arm */}
        <g className={s.step}>
          <path d="M205 180q25 70 85 50" fill="none" stroke="#C98D6B" strokeWidth="14" strokeLinecap="round" />
        </g>

        {/* Walker */}
        <g className={s.step} fill="none" stroke="#7D959E" strokeWidth="7" strokeLinecap="round">
          <path d="M370 263h55l18 122M390 265l-12 120M383 320h50" />
          <path d="M370 263h35" stroke="#243B44" strokeWidth="11" />
        </g>
      </g>

      <path className={s.heart} d="M400 120c-28-18-13-37 0-23 13-14 28 5 0 23Z" fill="#E5767A" />
    </svg>
  );
}
