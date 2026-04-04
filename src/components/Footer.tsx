import { NavLink } from 'react-router-dom'
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react'

const contactItems = [
  { icon: MapPin, text: 'Ashiyie Dodowa Road, Greater Accra Region, Ghana' },
  { icon: Phone, text: '0548550876' },
  { icon: MessageCircle, text: '0555293245' },
  { icon: Mail, text: 'hopecity574@gmail.com' },
]

export default function Footer() {
  return (
    <footer style={{ background: 'var(--navy)', color: 'var(--cream)', paddingTop: '4rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3rem', paddingBottom: '3rem' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 900, color: 'var(--white)', marginBottom: '0.2rem' }}>
              Hope City Plus
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--gold)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Building Tomorrow
            </div>
            <p style={{ fontSize: '0.9rem', color: 'rgba(245,240,232,0.65)', lineHeight: 1.7 }}>
              A multidisciplinary company delivering excellence in engineering, construction, and essential services.
            </p>
          </div>

          <div>
            <h4 style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.2rem' }}>Quick Links</h4>
            {[['/', 'Home'], ['/about', 'About Us'], ['/services', 'Services'], ['/contact', 'Contact']].map(([to, label]) => (
              <NavLink key={to} to={to} style={{ display: 'block', color: 'rgba(245,240,232,0.7)', marginBottom: '0.6rem', fontSize: '0.9rem', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.7)')}>
                {label}
              </NavLink>
            ))}
          </div>

          <div>
            <h4 style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.2rem' }}>Services</h4>
            {['Electrical Engineering', 'Electrical Sales & Repairs', 'Civil Engineering', 'Building Construction', 'Mineral Water Production', 'Transportation'].map(s => (
              <div key={s} style={{ color: 'rgba(245,240,232,0.65)', marginBottom: '0.5rem', fontSize: '0.85rem' }}>{s}</div>
            ))}
          </div>

          <div>
            <h4 style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.2rem' }}>Contact</h4>
            {contactItems.map(({ icon: Icon, text }) => (
              <div key={text} style={{ display: 'flex', gap: '0.6rem', marginBottom: '0.75rem', color: 'rgba(245,240,232,0.7)', fontSize: '0.9rem', alignItems: 'flex-start' }}>
                <Icon size={16} strokeWidth={1.75} style={{ color: 'var(--gold)', marginTop: 2, flexShrink: 0 }} />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', padding: '1.5rem 0', textAlign: 'center', fontSize: '0.8rem', color: 'rgba(245,240,232,0.4)' }}>
          © {new Date().getFullYear()} Hope City Plus. All rights reserved.
        </div>
      </div>
    </footer>
  )
}