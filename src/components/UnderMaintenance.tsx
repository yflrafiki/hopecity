import { Wrench } from 'lucide-react'

export default function UnderMaintenance() {
  return (
    <div style={{
      minHeight: '100vh', background: 'var(--navy)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', padding: '2rem',
    }}>
      <div style={{ color: 'var(--gold)', marginBottom: '1.5rem' }}>
        <Wrench size={64} strokeWidth={1.5} />
      </div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 6vw, 3.5rem)', fontWeight: 900, color: 'red', marginBottom: '1rem' }}>
        Site offline
      </h1>
      <div style={{ width: 60, height: 4, background: 'var(--gold)', borderRadius: 2, margin: '0 auto 1.5rem' }} />
      <p style={{ color: 'var(--gold)', marginTop: '2rem', fontSize: '0.9rem', fontWeight: 600 }}>
        — Hope City Plus
      </p>
    </div>
  )
}
