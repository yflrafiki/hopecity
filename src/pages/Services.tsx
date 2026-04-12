import { Zap, Plug, HardHat, Building2, ShoppingCart, Droplets, Truck, Check } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import UnderMaintenance from '../components/UnderMaintenance'

const services: { icon: LucideIcon; title: string; subtitle: string; desc: string; items: string[] }[] = [
  {
    icon: Zap,
    title: 'Electrical Engineering Projects',
    subtitle: 'Power Distribution & External Installations',
    desc: 'We specialise in external electrical installations under the provision of electrical supply and distribution. Our certified engineers design, install, and commission reliable power infrastructure for residential, commercial, and industrial clients — from LV/MV lines to transformer installations and metering systems.',
    items: ['External installation & power supply', 'Electrical distribution systems', 'Transformer & substation works', 'LV/MV line construction', 'Wiring & panel installations'],
  },
  {
    icon: Plug,
    title: 'Sales of Electrical Appliances & Repairs',
    subtitle: 'Quality Products & Expert Repairs',
    desc: 'We stock and supply a wide range of electrical appliances — from household goods to industrial equipment. Our in-house repair team services everything from consumer electronics to heavy-duty electrical machinery, giving appliances a second life and saving clients costs.',
    items: ['Electrical appliance sales', 'Repair of household electronics', 'Industrial equipment servicing', 'Spare parts supply', 'Warranty-backed repairs'],
  },
  {
    icon: HardHat,
    title: 'Civil Engineering',
    subtitle: 'Structural & Infrastructure Works',
    desc: 'Our civil engineering division handles a full spectrum of infrastructure works. From road construction and drainage systems to earthworks and site development, we deliver civil solutions that meet international standards and local terrain requirements.',
    items: ['Road & pavement construction', 'Drainage & culvert systems', 'Earthworks & site preparation', 'Structural engineering works', 'Infrastructure development'],
  },
  {
    icon: Building2,
    title: 'Building Construction',
    subtitle: 'Residential & Commercial Builds',
    desc: 'From foundation to finishing, Hope City Plus manages the complete lifecycle of building construction projects. We work with architects and clients to erect residential homes, commercial complexes, warehouses, and public buildings to specification, on time, and within budget.',
    items: ['Residential home construction', 'Commercial building projects', 'Renovation & extension works', 'Interior & exterior finishing', 'Project management & oversight'],
  },
  {
    icon: ShoppingCart,
    title: 'General Trading',
    subtitle: 'Supply of Goods & Materials',
    desc: 'We maintain an active trading arm that supplies building materials, electrical components, hardware, and everyday goods. Our procurement network ensures clients access quality materials at competitive prices, supporting both project needs and everyday commerce.',
    items: ['Building materials supply', 'Electrical component trading', 'Hardware & tools supply', 'Bulk procurement services', 'Retail & wholesale distribution'],
  },
  {
    icon: Droplets,
    title: 'Production of Mineral Water',
    subtitle: 'Clean, Safe Drinking Water',
    desc: 'Through our water production facility, we produce safe, clean, and certified mineral water for retail and bulk distribution. Our production adheres to Ghana Standards Authority regulations, ensuring the highest quality for consumers across the region.',
    items: ['Sachet & bottled water production', 'GSA-certified standards', 'Bulk water supply', 'Retail distribution', 'Hygienic & quality-assured processing'],
  },
  {
    icon: Truck,
    title: 'Transportation Services',
    subtitle: 'Logistics & Haulage Solutions',
    desc: "Our transportation arm provides reliable haulage, logistics, and cargo movement services. Whether it's transporting construction materials to site, goods for trading operations, or water products for distribution, our fleet keeps your operations moving.",
    items: ['Cargo haulage & logistics', 'Construction material transport', 'Goods & equipment delivery', 'Fleet hire & management', 'Long & short distance haulage'],
  },
]

export default function Services() {
  return <UnderMaintenance />
}

function _ServicesPage() {
  return (
    <>
      {/* Header */}
      <section style={{ background: 'var(--navy)', padding: '9rem 0 4rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', background: 'linear-gradient(135deg, rgba(201,151,58,0.1), transparent)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative' }}>
          <span style={{ color: 'var(--gold)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase' }}>What We Offer</span>
          <h1 className="section-title" style={{ color: 'var(--white)', marginTop: '0.75rem' }}>Our Services</h1>
          <p style={{ color: 'rgba(245,240,232,0.65)', maxWidth: 540, marginTop: '1rem', lineHeight: 1.7 }}>
            Seven integrated service divisions — designed to meet your infrastructure, engineering, and business needs under one roof.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section" style={{ background: 'var(--light-gray)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {services.map((s) => (
              <div key={s.title} style={{
                background: 'var(--white)', borderRadius: 14, overflow: 'hidden',
                boxShadow: '0 4px 24px rgba(10,22,40,0.07)',
                transition: 'transform 0.25s, box-shadow 0.25s',
                borderTop: '4px solid var(--gold)',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 16px 40px rgba(10,22,40,0.13)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'none'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 24px rgba(10,22,40,0.07)' }}>
                <div style={{ padding: '2rem' }}>
                  <div style={{ marginBottom: '0.75rem', color: 'var(--gold)' }}><s.icon size={40} strokeWidth={1.5} /></div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--navy)', marginBottom: '0.3rem' }}>{s.title}</h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--gold)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1rem' }}>{s.subtitle}</div>
                  <p style={{ color: 'var(--gray)', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '1.5rem' }}>{s.desc}</p>
                  <ul style={{ listStyle: 'none', borderTop: '1px solid rgba(10,22,40,0.07)', paddingTop: '1.2rem' }}>
                    {s.items.map(item => (
                      <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--navy)' }}>
                        <Check size={15} strokeWidth={2.5} style={{ color: 'var(--gold)', flexShrink: 0, marginTop: 2 }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'var(--navy)', textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title" style={{ color: 'var(--white)' }}>Need a Custom Solution?</h2>
          <div className="gold-line" style={{ margin: '1rem auto 1.5rem' }} />
          <p style={{ color: 'rgba(245,240,232,0.65)', maxWidth: 480, margin: '0 auto 2rem', lineHeight: 1.7 }}>
            Every project is different. Contact us and let's discuss exactly what you need.
          </p>
          <a href="/contact" className="btn btn-primary">Talk to Our Team</a>
        </div>
      </section>
    </>
  )
}
