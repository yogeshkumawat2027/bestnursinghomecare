const styles = `
.ch { background: linear-gradient(135deg, #f5fbfa 0%, #eaf5fa 100%); padding: clamp(1.25rem, 3vw, 2.5rem) 1.25rem clamp(2rem, 4vw, 3.5rem); }
.ch-wrap { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1.25fr; align-items: center; gap: 3rem; }
.ch-wrap > div:first-child { grid-column: 2; grid-row: 1; }
.ch-wrap > div:last-child { grid-column: 1; grid-row: 1; }
.ch-eyebrow { margin: 0 0 1rem; color: #2b928a; font-size: .8rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
.ch-title { margin: 0 0 1.25rem; color: #244f4c; font-size: clamp(2.4rem, 5vw, 4rem); font-weight: 800; line-height: 1.08; letter-spacing: -0.045em; text-wrap: balance; }
.ch-text { margin: 0; max-width: 44ch; color: #4f6462; font-size: 1.125rem; line-height: 1.8; }
.ch-card { overflow: hidden; background: transparent; }
.ch-card svg { display: block; width: 100%; height: auto; }
.ch-float { animation: ch-float 5s ease-in-out infinite; }
.ch-late { animation-delay: -2.5s; }
.ch-person { animation: ch-breathe 4s ease-in-out infinite; }
.ch-eyes { transform-box: fill-box; transform-origin: center; animation: ch-blink 4.5s infinite; }
.ch-dot { animation: ch-dot 1.2s ease-in-out infinite; }
.ch-ring { animation: ch-ring 2s ease-out infinite; transform-box: fill-box; transform-origin: center; }
.ch-steam { animation: ch-steam 2.5s ease-out infinite; }
@keyframes ch-float { 50% { transform: translateY(-10px); } }
@keyframes ch-breathe { 50% { transform: translateY(-3px); } }
@keyframes ch-blink { 0%, 94%, 100% { transform: scaleY(1); } 97% { transform: scaleY(.1); } }
@keyframes ch-dot { 30% { transform: translateY(-6px); } }
@keyframes ch-ring { from { opacity: .7; } to { opacity: 0; transform: scale(1.7); } }
@keyframes ch-steam { from { opacity: 0; } 40% { opacity: 1; } to { opacity: 0; transform: translateY(-16px); } }
@media (max-width: 860px) {
  .ch-wrap { grid-template-columns: 1fr; gap: 2rem; }
  .ch-wrap > div:first-child,
  .ch-wrap > div:last-child { grid-column: auto; grid-row: auto; }
}
@media (prefers-reduced-motion: reduce) { .ch * { animation: none !important; } .ch-ring { opacity: 0; } }
`;

