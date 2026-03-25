import Link from 'next/link'
export default function Header() {
  return (
    <header style={{ padding: '20px', background: '#fff', borderBottom: '1px solid #eee' }}>
      <nav style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
        <Link href="/">HOME</Link>
        <Link href="/studio">DASHBOARD</Link>
        <Link href="/shop">STORE</Link>
      </nav>
    </header>
  )
}
