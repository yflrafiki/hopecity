import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import UnderMaintenance from '../components/UnderMaintenance'

const info: { icon: LucideIcon; label: string; value: string }[] = [
  { icon: MapPin, label: 'Location', value: 'Ashiyie Dodowa Road, Greater Accre Region, Ghana' },
  { icon: Phone, label: 'Phone', value: '0548550876' },
  { icon: MessageCircle, label: 'WhatsApp', value: '0555293245' },
  { icon: Mail, label: 'Email', value: 'hopecity574@gmail.com' },
  { icon: Clock, label: 'Working Hours', value: 'Mon – Fri: 8am – 5pm' },
]

export default function Contact() {
  return <UnderMaintenance />
}

function _ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  const fieldStyle: React.CSSProperties = {
    width: '100%', padding: '0.85rem 1rem', border: '1.5px solid #e0d8cc',
    borderRadius: 8, fontFamily: 'var(--font-body)', fontSize: '0.95rem',
    color: 'var(--navy)', background: 'var(--white)', outline: 'none',
    transition: 'border-color 0.2s',
  }

  return (
    <>
      {/* Header */}
      <section style={{ background: 'var(--navy)', padding: '9rem 0 4rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', background: 'linear-gradient(135deg, rgba(201,151,58,0.1), transparent)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative' }}>
          <span style={{ color: 'var(--gold)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Get In Touch</span>
          <h1 className="section-title" style={{ color: 'var(--white)', marginTop: '0.75rem' }}>Contact Us</h1>
        </div>
      </section>

      {/* Content */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
            {/* Info */}
            <div>
              <h2 className="section-title" style={{ fontSize: '1.8rem' }}>Let's Work Together</h2>
              <div className="gold-line" />
              <p style={{ color: 'var(--gray)', lineHeight: 1.8, marginBottom: '2rem' }}>
                Whether you have a project inquiry, need a quote, or want to learn more about our services — we'd love to hear from you.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                {info.map(i => (
                  <div key={i.label} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div style={{ width: 44, height: 44, minWidth: 44, background: 'rgba(201,151,58,0.12)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)' }}><i.icon size={20} strokeWidth={1.75} /></div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--gold)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{i.label}</div>
                      <div style={{ color: 'var(--navy)', fontWeight: 500 }}>{i.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div style={{ background: 'var(--white)', borderRadius: 16, padding: '2.5rem', boxShadow: '0 8px 40px rgba(10,22,40,0.08)' }}>
              {sent ? (
                <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                  <div style={{ marginBottom: '1rem', color: 'var(--gold)', display: 'flex', justifyContent: 'center' }}><CheckCircle size={52} strokeWidth={1.5} /></div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '0.75rem' }}>Message Sent!</h3>
                  <p style={{ color: 'var(--gray)' }}>We'll get back to you within 24 hours.</p>
                  <button className="btn btn-primary" style={{ marginTop: '1.5rem' }} onClick={() => setSent(false)}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '1.5rem' }}>Send a Message</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--navy)', display: 'block', marginBottom: '0.4rem' }}>Full Name *</label>
                      <input required name="name" value={form.name} onChange={handleChange} placeholder="John Doe" style={fieldStyle} onFocus={e => e.target.style.borderColor = 'var(--gold)'} onBlur={e => e.target.style.borderColor = '#e0d8cc'} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--navy)', display: 'block', marginBottom: '0.4rem' }}>Email *</label>
                      <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@email.com" style={fieldStyle} onFocus={e => e.target.style.borderColor = 'var(--gold)'} onBlur={e => e.target.style.borderColor = '#e0d8cc'} />
                    </div>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--navy)', display: 'block', marginBottom: '0.4rem' }}>Phone</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="+233 XX XXX XXXX" style={fieldStyle} onFocus={e => e.target.style.borderColor = 'var(--gold)'} onBlur={e => e.target.style.borderColor = '#e0d8cc'} />
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--navy)', display: 'block', marginBottom: '0.4rem' }}>Service Interested In</label>
                    <select name="service" value={form.service} onChange={handleChange} style={fieldStyle}>
                      <option value="">Select a service...</option>
                      <option>Electrical Engineering Projects</option>
                      <option>Sales of Electrical Appliances & Repairs</option>
                      <option>Civil Engineering</option>
                      <option>Building Construction</option>
                      <option>General Trading</option>
                      <option>Mineral Water Production</option>
                      <option>Transportation Services</option>
                    </select>
                  </div>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--navy)', display: 'block', marginBottom: '0.4rem' }}>Message *</label>
                    <textarea required name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Tell us about your project or inquiry..." style={{ ...fieldStyle, resize: 'vertical' }} onFocus={e => e.target.style.borderColor = 'var(--gold)'} onBlur={e => e.target.style.borderColor = '#e0d8cc'} />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}>
                    Send Message →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