export default function ContactHero() {
  return (
    <section className="ch">
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <div className="ch-wrap">
        <div className="ch-card">
          <svg
            viewBox="0 0 600 480"
            role="img"
            aria-label="A friendly care coordinator wearing a headset, ready to help at a laptop"
          >
            <defs>
              <linearGradient id="chBlob" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#d9f0ec" />
                <stop offset="1" stopColor="#e4f0fb" />
              </linearGradient>
              <linearGradient id="chShirt" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#3faea4" />
                <stop offset="1" stopColor="#23807a" />
              </linearGradient>
            </defs>

            <path
              d="M75 260C60 130 170 45 300 55s245 70 235 210-90 165-240 165S88 380 75 260Z"
              fill="url(#chBlob)"
            />

            <g className="ch-person">
              <path
                d="M222 175c-18-85 20-122 80-122s98 38 78 125l-8 65q-20 18-45 5h-55q-25 13-42-5Z"
                fill="#203f3d"
              />
              <path d="M275 200h50v55h-50Z" fill="#e3a586" />
              <path
                d="M180 395l10-75q10-70 82-85q28 30 56 0q72 15 82 85l10 75Z"
                fill="url(#chShirt)"
              />
              <path
                d="M272 235q28 30 56 0"
                fill="none"
                stroke="#fff"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M237 140q0-60 63-60t63 60q0 85-63 88-63-3-63-88Z"
                fill="#f4c3a5"
              />
              <path
                d="M234 147q-5-82 68-82 68 0 66 82-35-8-50-49-28 38-84 49Z"
                fill="#203f3d"
              />
              <g className="ch-eyes" fill="#203f3d">
                <circle cx="274" cy="157" r="5.5" />
                <circle cx="326" cy="157" r="5.5" />
              </g>
              <path
                d="M264 142q10-6 20 0M316 142q10-6 20 0"
                fill="none"
                stroke="#203f3d"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M301 162q-5 14 3 17"
                fill="none"
                stroke="#d99374"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M278 192q22 22 44 0Z"
                fill="#fff"
                stroke="#b9514b"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <circle cx="258" cy="182" r="10" fill="#ee9d8c" opacity=".45" />
              <circle cx="342" cy="182" r="10" fill="#ee9d8c" opacity=".45" />
              <path
                d="M232 150C222 30 378 30 368 150"
                fill="none"
                stroke="#4fb3a9"
                strokeWidth="10"
              />
              <rect x="219" y="137" width="24" height="48" rx="12" fill="#2b928a" />
              <rect x="357" y="137" width="24" height="48" rx="12" fill="#2b928a" />
              <path
                d="M231 183q5 38 45 35"
                fill="none"
                stroke="#2b928a"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <rect x="270" y="211" width="22" height="13" rx="6" fill="#203f3d" />
              <path
                d="M208 295l-27 75 60 12M392 295l27 75-60 12"
                fill="none"
                stroke="#2b928a"
                strokeWidth="38"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            <rect x="55" y="390" width="490" height="16" rx="8" fill="#d8a47f" />
            <path d="M95 406v50M505 406v50" stroke="#b9825f" strokeWidth="13" strokeLinecap="round" />
            <rect x="222" y="292" width="156" height="98" rx="12" fill="#244f4c" />
            <path d="M300 358c-34-21-16-43 0-26 16-17 34 5 0 26Z" fill="#8fd3ca" />
            <rect x="205" y="383" width="190" height="10" rx="5" fill="#183634" />

            <g fill="#4fa88d">
              <path d="M112 350q-52-12-42-62 42 10 42 62ZM115 350q48-20 34-68-40 18-34 68ZM113 345q-28-45 2-80 28 38-2 80Z" />
            </g>
            <path d="M88 345h50l-7 45H95Z" fill="#ee9f80" />
            <path
              d="M452 348h42v32q0 10-10 10h-22q-10 0-10-10ZM494 355q22 2 0 24"
              fill="#fff"
              stroke="#2b928a"
              strokeWidth="5"
            />
            <path
              className="ch-steam"
              d="M464 338q-8-10 0-20M481 338q-8-10 0-20"
              fill="none"
              stroke="#9bbfbb"
              strokeWidth="4"
              strokeLinecap="round"
            />

            <g className="ch-float">
              <circle className="ch-ring" cx="112" cy="130" r="36" fill="none" stroke="#2b928a" strokeWidth="3" />
              <circle cx="112" cy="130" r="36" fill="#2b928a" />
              <path
                transform="translate(96 114) scale(1.35)"
                d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2q.5-.5 1.1-.2 1.8.6 3.5.6 1 0 1 1V20q0 1-1 1A17 17 0 0 1 3 4q0-1 1-1h3.5q1 0 1 1 0 1.8.6 3.6.1.6-.3 1Z"
                fill="#fff"
              />
            </g>

            <g className="ch-float ch-late">
              <path
                d="M425 75h100q18 0 18 18v36q0 18-18 18h-70l-28 20 6-23q-26-2-26-22V93q0-18 18-18Z"
                fill="#fff"
                stroke="#d5ebe8"
                strokeWidth="3"
              />
              {[450, 475, 500].map((x, i) => (
                <circle
                  key={x}
                  className="ch-dot"
                  style={{ animationDelay: `${i * 0.15}s` }}
                  cx={x}
                  cy="111"
                  r="7"
                  fill="#2b928a"
                />
              ))}
            </g>

            <g className="ch-float">
              <circle cx="502" cy="245" r="33" fill="#fff" stroke="#d5ebe8" strokeWidth="3" />
              <path
                d="M502 266q-18-18-18-29a18 18 0 0 1 36 0q0 11-18 29Z"
                fill="#ee8f72"
              />
              <circle cx="502" cy="237" r="6" fill="#fff" />
            </g>
          </svg>
        </div>

        <div>
          <p className="ch-eyebrow">We’re here to help</p>
          <h1 className="ch-title">Get in touch with us</h1>
          <p className="ch-text">
            Our team is ready to answer your questions and help you explore home
            nursing, doctor visits, and care options for your family in
            Mansarovar, Jaipur.
          </p>
        </div>
      </div>
    </section>
  );
}
