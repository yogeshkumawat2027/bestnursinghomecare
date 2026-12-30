import s from "./OldAgeCareScene.module.css";

export default function OldAgeCareScene() {
  return (
    <svg className={s.scene} viewBox="0 0 624 412" role="img"
      aria-label="An elderly man reading in a rocking chair while a caretaker brings him water and medicines">
      {/* Window, photo frames, lamp */}
      <rect x="240" y="40" width="160" height="140" rx="80" fill="#CFE8F4" stroke="#fff" strokeWidth="9" />
      <path d="M320 40v140M240 120h160" stroke="#fff" strokeWidth="6" />
      <path d="M50 75h60v75H50ZM130 95h55v45h-55Z" fill="#fff" stroke="#8A5A3C" strokeWidth="5" />
      <circle cx="80" cy="103" r="12" fill="#D99F7C" />
      <path d="M63 145q17-40 34 0Z" fill="#6DB9C3" />
      <circle className={s.glow} cx="70" cy="225" r="55" fill="#FFE29A" />
      <path d="M70 235v135M45 372h50" stroke="#6B5347" strokeWidth="6" strokeLinecap="round" />
      <path d="M48 200h44l16 40H32Z" fill="#F4A259" />

      {/* Rocking chair and grandfather */}
      <g className={s.rock}>
        <path d="M95 360q120 45 240 0" fill="none" stroke="#7A4A2B" strokeWidth="11" strokeLinecap="round" />
        <path d="M140 190l25 130h120M165 320l-20 55M265 320l25 55M180 265h100v55" fill="none" stroke="#8A5A3C" strokeWidth="12" strokeLinecap="round" />
        <path d="M160 310l5-95q10-35 45-30t35 45l5 80Z" fill="#7C9C8B" />
        <path d="M205 305h80l8 70" fill="none" stroke="#6B6F7D" strokeWidth="29" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M290 383h24" stroke="#4A332B" strokeWidth="13" strokeLinecap="round" />
        <circle cx="212" cy="160" r="28" fill="#D99F7C" />
        <path d="M184 165q-4-40 34-34 18 4 20 18-28-4-40 2-2 8-14 14Z" fill="#E4E4E8" />
        <path d="M212 162h13M231 162h10M225 162h6" stroke="#4A332B" strokeWidth="3" />
        <path d="M222 177q7 4 13 0" fill="none" stroke="#4A332B" strokeWidth="2.5" />
        <path d="M195 220l20 55 50-20" fill="none" stroke="#678777" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
        <path className={s.page} d="M258 215l30 10 25-18v55l-25 18-30-10Z" fill="#fff" stroke="#8FA8B1" strokeWidth="3" />
        <path d="M288 225v55" stroke="#8FA8B1" strokeWidth="3" />
        <circle cx="266" cy="257" r="10" fill="#D99F7C" />
      </g>

      {/* Caretaker with tray */}
      <g className={s.enter}>
        <g className={s.bob}>
          <path d="M462 280v108M498 280v108" stroke="#16485A" strokeWidth="20" strokeLinecap="round" />
          <path d="M443 295v-95q0-38 37-38t37 38v95Z" fill="#1F8A8A" />
          <circle cx="478" cy="133" r="28" fill="#C98D6B" />
          <path d="M450 138q-5-40 30-40t30 36q-28 0-42-18-3 16-18 22Z" fill="#2E211E" />
          <circle cx="509" cy="120" r="12" fill="#2E211E" />
          <path d="M462 135h.1M478 135h.1" stroke="#2E211E" strokeWidth="4" strokeLinecap="round" />
          <path d="M462 147q7 6 15 0" fill="none" stroke="#2E211E" strokeWidth="2" />
          <path d="M460 195l-5 55-55-2" fill="none" stroke="#C98D6B" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M350 244h80" stroke="#8A5A3C" strokeWidth="8" strokeLinecap="round" />
          <path d="M362 208h22l-3 32h-16Z" fill="#BFE3F5" stroke="#5F9AB5" strokeWidth="2" />
          <path d="M397 220h20v20h-20Z" fill="#E5767A" />
        </g>
      </g>
    </svg>
  );
}
