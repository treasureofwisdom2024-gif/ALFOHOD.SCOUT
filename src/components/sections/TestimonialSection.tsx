'use client'
import { TESTIMONIALS } from '@/data/testimonialData'
export default function TestimonialSection() {
  return (
    <section style={{ padding: '60px 20px', backgroundColor: '#fff', textAlign: 'center' }}>
      <h2 style={{ color: '#004d40', marginBottom: '10px' }}>WHAT OUR LEADERS SAY</h2>
      <p style={{ color: '#666', marginBottom: '40px' }}>Real feedback from our scout community</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', maxWidth: '1100px', margin: '0 auto' }}>
        {TESTIMONIALS.map((t, index) => (
          <div key={index} style={{ padding: '30px', borderRadius: '20px', background: '#f8f9fa', border: '1px solid #eee', position: 'relative' }}>
             <span style={{ fontSize: '3rem', color: '#004d40', opacity: 0.2, position: 'absolute', top: '10px', left: '20px' }}>"</span>
             <p style={{ fontStyle: 'italic', color: '#444', lineHeight: '1.6', marginBottom: '20px' }}>{t.review}</p>
             <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#004d40' }}></div>
                <div style={{ textAlign: 'left' }}>
                   <h4 style={{ margin: 0, color: '#333' }}>{t.authorName}</h4>
                   <p style={{ margin: 0, fontSize: '0.8rem', color: '#004d40' }}>{t.authorRole}</p>
                </div>
             </div>
          </div>
        ))}
      </div>
    </section>
  )
}
