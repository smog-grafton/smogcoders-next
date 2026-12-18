import { ImageResponse } from 'next/og'
export const alt = 'Smog Coders, Kampala, Uganda'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#f7f5ee',
        color: '#181816',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 68,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          fontSize: 160,
          fontWeight: 700,
          letterSpacing: -10,
          lineHeight: 0.93,
        }}
      >
        Smog
        <br />
        Coders.<span style={{ fontSize: 32, letterSpacing: 0, marginTop: 40 }}>Kampala, Uganda</span>
      </div>
      <div
        style={{
          display: 'flex',
          width: 430,
          height: 430,
          background: '#ff581e',
          alignItems: 'center',
          justifyContent: 'center',
          transform: 'rotate(-7deg)',
        }}
      >
        <svg width="310" height="270" viewBox="0 0 46 40">
          <path fill="#181816" d="M46 1H14L2 13h32zM34 14H2l10 12h32zM0 39h32l12-12H12z" />
        </svg>
      </div>
    </div>,
    size,
  )
}
