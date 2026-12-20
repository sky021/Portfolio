import { ImageResponse } from 'next/og'
import { profile } from '@/content/work'

export function socialCard(title: string, description: string) {
  return new ImageResponse(
    <div style={{
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      background: 'linear-gradient(135deg, #080b0f, #083344)', color: '#f8fafc',
      width: '100%', height: '100%', padding: 72,
    }}>
      <div style={{ fontSize: 36, color: '#67e8f9' }}>{`${profile.name} · ${profile.headline}`}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ fontSize: title.length > 26 ? 60 : 78, fontWeight: 700 }}>{title}</div>
        <div style={{ fontSize: 34, lineHeight: 1.35, color: '#cbd5e1' }}>{description}</div>
      </div>
      <div style={{ fontSize: 28, color: '#67e8f9' }}>agrawalakash.com</div>
    </div>,
    { width: 1200, height: 630 }
  )
}
