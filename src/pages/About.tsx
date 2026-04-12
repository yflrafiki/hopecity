import { Target, Handshake, Lightbulb, Trophy } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import UnderMaintenance from '../components/UnderMaintenance'

const values: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Target, title: 'Precision', desc: 'Every project is executed with technical accuracy and professional discipline.' },
  { icon: Handshake, title: 'Integrity', desc: 'Transparent dealings and honest communication with every client.' },
  { icon: Lightbulb, title: 'Innovation', desc: 'Modern approaches and solutions that stand the test of time.' },
  { icon: Trophy, title: 'Excellence', desc: 'We hold ourselves to the highest standards in everything we deliver.' },
]

export default function About() {
  return <UnderMaintenance />
}

function _AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section style={{ background: 'var(--navy)', padding: '9rem 0 4rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', background: 'linear-gradient(135deg, rgba(201,151,58,0.1), transparent)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative' }}>
          <span style={{ color: 'var(--gold)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Who We Are</span>
          <h1 className="section-title" style={{ color: 'var(--white)', marginTop: '0.75rem' }}>About Hope City Plus</h1>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
            <div>
              <h2 className="section-title">Our Story</h2>
              <div className="gold-line" />
              <p style={{ color: 'var(--gray)', lineHeight: 1.9, marginBottom: '1.2rem' }}>
                Hope City Plus was founded with a vision to bridge the infrastructure gap across Ghana by offering comprehensive services that span from electrical engineering to civil construction, and from trading to transportation.
              </p>
              <p style={{ color: 'var(--gray)', lineHeight: 1.9, marginBottom: '1.2rem' }}>
                Based in Accra — the heart of the Greater Accra Region, we understand the unique challenges and opportunities that come with developing communities in Ghana. Our multidisciplinary approach allows us to be a one-stop partner for individuals, businesses, and institutions alike.
              </p>
              <p style={{ color: 'var(--gray)', lineHeight: 1.9 }}>
                Over the years, we have grown into a trusted name, delivering projects that make real differences in people's lives — from powering homes with reliable electricity to building structures that last generations.
              </p>
            </div>

            {/* Visual block */}
            <div style={{ position: 'relative' }}>
              <div style={{ background: 'var(--navy)', borderRadius: 16, padding: '3rem', color: 'var(--cream)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 8vw, 5rem)', fontWeight: 900, color: 'var(--gold)', lineHeight: 1 }}>10+</div>
                <div style={{ fontSize: '1rem', marginBottom: '2rem', opacity: 0.7 }}>Years of Service</div>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: '1.5rem' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 900, color: 'var(--gold)' }}>200+</div>
                  <div style={{ fontSize: '1rem', opacity: 0.7 }}>Projects Delivered</div>
                </div>
              </div>
              <div style={{ position: 'absolute', bottom: -16, right: -16, width: '100%', height: '100%', border: '3px solid var(--gold)', borderRadius: 16, zIndex: -1, opacity: 0.3 }} />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{ background: 'var(--light-gray)' }}>
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center' }}>Our Core Values</h2>
          <div className="gold-line" style={{ margin: '1rem auto 3rem' }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
            {values.map(v => (
              <div key={v.title} style={{ textAlign: 'center', padding: '2rem 1.5rem', background: 'var(--white)', borderRadius: 12, boxShadow: '0 4px 20px rgba(10,22,40,0.05)' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--gold)', display: 'flex', justifyContent: 'center' }}><v.icon size={40} strokeWidth={1.5} /></div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: '0.6rem' }}>{v.title}</h3>
                <p style={{ color: 'var(--gray)', fontSize: '0.9rem', lineHeight: 1.7 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section" style={{ background: 'var(--gold)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 5vw, 2.5rem)', color: 'var(--navy)', marginBottom: '1rem' }}>Our Mission</h2>
          <p style={{ fontSize: '1.15rem', color: 'rgba(10,22,40,0.75)', lineHeight: 1.8 }}>
            To provide high-quality, affordable, and innovative engineering, construction, and business services that empower communities and drive sustainable growth across Ghana.
          </p>
        </div>
      </section>
    </>
  )
}
