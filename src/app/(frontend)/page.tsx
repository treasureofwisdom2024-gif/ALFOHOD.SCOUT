'use client'
import Link from 'next/link'
import TestimonialSection from '@/components/sections/TestimonialSection'
import { CATEGORIES } from '@/data/categoryData'
export default function HomePage() {
  return (
    <main style={{ fontFamily: 'sans-serif' }}>
      {/* Hero Section */}
      <section style={{ 
        height: '60vh', 
        background: 'linear-gradient(rgba(0,77,64,0.8), rgba(0,77,64,0.8)), url("/img/hero.jpg") center/cover', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center', 
        color: 'white',
        textAlign: 'center',
        padding: '20px'
      }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '10px' }}>ALFOHOD SCOUT</h1>
        <p style={{ fontSize: '1.2rem', maxWidth: '600px', marginBottom: '30px' }}>Equipping the next generation of leaders with the best gear and training.</p>
        <div style={{ display: 'flex', gap: '15px' }}>
          <Link href="/shop" style={{ padding: '15px 30px', background: '#fbc02d', color: '#333', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none' }}>Shop Now</Link>
          <Link href="/blog" style={{ padding: '15px 30px', border: '2px solid white', color: 'white', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none' }}>Our Blog</Link>
        </div>
      </section>
      {/* Categories Section */}
      <section style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', color: '#004d40' }}>EXPLORE CATEGORIES</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
          {CATEGORIES.map(cat => (
            <Link href="/shop" key={cat.id} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{ background: '#f8f9fa', padding: '30px', borderRadius: '15px', textAlign: 'center', border: '1px solid #eee' }}>
                <span style={{ fontSize: '2.5rem' }}>??</span>
                <h3 style={{ marginTop: '15px' }}>{cat.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
      {/* Testimonials */}
      <TestimonialSection />
      {/* Footer */}
      <footer style={{ background: '#333', color: 'white', padding: '40px 20px', textAlign: 'center' }}>
        <p>&copy; 2026 ALFOHOD SCOUT SYSTEM - ALL RIGHTS RESERVED</p>
      </footer>
    </main>
  )
}
