const repeat = (n: number) => Array.from({ length: n }, (_, i) => i)
export function Print({ index = 0 }: { index?: number }) {
  return (
    <svg viewBox="0 0 720 480" className="scene" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      {index === 0 ? (
        <>
          <path fill="#f4ad77" d="M0 0h720v480H0z" />
          <circle cx="490" cy="184" r="158" fill="#ffebae" />
          <path fill="#64275c" d="M0 0h315v159l-153 150H0z" />
          <path fill="#c74535" d="M350 0h137L319 208H182z" />
          {repeat(11).map((i) => (
            <path
              key={i}
              stroke="#1f202e"
              strokeWidth="17"
              fill="none"
              transform={'translate(0 ' + i * 24 + ')'}
              d="M-30 172H180Q257 172 302 237T440 302H760"
            />
          ))}
          <path fill="#f4ad77" d="m460 188 36 38 108-119-111 80z" />
        </>
      ) : index === 1 ? (
        <>
          <path fill="#146065" d="M0 0h720v480H0z" />
          <circle cx="350" cy="218" r="146" fill="#e8dfa7" />
          <path d="M0 235h720v245H0z" fill="#082b3e" />
          {repeat(14).map((i) => (
            <path
              key={i}
              stroke="#e8dfa7"
              strokeWidth="8"
              d={'M' + (213 + ((i * 23) % 74)) + ' ' + (248 + 16 * i) + 'h' + (250 - ((i * 41) % 158))}
            />
          ))}
          <path d="M8 52 220 237H0ZM720 370 490 235l230-124Z" fill="#e36346" />
        </>
      ) : (
        <>
          <path fill="#e75537" d="M0 0h720v480H0z" />
          {repeat(24).map((i) => (
            <path
              key={i}
              transform={'rotate(' + i * 15 + ' 348 232)'}
              d="m348 232 630-61v89z"
              fill="#f7c455"
            />
          ))}
          <circle cx="348" cy="232" r="137" fill="#46283c" />
          <path fill="#1d1726" d="M0 287 196 132l166 114 179-51 179 116v169H0Z" />
          <path fill="#e75537" d="m110 480 335-237-170 237Z" />
        </>
      )}
    </svg>
  )
}
export function StageCamera({ close }: { close: boolean }) {
  return (
    <svg viewBox="0 0 720 480" preserveAspectRatio="xMidYMid slice" className="scene" aria-hidden="true">
      <path d="M0 0h720v480H0z" fill={close ? '#522665' : '#231d49'} />
      {close ? (
        <>
          <circle cx="190" cy="192" r="244" fill="#ec6751" />
          <circle cx="190" cy="192" r="184" fill="#ffae5b" />
          <g transform="rotate(-17 360 240)">
            <path d="M310 480V224H288V480M296 249l-26 44h53z" fill="#201531" />
            <path d="M84 174h387v90H84z" fill="#372044" />
            <path d="M84 215h387v49H84z" fill="#211732" />
            <path d="M100 200Q-16 200-20 420" stroke="#241832" strokeWidth="15" fill="none" />
            <rect
              x="408"
              y="134"
              width="215"
              height="168"
              rx="80"
              fill="#271939"
              stroke="#eedbee"
              strokeWidth="7"
            />
            {repeat(14).map((i) => (
              <path
                key={i}
                stroke="#b793cb"
                strokeWidth="5"
                d={
                  'M' +
                  (443 + i * 11) +
                  ' ' +
                  (163 - Math.sin(i * 0.24) * 19) +
                  'v' +
                  (112 + 36 * Math.sin(i * 0.24))
                }
              />
            ))}
            <path d="M502 133v170" stroke="#eee2d6" strokeWidth="14" />
          </g>
        </>
      ) : (
        <>
          <path fill="#c04761" d="M143 399V260a217 217 0 0 1 434 0v139z" />
          {repeat(5).map((i) => (
            <circle
              key={i}
              cx="360"
              cy="260"
              r={210 - i * 26}
              stroke="#ff9b53"
              strokeWidth="10"
              fill="none"
            />
          ))}
          <path fill="#ffdb89" d="M0 16 84 0l262 333H208ZM693 0h31v179L520 340H388z" opacity=".55" />
          <path fill="#291932" d="M0 322h720v165H0z" />
          <path fill="#ffdb89" d="M0 333h720v7H0Z" />
          <g fill="#1b132c">
            <path d="M262 245h188v77H262zM334 248v-36q4-20 28-20t29 20v36Z" />
            <circle cx="361" cy="172" r="21" />
            <path d="M94 230h76v92H94zm443 0h76v92h-76z" />
            {repeat(26).map((i) => (
              <g key={i} transform={'translate(' + i * 30 + ' ' + (360 + ((i * i) % 41)) + ')'}>
                <circle r="24" />
                <rect y="14" x="-31" width="63" height="127" rx="22" />
              </g>
            ))}
          </g>
        </>
      )}
    </svg>
  )
}
