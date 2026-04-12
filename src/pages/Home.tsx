import { NavLink } from 'react-router-dom'
import { Zap, HardHat, Truck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import UnderMaintenance from '../components/UnderMaintenance'

const highlights: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Zap, title: 'Electrical Engineering', desc: 'External installations and full electrical supply & distribution systems.' },
  { icon: HardHat, title: 'Civil Engineering', desc: 'Comprehensive building construction and structural works.' },
  { icon: Truck, title: 'General Trading', desc: 'Mineral water production, appliance sales, and transportation services.' },
]

const stats = [
  { number: '10+', label: 'Years of Excellence' },
  { number: '200+', label: 'Projects Completed' },
  { number: '6', label: 'Service Divisions' },
  { number: '100%', label: 'Client Commitment' },
]

export default function Home() {
  return <UnderMaintenance />
}

function _HomePage() {
  return (
    <>
      {/* Hero */}
      <section style={{
        minHeight: '100vh', background: 'var(--navy)',
        display: 'flex', alignItems: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -80, right: -80, width: 500, height: 500, borderRadius: '50%', background: 'rgba(201,151,58,0.07)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -120, left: -120, width: 600, height: 600, borderRadius: '50%', background: 'rgba(201,151,58,0.04)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: 0, right: 0, width: '45%', height: '100%', background: 'linear-gradient(135deg, rgba(201,151,58,0.12), transparent)', pointerEvents: 'none' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: 700, paddingTop: '6rem', paddingBottom: '4rem' }}>
            <div style={{ display: 'inline-block', background: 'rgba(201,151,58,0.15)', border: '1px solid rgba(201,151,58,0.3)', borderRadius: 40, padding: '0.4rem 1rem', marginBottom: '2rem' }}>
              <span style={{ color: 'var(--gold)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                Trusted Across Industries
              </span>
            </div>

            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 7vw, 5rem)', fontWeight: 900, color: 'var(--white)', lineHeight: 1.1, marginBottom: '1.5rem' }}>
              Building the Future,<br />
              <span style={{ color: 'var(--gold)' }}>One Project at a Time</span>
            </h1>

            <p style={{ fontSize: '1.1rem', color: 'rgba(245,240,232,0.75)', lineHeight: 1.8, marginBottom: '2.5rem', maxWidth: 560 }}>
              Hope City Plus delivers end-to-end solutions in electrical engineering, civil construction, general trading, and transportation — powering communities and building lasting infrastructure.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <NavLink to="/services" className="btn btn-primary">Explore Services</NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section style={{ background: 'var(--gold)', padding: '3rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '2rem', textAlign: 'center' }}>
            {stats.map(s => (
              <div key={s.label}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 900, color: 'var(--navy)', lineHeight: 1 }}>{s.number}</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'rgba(10,22,40,0.65)', marginTop: '0.4rem', letterSpacing: '0.05em' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section" style={{ background: 'var(--light-gray)' }}>
        <div className="container">
          <h2 className="section-title">What We Do</h2>
          <div className="gold-line" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginTop: '1rem', marginBottom: '2.5rem' }}>
            {highlights.map(h => (
              <div key={h.title} style={{
                background: 'var(--white)', borderRadius: 12, padding: '2rem',
                borderBottom: '4px solid var(--gold)',
                boxShadow: '0 4px 20px rgba(10,22,40,0.06)',
                transition: 'transform 0.25s, box-shadow 0.25s',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 32px rgba(10,22,40,0.12)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'none'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 20px rgba(10,22,40,0.06)' }}>
                <div style={{ marginBottom: '1rem', color: 'var(--gold)' }}><h.icon size={40} strokeWidth={1.5} /></div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '0.75rem', color: 'var(--navy)' }}>{h.title}</h3>
                <p style={{ color: 'var(--gray)', fontSize: '0.95rem', lineHeight: 1.7 }}>{h.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center' }}>
            <NavLink to="/services" className="btn btn-primary">View More Services</NavLink>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'var(--navy)', textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title" style={{ color: 'var(--white)', margin: '0 auto 1rem' }}>Ready to Start Your Project?</h2>
          <p style={{ color: 'rgba(245,240,232,0.65)', marginBottom: '2rem', maxWidth: 500, margin: '0 auto 2rem', lineHeight: 1.7 }}>
            From electrical installations to building construction — our team is ready to deliver.
          </p>
          <NavLink to="/contact" className="btn btn-primary">Contact Us Today</NavLink>
        </div>
      </section>
    </>
  )
}
