// Original vector masters. Re-run with node scripts/press.mjs after changing the printing plates.
import { writeFileSync } from 'node:fs'
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('\n')
const wave = repeat(22, (i) => {
  const y = 231 + i * 12,
    z = 490 - i * 11
  return (
    '<path d="M-30 ' +
    y +
    ' C 105 ' +
    (y + 20) +
    ' 105 ' +
    (z + 106) +
    ' 296 ' +
    z +
    ' S 493 ' +
    (y - 72) +
    ' 651 ' +
    (y + 8) +
    '" />'
  )
})
const logo = `<g transform="translate(24 56) scale(1.025 .96)" fill-rule="evenodd">
<path d="M158 52H108Q105 36 80 36Q56 36 56 48C56 68 158 47 158 111Q158 165 80 165Q1 165 0 105H52Q55 126 83 126Q107 126 107 113C107 92 6 115 6 51Q6 -1 82 -1Q153 -1 158 52Z"/>
<path d="M163 0h49v34h-49zM163 41h49v120h-49z"/>
<path d="M301 0h49v161h-47v-14q-12 18-36 18-51 0-51-64t54-64q20 0 31 15zM264 101q0 27 20 27t20-27-20-27-20 27z"/>
<path d="M489 111H402q1 22 22 22 13 0 17-10h47q-13 42-66 42-69 0-69-63 0-65 68-65 71 0 68 74zM402 87h40q-2-18-20-18t-20 18z" transform="translate(0 0) scale(.99 1)"/>
</g>`
const sleeve = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" fill="#171614">
<defs><filter id="grain" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="2.9" intercept="-1"/><feFuncG type="linear" slope="2.9" intercept="-1"/><feFuncB type="linear" slope="2.9" intercept="-1"/></feComponentTransfer></filter></defs>
<path fill="#ff5318" d="M0 0h600v600H0z"/>
<g font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="bold" letter-spacing="1">
<text x="28" y="33">KAMPALA RADIO</text><text x="572" y="33" text-anchor="end">STEREO  /  SC—01</text>
<g transform="translate(5 5) scale(.86 1)">${logo}</g>
<path fill-rule="evenodd" d="M466 59h65q44 0 44 39 0 23-20 32 25 7 25 37 0 47-48 47h-66zM508 95v24h15q13 0 13-12t-13-12zM508 150v27h18q14 0 14-14t-15-13z"/>
<circle cx="304" cy="376" r="148" fill="#ffe7bc"/>
<g stroke="#161614" stroke-width="7.2" fill="none" transform="translate(0 10)">${wave}</g>
<path d="M28 539h544v2H28zM79 552H42L28 565h38zM65 567H28l14 13h37z"/>
<text x="96" y="565" font-size="15">SIDE B</text><text x="96" y="581" font-size="11">A SMOG CODERS SESSION</text>
<text x="332" y="574" text-anchor="middle" font-size="17">KLA / UG</text>
${repeat(42, (i) => '<rect x="' + (450 + i * 2.95) + '" y="552" width="' + [1, 2, 0.65, 2.5, 1.5, 0.3, 2.9][i % 7] + '" height="29"/>')}
</g>
<path fill="none" stroke="#ffa05d" stroke-width="3" d="M2 599V2H600" opacity=".65"/>
<path filter="url(#grain)" opacity=".33" d="M0 0h600v600H0z"/>
</svg>`
writeFileSync('public/side-b.svg', sleeve)
