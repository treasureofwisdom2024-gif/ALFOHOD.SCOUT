import Link from 'next/link'
import Image from 'next/image'
export default function PostCard({ post }: { post: any }) {
  return (
    <div style={{ border: '1px solid #eee', borderRadius: '12px', overflow: 'hidden', marginBottom: '20px' }}>
      <Link href={/posts/\}>
        <div style={{ padding: '15px' }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#1e3a8a' }}>{post.title || 'Untitled Post'}</h3>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>Click to read more...</p>
        </div>
      </Link>
    </div>
  )
}
