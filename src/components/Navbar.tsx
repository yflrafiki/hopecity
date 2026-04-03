import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(10,22,40,0.97)' : 'transparent',
      backdropFilter: scrolled ? 'blur(8px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(201,151,58,0.2)' : 'none',
      transition: 'all 0.35s ease',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.1rem 1.5rem' }}>
        {/* Logo */}
        <NavLink to="/" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 900, color: 'var(--white)', letterSpacing: '-0.01em' }}>
            Hope City
          </span>
          <span style={{ fontSize: '0.7rem', color: 'var(--gold)', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase' }}>
            Plus
          </span>
        </NavLink>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="desktop-nav">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}
              style={({ isActive }) => ({
                color: isActive ? 'var(--gold)' : 'var(--cream)',
                fontWeight: 500, fontSize: '0.9rem', letterSpacing: '0.04em',
                textTransform: 'uppercase', transition: 'color 0.2s',
              })}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} aria-label="Menu"
          style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: '0.4rem' }}
          className="hamburger">
          <div style={{ width: 26, height: 2, background: 'var(--cream)', margin: '5px 0', transition: 'all 0.3s', transform: open ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
          <div style={{ width: 26, height: 2, background: 'var(--cream)', margin: '5px 0', opacity: open ? 0 : 1, transition: 'all 0.3s' }} />
          <div style={{ width: 26, height: 2, background: 'var(--cream)', margin: '5px 0', transition: 'all 0.3s', transform: open ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div style={{ background: 'var(--navy)', padding: '1rem 1.5rem 1.5rem', borderTop: '1px solid rgba(201,151,58,0.2)' }}>
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}
              onClick={() => setOpen(false)}
              style={({ isActive }) => ({
                display: 'block', padding: '0.75rem 0',
                color: isActive ? 'var(--gold)' : 'var(--cream)',
                fontWeight: 500, fontSize: '1rem', borderBottom: '1px solid rgba(255,255,255,0.07)',
              })}>
              {l.label}
            </NavLink>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </header>
  )
}