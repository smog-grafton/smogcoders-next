import { Mark } from './Brand'
export function Postmark() {
  return (
    <div className="postmark" aria-hidden="true">
      <svg viewBox="0 0 420 176" fill="none" stroke="currentColor">
        <g transform="translate(282 16) rotate(8 60 70)">
          <path d="M0 0H120V142H0Z" strokeWidth="8" strokeDasharray="6 4" fill="#ff581e" stroke="#ff581e" />
          <path d="M10 10h100v122H10z" />
          <svg x="28" y="29" width="64" height="58" viewBox="0 0 43 38">
            <Mark />
          </svg>
          <text
            x="60"
            y="114"
            textAnchor="middle"
            fontFamily="monospace"
            fontSize="13"
            fill="currentColor"
            stroke="none"
          >
            KLA / UG
          </text>
        </g>
        <g strokeWidth="2" transform="rotate(-7 191 93)">
          {Array.from({ length: 5 }, (_, i) => (
            <path
              key={i}
              transform={'translate(0 ' + i * 16 + ')'}
              d="M4 47Q37 19 68 47T131 47T194 47M238 47Q265 75 294 47T355 47"
            />
          ))}
          <circle cx="202" cy="82" r="72" fill="var(--paper)" />
          <circle cx="202" cy="82" r="65" />
          <path d="M138 68h128m-128 28h128" />
          <g fill="currentColor" stroke="none" fontFamily="monospace" fontSize="15" textAnchor="middle">
            <text x="202" y="57">
              KAMPALA
            </text>
            <text x="202" y="87" fontWeight="700">
              SMOG CODERS
            </text>
            <text x="202" y="118">
              UGANDA
            </text>
          </g>
        </g>
      </svg>
    </div>
  )
}
