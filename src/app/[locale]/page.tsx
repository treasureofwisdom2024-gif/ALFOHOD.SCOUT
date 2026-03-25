import { HOME_PAGE_QUERY } from '@/sanity/lib/queries'
export default function Page() {
  return (
    <main style={{ textAlign: 'center', padding: '50px' }}>
      <h1 style={{ color: '#1e3a8a' }}>ALFOHOD SCOUT SYSTEM</h1>
      <p>System is being synchronized...</p>
      <a href="/studio" style={{ color: 'blue', textDecoration: 'underline' }}>Go to Admin Dashboard</a>
    </main>
  )
}
