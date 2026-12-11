import { ImageResponse } from 'next/og'

export const alt =
  'Austin Christensen - I build, buy, and run small software businesses with AI agents'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#18181b',
          color: '#f4f4f5',
        }}
      >
        <div style={{ fontSize: 36, color: '#2dd4bf', fontWeight: 600 }}>
          austinchristensen.tech
        </div>
        <div
          style={{
            fontSize: 84,
            fontWeight: 700,
            marginTop: 24,
            letterSpacing: '-0.02em',
          }}
        >
          Austin Christensen
        </div>
        <div style={{ fontSize: 40, marginTop: 24, color: '#a1a1aa' }}>
          I build, buy, and run small software businesses with AI agents.
        </div>
      </div>
    ),
    size,
  )
}
