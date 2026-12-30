import s from "./AmbulanceScene.module.css";

const buildings = [[20, 130, 80], [115, 175, 65], [200, 110, 95], [320, 155, 70], [410, 195, 85], [520, 125, 80]];

export default function AmbulanceScene() {
  return (
    <svg className={s.scene} viewBox="0 0 624 412" role="img" aria-label="An ambulance driving through the city">
      <circle cx="535" cy="70" r="30" fill="#FFD36B" />

      {/* City, drawn twice for a seamless loop */}
      <g className={s.city}>
        {[0, 624].map((offset) => (
          <g key={offset} transform={`translate(${offset} 0)`}>
            {buildings.map(([x, h, w]) => (
              <g key={x}>
                <rect x={x} y={310 - h} width={w} height={h} rx="6" fill="#B4D3E0" />
                <path d={`M${x + 15} ${330 - h}h${w - 30}M${x + 15} ${358 - h}h${w - 30}`} stroke="#fff" strokeWidth="10" strokeDasharray="10 9" />
              </g>
            ))}
          </g>
        ))}
      </g>

      {/* Road */}
      <rect y="310" width="624" height="102" fill="#4A5A66" />
      <path className={s.road} d="M0 378h624" stroke="#fff" strokeWidth="6" strokeDasharray="34 18" />

      {/* Speed lines */}
      <path className={s.speed} d="M40 225h70M20 265h95M55 300h60" stroke="#7FB2C9" strokeWidth="6" strokeLinecap="round" />

      {/* Ambulance */}
      <g className={s.bounce}>
        <rect x="135" y="175" width="255" height="155" rx="18" fill="#fff" />
        <path d="M390 215h58q14 0 23 13l33 46q7 8 7 20v36H390Z" fill="#fff" stroke="#D5E3E9" strokeWidth="3" />
        <path d="M402 228h43l31 46h-74Z" fill="#9FD3EA" />
        <rect x="135" y="285" width="376" height="18" fill="#E5525A" />
        <path d="M160 245h50l10-22 14 46 12-24h105" fill="none" stroke="#E5525A" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
        <text x="262" y="212" textAnchor="middle" fontSize="28" fontWeight="800" fontFamily="sans-serif" fill="#16485A">AMBULANCE</text>
        <rect x="500" y="302" width="14" height="14" rx="4" fill="#FFD36B" />

        {/* Roof lights */}
        <rect className={s.lightRed} x="225" y="155" width="42" height="22" rx="9" fill="#E5525A" />
        <rect className={s.lightBlue} x="269" y="155" width="42" height="22" rx="9" fill="#3D8BFF" />
      </g>

      {/* Wheels */}
      {[205, 440].map((x) => (
        <g key={x} className={s.wheel}>
          <circle cx={x} cy="335" r="34" fill="#1F2A30" />
          <circle cx={x} cy="335" r="15" fill="#C9D3D8" />
          <path d={`M${x - 14} 335h28M${x} 321v28`} stroke="#5F6F78" strokeWidth="4" />
        </g>
      ))}
    </svg>
  );
}
