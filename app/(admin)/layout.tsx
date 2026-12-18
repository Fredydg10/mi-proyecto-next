import Link from 'next/link'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside
        style={{
          width: '200px',
          flexShrink: 0,
          backgroundColor: '#1a1a1a',
          color: 'white',
          padding: '20px',
        }}
      >
        <h2>⚙️ Admin</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li>
            <Link href="/dashboard" style={{ color: 'white' }}>
              Dashboard
            </Link>
          </li>
          <li>
            <Link href="/usuarios" style={{ color: 'white' }}>
              Usuarios
            </Link>
          </li>
          <li>
            <Link href="/perfil" style={{ color: 'white' }}>
              Perfil
            </Link>
          </li>
          <li>
            <Link href="/configuracion" style={{ color: 'white' }}>
              Configuración
            </Link>
          </li>
        </ul>
      </aside>
      <main style={{ flex: 1, padding: '20px' }}>{children}</main>
    </div>
  )
}
