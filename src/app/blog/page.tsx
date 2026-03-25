'use client'
import Link from 'next/link'
import { BlogItem } from '@/types/blog'
const BLOG_POSTS: BlogItem[] = [
  { 
    title: 'Annual Scout Camp 2026', 
    date: 'March 15, 2026', 
    views: 1240, 
    img: '/images/camp.jpg' 
  },
  { 
    title: 'How to Tie Scout Knots', 
    date: 'February 28, 2026', 
    views: 850, 
    img: '/images/knots.jpg' 
  },
  { 
    title: 'Scout Leadership Training', 
    date: 'January 10, 2026', 
    views: 2100, 
    img: '/images/training.jpg' 
  }
]
export default function BlogPage() {
  return (
    <div style={{ padding: '40px', backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <header style={{ marginBottom: '40px', textAlign: 'center' }}>
          <h1 style={{ color: '#1e3a8a', fontSize: '2.5rem' }}>SCOUT BLOG</h1>
          <p style={{ color: '#666' }}>Latest news and scout adventures</p>
        </header>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
          {BLOG_POSTS.map((post, index) => (
            <div key={index} style={{ background: 'white', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <div style={{ height: '200px', background: '#ddd' }}>
                {/* Image Placeholder */}
              </div>
              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#999', marginBottom: '10px' }}>
                  <span>{post.date}</span>
                  <span>{post.views} Views</span>
                </div>
                <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>{post.title}</h3>
                <Link href="#" style={{ color: '#2563eb', fontWeight: 'bold', textDecoration: 'none' }}>Read More ?</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
