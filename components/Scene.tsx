import { useId } from 'react'
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
export function Scene({ variant = 0 }: { variant?: number }) {
  const id = useId().replaceAll(':', '')
  const colors = [
    ['#171344', '#a857bb', '#ff895d', '#ffdea3', '#382869', '#211946', '#100e2c'],
    ['#12393f', '#3c9690', '#faac6b', '#fedd92', '#245352', '#193b40', '#0d252a'],
    ['#421734', '#de4d43', '#fcaa71', '#fff0bb', '#923242', '#601d3e', '#2d1230'],
  ][variant % 3]
  const [sky, haze, sunset, sun, far, mid, ink] = colors
  return (
    <svg viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice" className="scene" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={sky} />
          <stop offset=".43" stopColor={haze} />
          <stop offset=".67" stopColor={sunset} />
        </linearGradient>
      </defs>
      <path fill={'url(#' + id + ')'} d="M0 0h900v600H0z" />
      {range(54).map((i) => (
        <circle
          key={i}
          cx={(i * i * 71) % 897}
          cy={(i * 61) % 170}
          r={i % 4 === 1 ? 1.5 : 0.76}
          fill="#fff9da"
        />
      ))}
      <g className="sun">
        <circle fill={sun} cx={variant === 1 ? 345 : 609} cy="255" r="112" />
        <path fill={sunset} d="M0 272h900v3H0zM0 289h900v5H0zM0 304h900v6H0zM0 320h900v8H0z" />
      </g>
      {variant === 1 ? (
        <>
          <path fill={far} d="M0 315 165 185 275 277 380 257 620 354 810 201 900 327V600H0Z" />
          <path fill={mid} d="M0 290 Q100 260 270 345T640 350L900 246V600H0Z" />
          <path fill={ink} d="M0 370Q235 340 400 420T900 350V600H0Z" />
          {range(19).map((i) => (
            <path
              key={i}
              d={'M' + (280 + Math.sin(i) * 50 - i * 5) + ' ' + (391 + 9 * i) + 'h' + (128 + i * 5)}
              stroke={sun}
              opacity=".65"
              strokeWidth={3 + (i % 5)}
            />
          ))}
          <path fill={ink} d="m415 445 136 9-21 14h-91zm60-6v-96l-54 99z" />
        </>
      ) : (
        <>
          <path fill={far} d="M0 356Q180 217 352 320T691 313T900 330V600H0Z" />
          {range(33).map((i) => {
            const h = 18 + ((i * i * 77) % 94)
            return (
              <g key={i} transform={'translate(' + i * 28 + ' ' + (397 - h) + ')'} fill={mid}>
                <path d={'M0 0h30v' + h + 'H0z'} />
                {i % 5 === 0 && <path d="M6 0v-12h18V0h-7v-44h-2V0z" />}
                {range(4).map((j) => (
                  <path
                    key={j}
                    d={'M' + (((i * j) % 6) * 3 + 3) + ' ' + (9 + j * 9) + 'h6'}
                    stroke={i % 3 === 0 ? haze : sun}
                    strokeWidth="3"
                  />
                ))}
              </g>
            )
          })}
          <path fill={ink} d="M0 350 558 405 900 340V600H0Z" />
          <path fill={mid} d="M-120 600 557 401 667 401 1120 600Z" />
          <path fill={haze} d="m0 577 570-176-500 170-1 29H0zm650-177 250 147v-19z" />
          <path fill={sun} d="m274 600 118-84h27l-100 84zm187-127 80-52h9l-74 52zm95-61 25-12h6l-25 12z" />
          {range(4).map((i) => (
            <g
              fill={ink}
              key={i}
              transform={
                'translate(' + (875 - i * 65) + ' ' + (156 + i * 56) + ') scale(' + (1 - i * 0.2) + ')'
              }
            >
              <path d="M0 0h12v327H0zM-25 20h64v8h-64z" />
              <path
                stroke={ink}
                fill="none"
                strokeWidth="3"
                d="M0 16 Q-59 86-82 87M5 3Q-50 68-83 69M0 30Q56 12 130-24"
              />
            </g>
          ))}
          <g className="taxi" transform="translate(548 370)">
            <path fill={ink} d="M-2 27Q4 0 16 0h128q17 0 31 24l50 40v63H-4z" />
            <path fill="#f6c399" d="M2 34h165l40 43v24H2z" />
            <path fill={sky} d="M14 10h122v49H14zM146 12l51 51h-51z" />
            <path stroke={sunset} d="M0 81h203" strokeWidth="11" />
            <path stroke={sun} strokeWidth="7" d="M8 82h25m75 0h25" />
            <path fill={ink} d="M10 116h26v24H10zm128 0h28v24h-28zm62-7h18v19h-18zM77 8h5v53h-5z" />
          </g>
        </>
      )}
    </svg>
  )
}
